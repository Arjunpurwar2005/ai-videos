"""Check /script day files. Usage: python check.py [--fix] scripts/day01.md [more files...]  (or a folder)
--fix rebuilds both ElevenLabs blocks and the Words count from the Dialogue section first
(edit the Dialogue only, then run --fix). Prints OK or the problems for each file; exit code 1 if any."""
import re, sys, pathlib

CTA = 'कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।'
LATIN = re.compile(r'[A-Za-z]')

def check(path):
    t = pathlib.Path(path).read_text(encoding='utf-8')
    probs = []
    head = re.match(r'# Day (\d+) · (STORY|GENERAL) · .+', t)
    if not head: probs.append('first line must be "# Day NN · STORY|GENERAL · <segment>"')
    typ = head.group(2) if head else 'STORY'
    m = re.search(r'\*\*Voice 1:\*\* ([A-Z]+)', t)
    v1 = m.group(1) if m else None
    if not v1: probs.append('missing "**Voice 1:** NAME"')
    dia = re.findall(r'^\d+\. \*\*([A-Z]+):\*\* (.+)$', t, re.M)
    if not dia: probs.append('no dialogue lines'); return probs
    speakers = {s for s, _ in dia}
    if speakers - {v1, 'BOTZA'}: probs.append(f'unexpected speakers {speakers - {v1, "BOTZA"}}')
    def block(name):
        b = re.search(r'## ElevenLabs: Voice \d · ' + name + r'\s*\n```\n(.*?)\n```', t, re.S)
        return [l.strip() for l in b.group(1).split('\n') if l.strip()] if b else None
    for name in (v1, 'BOTZA'):
        want = [l for s, l in dia if s == name]
        got = block(name)
        if got is None: probs.append(f'missing ElevenLabs block for {name}')
        elif got != want: probs.append(f'ElevenLabs block for {name} does not match the dialogue lines')
    spoken = ' '.join(l for _, l in dia)
    words = sum(1 for w in spoken.split() if re.search(r'[\u0900-\u097F]', w))
    if not 100 <= words <= 130: probs.append(f'{words} words (want 105–125)')
    if LATIN.search(spoken): probs.append('Latin letters in spoken lines: ' + ', '.join(sorted(set(re.findall(r'[A-Za-z]+', spoken)))[:8]))
    bl = [l for s, l in dia if s == 'BOTZA']
    if not any('बॉटज़ा' in l for l in bl[:2]): probs.append('Botza must say "बॉटज़ा" in its first or second line')
    if typ == 'STORY' and CTA not in bl: probs.append('STORY reel needs the exact CTA line')
    if dia[-1][0] != v1: probs.append('last line should be Voice 1 (loop-back)')
    n1, n2 = sum(s == v1 for s, _ in dia), len(bl)
    if not (4 <= n1 <= 8 and 3 <= n2 <= 7): probs.append(f'line counts Voice1={n1}, Botza={n2} (want 5–7 / 4–6)')
    if '## Notes' not in t or 'Rules used' not in t: probs.append('missing Notes / Rules used')
    return probs, words

def fix(path):
    p = pathlib.Path(path); t = p.read_text(encoding='utf-8')
    dia = re.findall(r'^\d+\. \*\*([A-Z]+):\*\* (.+)$', t, re.M)
    m = re.search(r'\*\*Voice 1:\*\* ([A-Z]+)', t)
    if not dia or not m: return
    for name in (m.group(1), 'BOTZA'):
        body = '\n\n'.join(l for s, l in dia if s == name)
        t = re.sub(r'(## ElevenLabs: Voice \d · ' + name + r'\s*\n```\n).*?(\n```)', lambda mm: mm.group(1) + body + mm.group(2), t, flags=re.S)
    words = sum(1 for w in ' '.join(l for _, l in dia).split() if re.search(r'[\u0900-\u097F]', w))
    t = re.sub(r'\*\*Words:\*\* ~?\d+ · \*\*~?\d+ s\*\*', f'**Words:** {words} · **~{round(words / 2.75)} s**', t)
    p.write_text(t, encoding='utf-8')

def main(args):
    do_fix = '--fix' in args; args = [a for a in args if a != '--fix']
    files = []
    for a in args or ['scripts']:
        p = pathlib.Path(a)
        files += sorted(p.glob('day*.md')) if p.is_dir() else [p]
    bad = 0
    for f in files:
        if do_fix: fix(f)
        r = check(f)
        probs, words = (r, '?') if isinstance(r, list) else r
        if probs: bad += 1; print(f'✗ {f.name}: ' + ' | '.join(probs))
        else: print(f'✓ {f.name} ({words} words)')
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main(sys.argv[1:])
