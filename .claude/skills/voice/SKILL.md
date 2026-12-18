---
name: voice
description: Build one day's video pack (reels/dayNN/) from a Botza script, one day at a time, ready to send to the video maker (Sagar). The pack holds the script, a 3D scene plan (SCENE.md), the ElevenLabs audio, and the 3D models. Gives the user an ElevenLabs paste sheet with emotion (v3 audio tags + … ? !). The user makes the audio on the website with Hindi library voices and drops the mp3s in. Then it splits them into lines, checks with Whisper that the Hindi words were spoken correctly, redoes only the bad lines, and reports credits used and left. Use when the user types /voice, /voice 3, /voice voices, or asks to make the audio of a script.
---

# /voice: script → final audio, one day at a time

Talk to the user in Hinglish. All commands run from the workspace root.
The tool is `python .claude/skills/voice/voice.py` (called `V` below).
**Never print, cat or read `.env`.** It holds the API key. Use `V check` to see what is set.

## Two ways to make the audio
- **Paste mode (default).** The account is on the free plan, and free plans cannot use library voices (Hindi voices) through the API. So the user pastes the sheet on elevenlabs.io, downloads the mp3s and drops them in. Steps 3P–4P.
- **API mode.** Use it only after the user says they upgraded to a paid plan. `V make` / `V redo`, steps 3–4.

## What the user types
- `/voice`: the next day. This is the lowest `scripts/dayNN.md` whose `reels/_work/dayNN/REPORT.md` is not FINAL yet.
- `/voice 7`: that day.
- `/voice voices`: list the account's voices, so the user can pick the Male, Female and Botza voices for `.env`.
- `/voice credits`: same as `V check`.

Make **one day per command**. Never start the next day on your own.

## Steps

### 0. Check
Run `V check`.
- If the key is MISSING: tell the user to open `.env`, paste the key after `ELEVENLABS_API_KEY=`, save, and run `/voice` again.
- If a voice id is missing: run `V voices`. Show a short list of the voices that fit (male for Voice 1 men, female for Voice 1 women, a warm friendly voice for Botza). Ask the user which ones to use. Then write the ids they choose into `.env` with Edit, replacing only that one line.

### 1. Read the script
Read `scripts/dayNN.md`:
- the header (Voice 1 name, Emotion)
- `## Dialogue (play order)`
- `**Voice settings:**` in Notes

Voice 1 is a man or a woman. Find that day in `3d-models/CAST.md` (both tables, including the GENERAL rows):
- male cast → `$VOICE_MALE_ID`, female cast → `$VOICE_FEMALE_ID`
- if the day is not in the cast, judge from the name (Rohan, Kabir → male; Priya, Neha → female)

### 2. Emotion pass → `reels/_work/dayNN/lines.json`
Create `reels/dayNN/`. Copy the script there as `script.md`, **without the two `## ElevenLabs:` blocks** (the video maker doesn't need them).
Then write `reels/_work/dayNN/lines.json`:
```json
{ "day": 1, "title": "Paani wale ka number",
  "voices": { "ROHAN": "$VOICE_MALE_ID", "BOTZA": "$BOTZA_VOICE_ID" },
  "stability": { "ROHAN": 0.0, "BOTZA": 0.5 },
  "lines": [
    { "n": 1, "sp": "ROHAN", "text": "सोसाइटी का सेक्रेटरी बना था… सोचा था, इज़्ज़त मिलेगी।",
      "say": "[proud] सोसाइटी का सेक्रेटरी बना था… [sighs] सोचा था, इज़्ज़त मिलेगी।" } ] }
```
- **`text`** is the script line exactly as written. It is used for captions and the check. Never change it.
- **`say`** is what goes to ElevenLabs: the same words, plus emotion. This replaces the user's manual "… and ?" work.
  - **v3 audio tags**, in English inside square brackets, before the phrase they colour. Use 1–2 per line, never more than 3. Good tags:
    - frustration and tiredness: `[sighs]` `[exhales]` `[frustrated]` `[annoyed]` `[tired]`
    - sarcasm and deadpan: `[sarcastic]` `[deadpan]`
    - happiness: `[excited]` `[happy]` `[laughs]` `[chuckles]` `[relieved]`
    - curiosity and surprise: `[curious]` `[surprised]` `[nervous]` `[whispers]`
    - Botza's voice: `[warmly]` `[confident]` `[playful]`
  - **Punctuation:**
    - `…` for a pause or hesitation
    - `?` so questions rise
    - `!` for energy
    - `—` for a sudden break
    - a comma for a short breath
  - Follow the script's Emotion and Loops notes:
    - the hook line carries the strongest feeling
    - the twist or ending gets a clear shift (for example, tired → `[laughs]` relief)
    - **Botza** stays calm, warm and confident. Never shouting, never sad. At most a `[chuckles]` or `[playful]` on the wink line.
  - Keep `"…"` quotes that a character reads out (someone else's question). Add a tag like `[mimicking]` only if it fits.
- **Stability.** v3 only takes 0.0, 0.5 or 1.0. Take the script's Voice settings: below 40% → 0.0 (expressive), 40–70% → 0.5, above 70% → 1.0. Botza is 0.5.

### 3P. Paste sheet (paste mode)
Create `reels/dayNN/audio/`. Run `V paste NN`. It writes `reels/_work/dayNN/PASTE.md` and prints it.
Show the user the sheet **in chat**: one code block per speaker, with the voice name and the Stability setting above it. Then tell them:
1. On elevenlabs.io → Text to Speech, pick model **Eleven v3**.
2. Paste the first block, choose the voice and Stability, Generate, Download.
3. Do the same for the other block.
4. Put both mp3s (any names) in `reels/dayNN/audio/` and say "ho gaya".

The suggested voices are in `VOICE_NAMES` in voice.py (Bunty for men, Kanika for women, Viraj for Botza). They are already in `.env` as IDs. If the user picks other voices, just note the names.

### 4P. Import
When the user says the files are in, run `V import NN` (timeout 600000). It:
- moves the files to `_work/dayNN/raw/`
- recognises each file's speaker with Whisper, or recognises a single-line redo
- cuts each speaker's take into its lines: Whisper's word times are matched to the script, and each cut goes in the pause nearest a line boundary
- checks every line and builds `audio/full.mp3` and the per-speaker files

If a line's check looks cut wrong (words from the next line in it), give that speaker's lines one per generation (`V paste NN <line numbers>`). Then go to step 5.

For a **redo in paste mode**:
1. Fix `say` in lines.json.
2. Run `V paste NN <n>` and give the user just that line to paste.
3. They drop the new mp3 in `audio/`, and `V import NN` swaps in only that line.
4. Run `V scenetimes NN`, so SCENE.md's shot times follow the new audio.
5. Keep Botza's voice the same as in that day's take. The file name of the take shows which voice was used.

### 3. Credits first (API mode)
Run `V estimate NN`. Tell the user in one line: "Day NN: about X credits, account has Y left."
- If X > Y, stop and say so.
- Otherwise go on. The `/voice` command is the user's go-ahead.

### 4. Make (API mode)
Run `V make NN` (timeout 600000). It:
- makes one mp3 per line in the right voice
- trims silence
- has Whisper hear every line back
- writes `full.mp3`, one file per speaker, `timing.json` and `REPORT.md`

### 5. Check the Hindi (your judgement)
For every line flagged `check` or `bad`, compare what Whisper heard with `text`.
- **Fine, ignore these:**
  - English words written in Latin (PDF, DM, bot)
  - नुक़्ता, anusvara or matra spelling differences
  - a missing tag sound
  - numbers written as digits
  - small Whisper slips on a word that sounds right
- **Redo:**
  - a word is missing, extra, swapped or clearly mispronounced
  - the line is cut off or has gibberish
  - it is far too fast or slow (cps)
  - an English accent on a Hindi word (Whisper hears a different word)

To redo:
1. Change only `say` in `lines.json`. Respell the problem word phonetically in Devanagari (डी-एम → डी एम). Or move or drop a tag. Never respell बॉटज़ा.
2. Run `V redo NN <line numbers>`. It costs credits for those lines only.
3. Allow at most **2 redos per line**. After that, mark the line for the user to listen to and move on.

When every line is fine, run `V final NN "<one line on what you judged and fixed>"`.

### 6. Models + scene plan
Copy the day's characters with `V models NN <set>/<folder> [more…]`. Botza is always added.
- Use the cast row for that day, for example `male/01-secretary`.
- If the day names two characters (for example Day 08: Student daughter + Planner mummy), copy both.
- Only the .glb files and one `preview.png` go in.

Then write **`reels/dayNN/SCENE.md`** for the video maker (in English). Follow the format of `reels/day01/SCENE.md`, and read `reel-rules/RULEBOOK.md` first.
- Sections:
  - format and story
  - what's in the folder (models with their prefixes, the flatShading note)
  - set: place, props, light, Botza's desk spot
  - **shot table, one row per line**: time from `reels/_work/dayNN/timing.json`, speaker, shot (hook wide / CU / Botza CU / STEP insert / proof insert / CTA / twist / end card), expression from the model's list, on-screen text and UI
  - sound
  - product truth
  - thumbnail idea
- The hook question must be on screen within 2 s, and every line needs a new visual (no flat stretch).
- End with one line listing the rules used.
- The shot table rows must look like `| 3 | 11.0–17.1 | …` (line number, then start–end), and the end card row like `| end | … |`. Then `V scenetimes NN` fills in the real times after the audio is in, and again after every redo.

### 7. Report to the user (Hinglish, short)
- the folder `reels/dayNN/` is ready to send: `script.md`, `SCENE.md`, `audio/`, `models/`. Listen to `audio/full.mp3`.
- length in seconds
- credits used on this day, and credits left. Also how many more days that covers: about the left credits divided by this day's cost.
- which lines were redone and why, and any line they should listen to
- the next step: "Agla din chahiye toh `/voice` likho."

Say clearly that you can't hear audio. The check is Whisper's transcript plus your reading of it. Ask them to tell you any line whose feeling is off; you will change its tags and redo only that line.

## Lessons from finished days (apply every time)
- **Botza's name:** always write **बॉटज़ा**, never with a hyphen. The owner confirmed this is the correct pronunciation. If the voice says it wrong, redo only that line, still spelled बॉटज़ा.
- **One voice per role, every day:**
  - Botza = **Viraj – Viral Ad & Content**
  - men = **Bunty – Funny Best Friend**
  - women = **Kanika – Warm, Expressive and Natural**, until the user picks another
  - Never switch mid-day.
- **Length:** emotional v3 voices speak slowly. Day 01 came out at 55 s against a 45 s estimate.
  - Add `…` only where the script already pauses. Use at most 1 tag in most lines and 2 in the hook and the ending, and put no tag on plain info lines.
  - Aim for ≤ 50 s.
- **Credits:** measured at ~1 credit per character on the website (Days 02–06 batch: 3,604 chars → 3,699 credits). Day 01's 2× came from pressing Generate twice. Tell the user to press Generate **once per block**, and to redo only after you name a line.
- **Batch mode:** `V batch A B` groups many days' lines by voice into blocks of up to 2,400 characters. The user drops all the mp3s in `reels/batch/`, and `V importbatch` sends every line to its day. Size the batch to the credits left, and keep ~1,000 credits for redos.
- **Splitting:** v3 pauses longer at `…` than between lines, so a longest-pause cut fails. Whisper also loops on long takes ("बद़ बद़ बद़"). `V import` and `V importbatch` therefore cut the take at every pause and let Whisper hear each short piece alone. Then they match runs of pieces to script lines, choosing the best text match.
- **Spellings for the voice:** **आम** ("common") came out as "ओम" (Days 03 and 07), so write it in Latin as **aam** in `say`; the caption text stays आम. डी-एम → **डी एम**. Keep English product words in Devanagari (पीडीएफ़, लिंक, डैशबोर्ड).
- **Whisper spelling slips are not errors:** सुसाटी, बाट, दीम for सोसाइटी, बॉट, डीएम. Judge whether the word sounds right, not whether it is spelled the same.

## Folder of a finished day (send this whole folder; nothing else is in it)
```
reels/day01/
  script.md        the dialogue + story notes
  SCENE.md         the 3D scene plan, shot by shot, with times
  audio/full.mp3   the whole dialogue in play order (listen to this)
  audio/ROHAN.mp3, audio/BOTZA.mp3   one file per speaker, for /3d sync
  models/01-secretary/, models/botza/   the .glb files + preview.png
```
Working files stay in `reels/_work/dayNN/`, which is not sent:
- `lines.json`: text, emotion, check results, credits
- `lines/`: one file per line, so a single line can be redone
- `timing.json`
- `REPORT.md`: FINAL / NEEDS CHECK

## Credits
- About 1 credit per character on `eleven_v3` (tags count too). One script costs ~600–800, so 10,000 free credits make ~12–15 days.
- A redo costs only that line.
- `review` re-runs the check for free.
- If the user wants cheaper days: `eleven_flash_v2_5` costs about half, but has no emotion tags. Change `ELEVENLABS_MODEL` in `.env` only if they ask.
