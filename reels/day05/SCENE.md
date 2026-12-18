# Day 05 · Khaali pet, subah 6 baje · 3D scene plan

**Format:** 9:16 (1080×1920), ~47.7 s dialogue + 2.6 s end card (~50 s total). Hindi voices, Hindi captions.
**Story:** Neha's papa has a fasting blood test today. It's 6 AM, papa is hungry and asking for chai, and the lab opens at 8. The lab's phone is off. She opens the lab's website, sure that nobody answers this early, but the lab's own bot does: per the lab's test-prep guide, no chai, plain water is fine. Is it sure? Yes: the lab put in its own guide, and Botza speaks only from that.

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. Once it's in, the times below are matched to this file.
- `audio/NEHA.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/03-student/`: **Neha**, prefix `Student_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `Student_`
  - look: long open hair, pink headband, lilac sweatshirt (her backpack can hang on the chair)
- `models/04-doctor/`: **lab staff** (does not speak), prefix `Doctor_`
  - same 15 files and rig, swap `Riya_` → `Doctor_`
  - look: bun, glasses, white coat over teal scrubs, stethoscope
  - appears only in one short flashback cut on line 8 (see Shots). Never lip-synced.
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.
- **Papa** has no model. Keep him off-screen and show him through props: his empty plate, his reading glasses, the steel tea glass he's eyeing, a chair pulled out at the edge of frame.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Neha's and the lab staff's faces look faceted. Botza looks fine either way.

## Set
- **Place:** the family's dining table at home, 6 AM. One flashback cut at the lab's front desk (line 8).
- **Props:**
  - a dining table with Neha's phone face-up, a steel tea glass and a kettle, a jug of water and a glass, papa's empty plate and reading glasses
  - a lab slip on the table: **"Shubh Diagnostics · Fasting Blood Sugar · 8:30 AM"** (fictional lab)
  - a wall clock showing **6:02**, a window
  - lab flashback: a front desk with a computer, a "Shubh Diagnostics" sign, a test-tube rack
- **Light:**
  - Lines 1–4: pre-dawn blue, a single warm kitchen light, the phone screen lighting her face.
  - From Botza's entrance (line 5): the first orange sunrise slowly creeps through the window.
  - Line 8 flashback: flat, bright clinic daylight, slightly desaturated, with a "कल · 4:00 PM" chip.
  - Line 10: full warm morning sun.
- **Botza:** sits on the dining table to the right of her phone, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). Hide it, or keep it in the dark, until line 5.

## Shots (times are estimates; after the audio is in, `voice.py scenetimes 5` makes them match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–5.3 | Neha | **HOOK.** Wide → slow push-in. Neha at the dining table, glancing at papa's empty chair and the wall clock. | stressed | Big caption in the first second: **"खाली पेट टेस्ट… चाय पी सकते हैं?"** Then a chip: **"6:02 AM · लैब खुलेगी 8:00 AM"**. The answer is held back until line 6. |
| 2 | 5.5–9.5 | Neha | CU, mimicking papa, then an insert of the steaming tea glass | eyeroll (fond) | Two speech chips float in from the off-screen chair, tagged "पापा": **"चाय पी लूँ?"** **"पानी तो चलेगा ना?"** |
| 3 | 9.8–13.9 | Neha | **Intensifier.** Phone insert over a CU. | stressed → pleading on "आज ही!" | She taps "Call Shubh Diagnostics": the screen shows **"अभी बंद है · खुलने का समय 8:00 AM"**. A red chip slams in: **"टेस्ट: आज 8:30 AM"**. |
| 4 | 14.2–17.6 | Neha | CU, phone in both hands | pleading | Phone insert: the lab's website loads. A small chat bubble pulses in the corner, unnoticed. Caption: **"इतनी सुबह कौन जवाब देगा?"** Soft pad starts. |
| 5 | 17.9–23.3 | Botza | **Head fake. Botza CU, table level** (Neha blurred behind) | neutral → happy on "मैं दूँगा" | Botza's antenna tips glow on its entrance; a small "Botza" name chip. Website insert: the chat opens in the lab's own colours, with the lab's logo. Chip: **"24×7"**. First sunlight hits the window. |
| 6 | 23.5–27.8 | Botza | Botza CU, then a proof insert | neutral | Chat: **"चाय पी सकते हैं?"** → **"चाय नहीं, सादा पानी चलेगा।"** Source chip under the answer: **"टेस्ट-प्रेप गाइड · पेज 2"**. A red cross lands on the tea glass; the water glass gets a tick. |
| 7 | 28.0–31.1 | Neha | **Re-hook.** CU, she pulls the phone closer. | confused | Caption: **"पर ये पक्का?"**, then a red flash **"ग़लत निकला तो टेस्ट बेकार!"** |
| 8 | 31.4–35.4 | Botza | Botza CU → **flashback cut: the lab staff** (`Doctor_`) at the front desk, ~2 s → back to Botza | Botza: neutral → happy; lab staff: smirk (friendly smile), no lip-sync | Flashback (chip **"कल · 4:00 PM"**): the lab staff uploads **Test_Prep_Guide.pdf** and taps **"क्रिएट बॉट"**. Back on Botza, chip: **"सिर्फ़ लैब की गाइड से"**. |
| 9 | 35.7–40.7 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Comment BOT"**, with a gentle pulse. |
| 10 | 41.0–47.4 | Neha | Morning sun. Wide, then CU. She pours a glass of water and slides it to papa's chair. | relieved → smirk | Clock shows 6:05. Last caption: **"लैब बंद… पर जवाब खुला था।"** |
| end | 47.7–50.3 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells, chimes or ringtones (no kettle whistle either). Use phone taps, a muted "call closed" pop on line 3, message pops, a whoosh on each insert, and a water pour on line 10.
- Pre-dawn bed: ceiling fan hum and a quiet house; the kettle bubbles softly on line 2. From line 5, the first birds outside. The flashback (line 8) gets a light clinic room tone.
- A soft pad from line 4, then a warm 92–96 BPM groove from Botza's entrance (line 5). Duck it under the voice.

## Product truth (keep it accurate)
- Botza answers only from the lab's own test-prep guide (a PDF the lab uploaded) and its website. It gives no medical advice of its own.
- It books no tests, shows no reports and makes no calls. It only answers from the guide, at any hour.
- The chat sits on the lab's own site with the lab's look (no third-party logo or ads).
- The lab name, times, page number and chat text are fictional.

## Thumbnail idea
- Neha stressed, holding the phone, the wall clock at 6:00 in the back.
- The tea glass with a red cross, the water glass with a tick.
- Botza on the table, calm.
- Text: **"खाली पेट टेस्ट: चाय या पानी?"**

_Rules used: H1 (question on screen within 1 s, answer held back to line 6), R1/R2/R3 (papa's chai plus "lab closed" intensifier at ~6–11 s, the site bot answering at 6 AM as head fake at ~19 s, "पर ये पक्का?" re-hook at ~30 s), E1 + loop-back ("सुबह के छह बजे, लैब बंद" returns with the answer open), X1 (a new visual every line)._
