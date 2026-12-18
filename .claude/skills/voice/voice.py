"""ElevenLabs voice tool for Botza reels. Run from the workspace root (the folder with .env).

  python .claude/skills/voice/voice.py paste 1 [6 9]    paste sheet for the ElevenLabs website (all lines, or only these)
  python .claude/skills/voice/voice.py import 1         take the mp3s dropped in reels/day01/audio/, split, check, build
  python .claude/skills/voice/voice.py check            key, voice ids, credits left
  python .claude/skills/voice/voice.py voices           list the voices in your ElevenLabs account
  python .claude/skills/voice/voice.py estimate 1       credits day 1 will use (reads reels/_work/day01/lines.json)
  python .claude/skills/voice/voice.py make 1           generate every line, review it, build the files
  python .claude/skills/voice/voice.py redo 1 6 [7..]   regenerate only these lines, then re-review and rebuild
  python .claude/skills/voice/voice.py review 1         re-run the Whisper review only (no credits)
  python .claude/skills/voice/voice.py models 1 male/01-secretary   copy the character + Botza models
  python .claude/skills/voice/voice.py final 1 "note"   mark the day FINAL after the check

The API key is read from .env and never printed.
"""
import sys, os, re, json, time, shutil, subprocess, unicodedata, difflib, urllib.request, urllib.error
from pathlib import Path

ROOT = Path.cwd()
API = 'https://api.elevenlabs.io'
SR = 44100
LINE_GAP = 0.28        # silence between lines in full.mp3 (play order)
SPEAKER_GAP = 0.8      # silence between lines in the per-speaker files (for /3d silencedetect)
COST = {'eleven_v3': 1.0, 'eleven_multilingual_v2': 1.0, 'eleven_flash_v2_5': 0.5, 'eleven_turbo_v2_5': 0.5}


def env():
    p = ROOT / '.env'
    if not p.exists():
        sys.exit('No .env in this folder. Run from the workspace root.')
    e = {}
    for ln in p.read_text(encoding='utf-8').splitlines():
        ln = ln.strip()
        if ln and not ln.startswith('#') and '=' in ln:
            k, v = ln.split('=', 1)
            e[k.strip()] = v.strip().strip('"').strip("'")
    return e


E = env()
KEY = E.get('ELEVENLABS_API_KEY', '')
MODEL = E.get('ELEVENLABS_MODEL', 'eleven_v3') or 'eleven_v3'


def need_key():
    if not KEY or KEY.startswith('paste'):
        sys.exit('ELEVENLABS_API_KEY is empty in .env. Paste your key there first.')


def call(method, path, body=None, raw=False):
    req = urllib.request.Request(API + path, method=method, headers={'xi-api-key': KEY, 'Content-Type': 'application/json', 'Accept': '*/*'},
                                 data=json.dumps(body).encode() if body is not None else None)
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            data = r.read()
            return (data, dict(r.headers)) if raw else json.loads(data)
    except urllib.error.HTTPError as ex:
        msg = ex.read().decode('utf-8', 'replace')[:400]
        raise SystemExit(f'ElevenLabs error {ex.code} on {path}: {msg}')


def credits():
    try:
        s = call('GET', '/v1/user/subscription')
        return s.get('character_count'), s.get('character_limit'), s.get('next_character_count_reset_unix')
    except (SystemExit, OSError, ValueError) as ex:   # no network / API hiccup: carry on without credits
        return None, None, str(ex)


def day_dir(n):   # working files: lines.json, one file per line, timing, check report
    return ROOT / 'reels' / '_work' / f'day{int(n):02d}'


def out_dir(n):   # the clean folder that goes to the video maker: script, SCENE.md, audio/, models/
    return ROOT / 'reels' / f'day{int(n):02d}'


def load_lines(n):
    p = day_dir(n) / 'lines.json'
    if not p.exists():
        sys.exit(f'{p} not found. Write lines.json first (the /voice skill does this).')
    return json.loads(p.read_text(encoding='utf-8'))


def voice_for(cfg, sp):
    v = cfg['voices'].get(sp) or ''
    if v.startswith('$'):
        v = E.get(v[1:], '')
    if not v:
        sys.exit(f'No voice id for {sp}. Fill it in .env (see: voice.py voices).')
    return v


def tags_off(t):
    return re.sub(r'\[[^\]]*\]', '', t).strip()


def est_chars(cfg, nums=None):
    return sum(len(L['say']) for L in cfg['lines'] if nums is None or L['n'] in nums)


# ---------- audio ----------
def ffmpeg(*a):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)


def to_wav(src, dst):
    # mono 44.1k, trim silence at both ends (v3 adds breaths/silence), keep a tiny pad
    trim = 'silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.08,areverse'
    ffmpeg('-i', str(src), '-af', trim, '-ac', '1', '-ar', str(SR), str(dst))


def read_wav(p):
    import soundfile as sf
    a, _ = sf.read(str(p), dtype='float32')
    return a


def write_mp3(arr, out):
    import soundfile as sf
    tmp = out.with_suffix('.tmp.wav')
    sf.write(str(tmp), arr, SR)
    ffmpeg('-i', str(tmp), '-codec:a', 'libmp3lame', '-b:a', '192k', str(out))
    tmp.unlink()


# ---------- generate ----------
def gen_line(cfg, L, d):
    sp = L['sp']
    st = cfg.get('stability', {}).get(sp, 0.5)
    if MODEL == 'eleven_v3':  # v3 only accepts 0.0 / 0.5 / 1.0
        st = min((0.0, 0.5, 1.0), key=lambda x: abs(x - st))
    body = {'text': L['say'], 'model_id': MODEL,
            'voice_settings': {'stability': st, 'similarity_boost': 0.8, 'style': cfg.get('style', {}).get(sp, 0.3), 'use_speaker_boost': True}}
    data, hdr = call('POST', f'/v1/text-to-speech/{voice_for(cfg, sp)}?output_format=mp3_44100_128', body, raw=True)
    raw = d / 'lines' / f"{L['n']:02d}_{sp}.mp3"
    raw.write_bytes(data)
    to_wav(raw, raw.with_suffix('.wav'))
    cost = {k.lower(): v for k, v in hdr.items()}.get('character-cost')
    return int(cost) if cost and str(cost).isdigit() else None


# ---------- review (Whisper) ----------
def norm(t):
    t = unicodedata.normalize('NFC', tags_off(t))
    t = t.replace('़', '').replace('ँ', 'ं')        # nukta off, chandrabindu = anusvara
    return re.sub(r'[^ऀ-ॿa-zA-Z0-9]', '', t).lower()


_model = None


def hear(wav):
    global _model
    import whisper
    if _model is None:
        _model = whisper.load_model(E.get('WHISPER_MODEL', 'small'))
    t = _model.transcribe(str(wav), language='hi', fp16=False, temperature=0, condition_on_previous_text=False)['text'].strip()
    return re.sub(r'(.)\1{4,}', r'\1', t)[:220].replace('|', '/')


def review(cfg, d, nums=None):
    rev = cfg.setdefault('review', {})
    for L in cfg['lines']:
        if nums is not None and L['n'] not in nums and str(L['n']) in rev:
            continue
        wav = d / 'lines' / f"{L['n']:02d}_{L['sp']}.wav"
        if not wav.exists():
            continue
        heard = ' / '.join(c[3] for c in chunk_take(read_wav(wav)) if c[3])[:220].replace('|', '/')
        score = difflib.SequenceMatcher(None, norm(L['text']), norm(heard)).ratio()
        dur = len(read_wav(wav)) / SR
        cps = len(norm(L['text'])) / max(dur, 0.1)       # Devanagari chars per second
        flag = 'ok' if score >= 0.72 else ('check' if score >= 0.5 else 'bad')
        if cps < 4 or cps > 22:
            flag = 'bad' if flag == 'bad' else 'check'
        rev[str(L['n'])] = {'heard': heard, 'score': round(score, 2), 'sec': round(dur, 2), 'cps': round(cps, 1), 'flag': flag}
        print(f"  line {L['n']:>2} {L['sp']:<6} {flag:<5} match {score:.2f}  {dur:4.1f}s  heard: {heard}")
    return rev


# ---------- assemble ----------
def assemble(cfg, d):
    import numpy as np
    gap = lambda s: np.zeros(int(s * SR), dtype='float32')
    full, timing, t = [gap(0.15)], [], 0.15
    per = {}
    for L in cfg['lines']:
        a = read_wav(d / 'lines' / f"{L['n']:02d}_{L['sp']}.wav")
        timing.append({'n': L['n'], 'sp': L['sp'], 'text': L['text'], 'start': round(t, 3), 'end': round(t + len(a) / SR, 3)})
        full += [a, gap(LINE_GAP)]
        t += len(a) / SR + LINE_GAP
        per.setdefault(L['sp'], []).extend([a, gap(SPEAKER_GAP)])
    out = out_dir(cfg['day']) / 'audio'; out.mkdir(parents=True, exist_ok=True)
    write_mp3(np.concatenate(full), out / 'full.mp3')
    for sp, parts in per.items():
        write_mp3(np.concatenate(parts[:-1]), out / f'{sp}.mp3')
    (d / 'timing.json').write_text(json.dumps({'lines': timing, 'duration': round(t, 2)}, ensure_ascii=False, indent=1), encoding='utf-8')
    return t


def report(cfg, d, dur):
    rev = cfg.get('review', {})
    spent = cfg.get('credits_spent', 0)
    bad = [k for k, v in rev.items() if v['flag'] != 'ok']
    rows = '\n'.join(f"| {L['n']} | {L['sp']} | {rev.get(str(L['n']), {}).get('flag', '-')} | {rev.get(str(L['n']), {}).get('score', '-')} | {L['say']} | {rev.get(str(L['n']), {}).get('heard', '')} |" for L in cfg['lines'])
    st = cfg.get('status', 'FINAL' if not bad else 'NEEDS CHECK')
    txt = f"""# Day {cfg['day']:02d} voice · {st}

- Length: {dur:.1f} s · model `{MODEL}`
- Credits spent on this day: **{spent}** (all runs, redos included)
- Credits left in the account: {cfg.get('credits_left', '?')}
- Delivered: `reels/day{cfg['day']:02d}/audio/full.mp3` (play order) + {', '.join(f'`{s}.mp3`' for s in cfg['voices'])} (one per speaker). Working files: `lines/` (one per line), `timing.json`

## Line check (Whisper heard it back)
| # | Speaker | Check | Match | Sent to ElevenLabs | Whisper heard |
|---|---|---|---|---|---|
{rows}

{cfg.get('notes', '')}
"""
    (d / 'REPORT.md').write_text(txt, encoding='utf-8')


def save(cfg, d):
    (d / 'lines.json').write_text(json.dumps(cfg, ensure_ascii=False, indent=1), encoding='utf-8')


def run(n, nums=None):
    need_key()
    d = day_dir(n)
    cfg = load_lines(n)
    (d / 'lines').mkdir(parents=True, exist_ok=True)
    todo = [L for L in cfg['lines'] if nums is None or L['n'] in nums]
    before, limit, _ = credits()
    print(f"Generating {len(todo)} line(s), about {int(est_chars(cfg, nums) * COST.get(MODEL, 1))} credits")
    header_total = 0
    for L in todo:
        c = gen_line(cfg, L, d)
        header_total += c or 0
        print(f"  made line {L['n']} ({L['sp']})")
    time.sleep(1.5)
    after, limit, _ = credits()
    used = (after - before) if isinstance(after, int) and isinstance(before, int) else (header_total or int(est_chars(cfg, nums) * COST.get(MODEL, 1)))
    cfg['credits_spent'] = cfg.get('credits_spent', 0) + used
    cfg['credits_left'] = (limit - after) if isinstance(after, int) else '?'
    cfg.pop('status', None)
    print('Reviewing with Whisper...')
    review(cfg, d, nums)
    dur = assemble(cfg, d)
    save(cfg, d)
    report(cfg, d, dur)
    print(f"\nThis run used {used} credits · day total {cfg['credits_spent']} · left {cfg['credits_left']} · length {dur:.1f}s")


# ---------- paste mode: the user makes the audio on the ElevenLabs website ----------
VOICE_NAMES = {'VOICE_MALE_ID': 'Bunty – Funny Best Friend', 'VOICE_FEMALE_ID': 'Kanika – Warm, Expressive and Natural', 'BOTZA_VOICE_ID': 'Viraj – Viral Ad & Content'}


def paste(n, nums=None):
    d = day_dir(n); cfg = load_lines(n)
    out = [f"# Day {int(n):02d} · ElevenLabs paste sheet\n",
           "On elevenlabs.io → Text to Speech: model **Eleven v3**. Paste one block, pick the voice, Generate, Download.",
           f"Put the downloaded mp3 files (any names) in `reels/day{int(n):02d}/audio/`, then tell Claude.\n"]
    for sp in cfg['voices']:
        ls = [L for L in cfg['lines'] if L['sp'] == sp and (nums is None or L['n'] in nums)]
        if nums is not None:
            for L in ls: L['pending'] = True
        if not ls:
            continue
        ref = cfg['voices'][sp]
        name = VOICE_NAMES.get(ref.lstrip('$'), ref)
        st = cfg.get('stability', {}).get(sp, 0.5)
        mode = 'Creative' if st < 0.25 else ('Natural' if st < 0.75 else 'Robust')
        what = f"line {ls[0]['n']}" if len(ls) == 1 else f"{len(ls)} lines"
        out.append(f"## {sp} · voice: {name} · Stability: {mode} · {what}")
        out.append('```\n' + '\n\n'.join(L['say'] for L in ls) + '\n```\n')
    if nums is not None: save(cfg, d)
    chars = sum(len(L['say']) for L in cfg['lines'] if nums is None or L['n'] in nums)
    out.append(f"{chars} characters · about {int(chars * WEB_FACTOR)} credits.")
    (d / 'PASTE.md').write_text('\n'.join(out), encoding='utf-8')
    print('\n'.join(out))


def frames_db(a, hop):
    import numpy as np
    n = len(a) // hop
    r = np.sqrt(np.mean(a[:n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    return 20 * np.log10(r)


def split_lines(a, count):
    """Cut one speaker's take into `count` lines at the count-1 longest pauses."""
    import numpy as np
    hop = SR // 100
    db = frames_db(a, hop)
    thr = max(-48, db.max() - 36)
    quiet = db < thr
    gaps, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]:
                j += 1
            if i > 0 and j < len(quiet) and (j - i) >= 15:   # inner pause of 0.15 s or more
                gaps.append((j - i, i, j))
            i = j
        else:
            i += 1
    if len(gaps) < count - 1:
        raise SystemExit(f'Only {len(gaps) + 1} parts found, expected {count} lines. Make this speaker line by line instead.')
    cuts = sorted(sorted(gaps, reverse=True)[:count - 1], key=lambda g: g[1])
    edges = [0] + [((s + e) // 2) * hop for _, s, e in cuts] + [len(a)]
    return [trim(a[edges[k]:edges[k + 1]]) for k in range(count)]


def transcribe(wav):
    global _model
    import whisper
    if _model is None:
        _model = whisper.load_model(E.get('WHISPER_MODEL', 'small'))
    r = _model.transcribe(str(wav), language='hi', fp16=False, temperature=0, word_timestamps=True, condition_on_previous_text=False)
    r['full'] = norm(' '.join(s['text'] for s in r['segments']))
    return r


def chunk_take(a):
    """Cut a long take at every pause (>= 0.2 s) and let Whisper hear each piece on its own.
    Short pieces stop Whisper from looping. Returns [(start, end, normalised text)]."""
    import numpy as np, whisper
    global _model
    if _model is None:
        _model = whisper.load_model(E.get('WHISPER_MODEL', 'small'))
    hop = SR // 100
    db = frames_db(a, hop); thr = max(-48, db.max() - 36); quiet = db < thr
    marks, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]: j += 1
            if i > 0 and j < len(quiet) and j - i >= 20: marks.append(((i + j) // 2) * hop)
            i = j
        else:
            i += 1
    edges = [0] + marks + [len(a)]
    spans = [(edges[k], edges[k + 1]) for k in range(len(edges) - 1)]
    merged = []                                   # glue crumbs (< 0.35 s) onto the previous piece
    for s, e in spans:
        if merged and e - s < 0.35 * SR: merged[-1] = (merged[-1][0], e)
        else: merged.append((s, e))
    out = []
    for s, e in merged:
        seg = a[s:e]
        x = np.interp(np.arange(0, len(seg), SR / 16000), np.arange(len(seg)), seg).astype('float32')
        t = _model.transcribe(x, language='hi', fp16=False, temperature=0, condition_on_previous_text=False)['text']
        t = re.sub(r'(\S+)( \1){2,}', r'\1', t)    # drop Whisper loops
        out.append((s, e, norm(t), t.strip()))
    return out


def split_dp(chunks, a, texts):
    """Give each script line a run of consecutive pieces, choosing the runs that match the text best."""
    T = [norm(t) for t in texts]; n, m = len(T), len(chunks)
    if m < n:
        raise SystemExit(f'Only {m} pauses-separated pieces for {n} lines: make this voice line by line.')
    NEG = -1e9; K = 10
    best = [[NEG] * (m + 1) for _ in range(n + 1)]; back = [[0] * (m + 1) for _ in range(n + 1)]
    best[0][0] = 0
    for j in range(n):
        for i in range(m):
            if best[j][i] == NEG: continue
            txt = ''
            for k in range(i + 1, min(m, i + K) + 1):
                txt += chunks[k - 1][2]
                if m - k < n - j - 1: break        # leave a piece for every remaining line
                sc = best[j][i] + difflib.SequenceMatcher(None, T[j], txt, autojunk=False).ratio() * len(T[j])
                if sc > best[j + 1][k]: best[j + 1][k] = sc; back[j + 1][k] = i
    k, bounds = m, []
    for j in range(n, 0, -1):
        i = back[j][k]; bounds.append((i, k)); k = i
    bounds.reverse()
    return [trim(a[chunks[i][0]:chunks[k - 1][1]]) for i, k in bounds]


def split_by_words(r, a, texts):
    """Cut a take into len(texts) lines: align Whisper's word times to the script, then cut in the
    quietest pause near each line boundary."""
    words = [w for s in r['segments'] for w in s.get('words', [])]
    T, owner = '', []
    for i, w in enumerate(words):
        t = norm(w['word']); T += t; owner += [i] * len(t)
    S, bounds = '', []
    for k, x in enumerate(texts):
        if k: bounds.append(len(S))
        S += norm(x)
    if not owner:
        raise SystemExit('Whisper found no words in the take.')
    # map script char -> transcript char through matching blocks
    pts = [(0, 0)] + [(m.a, m.b) for m in difflib.SequenceMatcher(None, S, T, autojunk=False).get_matching_blocks() if m.size] + [(len(S), len(T))]
    def s2t(i):
        for (a0, b0), (a1, b1) in zip(pts, pts[1:]):
            if a0 <= i <= a1:
                return int(b0 + (b1 - b0) * ((i - a0) / max(1, a1 - a0)))
        return len(T)
    hop = SR // 100
    db = frames_db(a, hop); thr = max(-48, db.max() - 36)
    cuts = []
    for b in bounds:
        wi = owner[min(len(owner) - 1, s2t(b))]
        t0 = (words[wi - 1]['end'] + words[wi]['start']) / 2 if wi > 0 else words[wi]['start']
        f0 = int(t0 * 100); lo, hi = max(1, f0 - 60), min(len(db) - 1, f0 + 60)
        best, i = None, lo          # the longest quiet run in ±0.6 s, ties to the nearest
        while i < hi:
            if db[i] < thr:
                j = i
                while j < hi and db[j] < thr: j += 1
                score = (j - i) - abs((i + j) / 2 - f0) * 0.15
                if best is None or score > best[0]: best = (score, (i + j) // 2)
                i = j
            else:
                i += 1
        cuts.append((best[1] if best else f0) * hop)
    cuts = sorted(cuts)
    for i in range(1, len(cuts)):          # keep cuts in order and at least 0.4 s apart
        cuts[i] = max(cuts[i], cuts[i - 1] + int(0.4 * SR))
    cuts = [min(c, len(a) - int(0.4 * SR) * (len(cuts) - i)) for i, c in enumerate(cuts)]
    edges = [0] + cuts + [len(a)]
    return [trim(a[edges[k]:edges[k + 1]]) for k in range(len(texts))]


def trim(a):
    hop = SR // 100
    if len(a) < hop * 2:
        return a
    db = frames_db(a, hop)
    loud = (db > max(-48, db.max() - 36)).nonzero()[0]
    if not len(loud):
        return a
    s = max(0, loud[0] * hop - int(0.05 * SR)); e = min(len(a), (loud[-1] + 1) * hop + int(0.08 * SR))
    return a[s:e]


def import_day(n):
    import soundfile as sf
    d = day_dir(n); cfg = load_lines(n)
    inbox = out_dir(n) / 'audio'
    ours = {'full.mp3'} | {f'{sp}.mp3' for sp in cfg['voices']}
    files = [f for f in sorted(inbox.glob('*')) if f.suffix.lower() in ('.mp3', '.wav', '.m4a') and f.name not in ours]
    if not files:
        sys.exit(f'No new audio files in {inbox}')
    raw = d / 'raw'; raw.mkdir(parents=True, exist_ok=True); (d / 'lines').mkdir(exist_ok=True)
    done = set()
    for f in files:
        dst = raw / f.name; shutil.move(str(f), dst)
        wav = dst.with_suffix('.in.wav'); to_wav(dst, wav)
        a = read_wav(wav); chunks = chunk_take(a); heard = ''.join(c[2] for c in chunks)
        blocks = {sp: norm(' '.join(L['text'] for L in cfg['lines'] if L['sp'] == sp)) for sp in cfg['voices']}
        best = max([('sp', sp, difflib.SequenceMatcher(None, t, heard).ratio()) for sp, t in blocks.items()] +
                   [('line', L['n'], difflib.SequenceMatcher(None, norm(L['text']), heard).ratio()) for L in cfg['lines']], key=lambda x: x[2])
        if best[0] == 'sp':
            ls = [L for L in cfg['lines'] if L['sp'] == best[1]]
            for L, part in zip(ls, split_dp(chunks, a, [L['text'] for L in ls])):
                sf.write(str(d / 'lines' / f"{L['n']:02d}_{L['sp']}.wav"), part, SR); done.add(L['n'])
            print(f'{f.name}: {best[1]} take, split into {len(ls)} lines (match {best[2]:.2f})')
        else:
            L = next(x for x in cfg['lines'] if x['n'] == best[1])
            sf.write(str(d / 'lines' / f"{L['n']:02d}_{L['sp']}.wav"), trim(a), SR); done.add(L['n'])
            print(f'{f.name}: redo of line {L["n"]} ({L["sp"]}) (match {best[2]:.2f})')
    missing = [L['n'] for L in cfg['lines'] if not (d / 'lines' / f"{L['n']:02d}_{L['sp']}.wav").exists()]
    if missing:
        sys.exit(f'Still missing lines: {missing}. Make those and drop them in too.')
    print('Reviewing with Whisper...')
    review(cfg, d, done)
    # real spend = drop in the account balance since the last import (website takes, retries included)
    led = ROOT / 'reels' / '_work' / 'credits.json'
    last = json.loads(led.read_text()) if led.exists() else {}
    spent = sum(len(L['say']) for L in cfg['lines'] if L['n'] in done)
    if KEY and not KEY.startswith('paste'):
        used, limit, _ = credits()
        if isinstance(used, int):
            cfg['credits_left'] = limit - used
            if 'left' in last and last['left'] >= limit - used:
                spent = last['left'] - (limit - used)
            led.write_text(json.dumps({'left': limit - used}))
    cfg['credits_spent'] = cfg.get('credits_spent', 0) + spent
    cfg.pop('status', None)
    dur = assemble(cfg, d); save(cfg, d); report(cfg, d, dur)
    print(f"\nLength {dur:.1f}s · about {cfg['credits_spent']} credits on this day · {cfg.get('credits_left', '?')} left")


# ---------- batch: many days at once, grouped by voice ----------
BATCH = ROOT / 'reels' / '_work' / 'batch.json'
INBOX = ROOT / 'reels' / 'batch'
MAX_BLOCK = 2400
WEB_FACTOR = 1.05  # measured: Days 02-06 batch, 3,604 chars -> 3,699 credits (Day 01's 2x was a double Generate)   # characters per website generation (safe under the v3 limit)


def batch_sheet(first, last):
    days = {n: load_lines(n) for n in range(int(first), int(last) + 1)}
    groups = {}
    for n, cfg in days.items():
        for L in cfg['lines']:
            ref = cfg['voices'][L['sp']].lstrip('$')
            groups.setdefault(ref, []).append((n, L))
    blocks, order = [], ['BOTZA_VOICE_ID', 'VOICE_MALE_ID', 'VOICE_FEMALE_ID']
    for ref in sorted(groups, key=lambda r: order.index(r) if r in order else 9):
        cur, size = [], 0
        for n, L in groups[ref]:
            if cur and size + len(L['say']) > MAX_BLOCK:
                blocks.append((ref, cur)); cur, size = [], 0
            cur.append((n, L)); size += len(L['say']) + 2
        if cur: blocks.append((ref, cur))
    INBOX.mkdir(parents=True, exist_ok=True)
    meta = {'days': list(days), 'blocks': []}
    out = [f"# Days {int(first):02d}–{int(last):02d} · ElevenLabs paste sheet (grouped by voice)\n",
           "elevenlabs.io → Text to Speech → model **Eleven v3**. Paste each block, pick its voice and Stability, Generate **once**, Download.",
           "Put all the mp3 files (any names) in `reels/batch/`, then tell Claude.\n"]
    for i, (ref, items) in enumerate(blocks):
        bid = chr(65 + i)
        meta['blocks'].append({'id': bid, 'voice': ref, 'items': [[n, L['n']] for n, L in items]})
        st = days[items[0][0]].get('stability', {}).get(items[0][1]['sp'], 0.5)
        mode = 'Creative' if st < 0.25 else ('Natural' if st < 0.75 else 'Robust')
        dl = sorted({n for n, _ in items})
        out.append(f"## Block {bid} · voice: {VOICE_NAMES.get(ref, ref)} · Stability: {mode} · {len(items)} lines (days {', '.join(f'{d:02d}' for d in dl)}) · {sum(len(L['say']) for _, L in items)} chars")
        out.append('```\n' + '\n\n'.join(L['say'] for _, L in items) + '\n```\n')
    total = sum(len(L['say']) for c in days.values() for L in c['lines'])
    out.append(f"{total} characters · about {int(total * WEB_FACTOR)} credits in all (measured ~1 per character).")
    BATCH.write_text(json.dumps(meta, indent=1), encoding='utf-8')
    (ROOT / 'reels' / '_work' / 'PASTE_batch.md').write_text('\n'.join(out), encoding='utf-8')
    print('\n'.join(out))


def import_batch():
    import soundfile as sf
    meta = json.loads(BATCH.read_text(encoding='utf-8'))
    alld = sorted(int(x.name[3:]) for x in (ROOT / 'reels' / '_work').glob('day[0-9]*') if (x / 'lines.json').exists())
    days = {n: load_lines(n) for n in sorted(set(meta['days']) | set(alld))}   # redos can be for any day
    line = lambda n, k: next(L for L in days[n]['lines'] if L['n'] == k)
    files = [f for f in sorted(INBOX.glob('*')) if f.suffix.lower() in ('.mp3', '.wav', '.m4a')]
    if not files:
        sys.exit(f'No audio files in {INBOX}')
    touched = {}
    for f in files:
        raw = ROOT / 'reels' / '_work' / 'batch_raw'; raw.mkdir(parents=True, exist_ok=True)
        dst = raw / f.name; shutil.move(str(f), dst)
        wav = dst.with_suffix('.in.wav'); to_wav(dst, wav); a = read_wav(wav); chunks = chunk_take(a); heard = ''.join(c[2] for c in chunks)
        cands = [('block', b, difflib.SequenceMatcher(None, norm(' '.join(line(n, k)['text'] for n, k in b['items'])), heard, autojunk=False).ratio()) for b in meta['blocks']]
        who = [k for k, v in VOICE_NAMES.items() if v.split()[0].lower() in f.name.lower()]
        pool = [(n, L) for n, c in days.items() for L in c['lines'] if not who or c['voices'][L['sp']].lstrip('$') in who]
        pend = [(n, L) for n, L in pool if L.get('pending')]
        cands += [('line', (n, L['n']), difflib.SequenceMatcher(None, norm(L['text']), heard).ratio()) for n, L in (pend or pool)]
        kind, what, sc = max(cands, key=lambda x: x[2])
        if kind == 'block':
            items = what['items']
            parts = split_dp(chunks, a, [line(n, k)['text'] for n, k in items])
            for (n, k), part in zip(items, parts):
                L = line(n, k); d = day_dir(n); (d / 'lines').mkdir(parents=True, exist_ok=True)
                sf.write(str(d / 'lines' / f"{k:02d}_{L['sp']}.wav"), part, SR); touched.setdefault(n, set()).add(k)
            print(f"{f.name}: block {what['id']} ({len(items)} lines) match {sc:.2f}")
        else:
            n, k = what; L = line(n, k); d = day_dir(n); (d / 'lines').mkdir(parents=True, exist_ok=True)
            sf.write(str(d / 'lines' / f"{k:02d}_{L['sp']}.wav"), trim(a), SR); touched.setdefault(n, set()).add(k)
            L.pop('pending', None); save(days[n], d)
            print(f"{f.name}: redo of day {n:02d} line {k} match {sc:.2f}")
    # credits: account drop since the last import, shared across the days by characters
    led = ROOT / 'reels' / '_work' / 'credits.json'; last = json.loads(led.read_text()) if led.exists() else {}
    used, limit, _ = credits() if KEY and not KEY.startswith('paste') else (None, None, None)
    chars = {n: sum(len(line(n, k)['say']) for k in ks) for n, ks in touched.items()}
    drop = (last['left'] - (limit - used)) if isinstance(used, int) and 'left' in last else sum(chars.values())
    if isinstance(used, int): led.write_text(json.dumps({'left': limit - used}))
    for n, ks in sorted(touched.items()):
        cfg = days[n]; d = day_dir(n)
        cfg['credits_spent'] = cfg.get('credits_spent', 0) + round(drop * chars[n] / max(1, sum(chars.values())))
        if isinstance(used, int): cfg['credits_left'] = limit - used
        missing = [L['n'] for L in cfg['lines'] if not (d / 'lines' / f"{L['n']:02d}_{L['sp']}.wav").exists()]
        if missing:
            save(cfg, d); print(f'Day {n:02d}: waiting for lines {missing}'); continue
        print(f'Day {n:02d}: checking'); cfg.pop('status', None)
        review(cfg, d, ks); dur = assemble(cfg, d); save(cfg, d); report(cfg, d, dur)
        print(f'Day {n:02d}: {dur:.1f}s')
    print(f'\nCredits used since last import: {drop} · left {cfg.get("credits_left", "?")}')


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__); return
    cmd = a[0]
    if cmd == 'check':
        print('key:', 'set' if KEY and not KEY.startswith('paste') else 'MISSING')
        for k in ('VOICE_MALE_ID', 'VOICE_FEMALE_ID', 'BOTZA_VOICE_ID'):
            print(f'{k}:', 'set' if E.get(k) else 'MISSING')
        print('model:', MODEL)
        if KEY and not KEY.startswith('paste'):
            used, limit, reset = credits()
            if isinstance(used, int):
                print(f'credits: {limit - used} left of {limit} (used {used})' + (f", resets {time.strftime('%d %b %Y', time.localtime(reset))}" if isinstance(reset, int) else ''))
            else:
                print('credits: could not read (', reset, ')')
    elif cmd == 'voices':
        need_key()
        for v in call('GET', '/v1/voices')['voices']:
            lab = v.get('labels') or {}
            print(f"{v['voice_id']}  {v['name']:<28} {lab.get('gender', ''):<7} {lab.get('accent', '')} {lab.get('description', '') or ''} [{v.get('category', '')}]")
    elif cmd == 'estimate':
        cfg = load_lines(a[1])
        ch = est_chars(cfg)
        print(f"Day {int(a[1]):02d}: {len(cfg['lines'])} lines, {ch} characters -> about {int(ch * COST.get(MODEL, 1))} credits on {MODEL}")
        if KEY and not KEY.startswith('paste'):
            used, limit, _ = credits()
            if isinstance(used, int):
                print(f'Account has {limit - used} credits left.')
    elif cmd == 'scenetimes':  # copy the real line times from timing.json into reels/dayNN/SCENE.md
        t = json.loads((day_dir(a[1]) / 'timing.json').read_text(encoding='utf-8'))
        p = out_dir(a[1]) / 'SCENE.md'; s = p.read_text(encoding='utf-8'); rows = s.split('\n')
        for i, r in enumerate(rows):
            m = re.match(r'^\| (\d+|end) \| ([\d.]+–[\d.]+) \|', r)
            if m:
                x, y = (t['duration'], t['duration'] + 2.6) if m.group(1) == 'end' else (t['lines'][int(m.group(1)) - 1]['start'], t['lines'][int(m.group(1)) - 1]['end'])
                rows[i] = r.replace(m.group(2), f'{x:.1f}–{y:.1f}', 1)
        s = re.sub(r'[\d.]+ s dialogue \+ 2\.6 s end card \(~\d+ s total\)', f"{t['duration']:.1f} s dialogue + 2.6 s end card (~{round(t['duration'] + 2.6)} s total)", '\n'.join(rows))
        p.write_text(s, encoding='utf-8'); print('SCENE.md times updated')
    elif cmd == 'paste':
        paste(a[1], None if len(a) < 3 else {int(x) for x in a[2:]})
    elif cmd == 'import':
        import_day(a[1])
    elif cmd == 'batch':
        batch_sheet(a[1], a[2])
    elif cmd == 'importbatch':
        import_batch()
    elif cmd == 'make':
        run(a[1])
    elif cmd == 'redo':
        run(a[1], {int(x) for x in a[2:]})
    elif cmd == 'review':
        d = day_dir(a[1]); cfg = load_lines(a[1])
        review(cfg, d, None if len(a) < 3 else {int(x) for x in a[2:]})
        dur = assemble(cfg, d); save(cfg, d); report(cfg, d, dur)
    elif cmd == 'final':  # after the line check: mark the day final, with an optional note
        d = day_dir(a[1]); cfg = load_lines(a[1])
        cfg['status'] = 'FINAL'
        if len(a) > 2: cfg['notes'] = ' '.join(a[2:])
        save(cfg, d); report(cfg, d, json.loads((d / 'timing.json').read_text(encoding='utf-8'))['duration'])
        print(f'Day {int(a[1]):02d} marked FINAL')
    elif cmd == 'models':
        d = out_dir(a[1]) / 'models'; d.mkdir(parents=True, exist_ok=True)
        for src in [ROOT / '3d-models' / x for x in a[2:]] + [ROOT / '3d-models' / 'botza']:
            if not src.exists():
                sys.exit(f'Model folder not found: {src}')
            dst = d / src.name; dst.mkdir(exist_ok=True)
            for f in list(src.glob('*.glb')) + [src / 'preview.png']:   # models + one look image, nothing else
                if f.exists(): shutil.copy2(f, dst / f.name)
            print('copied', src.name)
    else:
        print(__doc__)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
