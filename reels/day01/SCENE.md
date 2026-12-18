# Day 01 · Paani wale ka number · 3D scene plan

**Format:** 9:16 (1080×1920), 55.3 s dialogue + 2.6 s end card (~58 s total). Hindi voices, Hindi captions.
**Story:** Rohan became society secretary "for respect". All day he gets calls asking for the plumber's number, renovation hours and the maintenance date. Botza takes over the questions through a private link. Twist: the last caller is his wife, and for the first time he gets respect.

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. The times below are from this file.
- `audio/ROHAN.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/01-secretary/`: **Rohan**, prefix `Secretary_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `Secretary_`
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Rohan's face looks faceted. Botza looks fine either way.

## Set
- **Place:** a small society office on the ground floor of an apartment complex. Early morning, then day.
- **Props:**
  - a desk with a mobile phone face-up and a small "SECRETARY" brass nameplate
  - a register book and a steel tea glass
  - behind him, a notice board with pinned papers ("WATER TIMINGS", "MAINTENANCE DUE")
  - a window showing apartment towers
- **Light:** warm 6 AM sunrise through the window (orange key), cool fill. For the line-8 "2 AM" beat, dim to blue night light and turn on a desk lamp, then return.
- **Botza:** sits on the desk to the right of the phone, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). Hide it, or keep it in the dark, until line 5.

## Shots (times match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–4.8 | Rohan | **HOOK wide → slow push-in.** Rohan at the desk, chest out, adjusting the nameplate. | smirk on "सेक्रेटरी बना था", stressed on "सोचा था" | Big caption in the first second: **"सेक्रेटरी बना… इज़्ज़त मिली?"** The question has to be on screen within 2 s. |
| 2 | 5.1–10.7 | Rohan | CU, head and shoulders | eyeroll | Phone insert: lock screen **6:00 AM**, call from "B-204". Caption chip: "6:00 AM · पानी वाले का नंबर?" |
| 3 | 11.0–17.1 | Rohan | **Intensifier.** Fast UI montage over a CU. | stressed | Call and message cards stack fast: "रेनोवेशन कितने बजे तक?", "मेंटेनेंस की लास्ट डेट?". A **call counter** ticks 1 → **40 कॉल**, landing on "चालीस". |
| 4 | 17.4–19.7 | Rohan | CU, then the phone on the desk buzzing | pleading | The phone vibrates and slides on the desk (vibration buzz, no ringtone). He stares at it. |
| 5 | 20.0–24.8 | Botza | **Botza CU, desk level** (Rohan blurred behind) | neutral → happy on "मैं हूँ बॉटज़ा" | Botza's antenna tips glow on its entrance; a small "Botza" name chip. Soft pad starts. |
| 6 | 25.1–29.7 | Botza | **STEP 1 insert** (full-screen UI) | – | "Create bot" screen: a **Society_Rules.pdf** card uploads, with chips for पानी वाला · प्लंबर · रेनोवेशन रूल्स. |
| 7 | 30.0–33.3 | Botza | **STEP 2 insert** | – | A private link card with a lock icon: **"Society Help · सिर्फ़ मेंबर्स के लिए"**. A "Copy link" tap. |
| 8 | 33.5–36.2 | Rohan | **Re-hook.** CU, the room goes to night blue, desk lamp on. | confused | A clock chip shows **2:00 AM**. |
| 9 | 36.5–39.7 | Botza | Botza CU, then a proof insert | wink on "तब भी जवाब मैं दूँगा" | Chat insert at 2:07 AM. A resident asks "पानी वाले का नंबर?", and the bot replies with the number from the PDF (fictional: "Ramesh Water · 98xxx xxx12"). Then "link shared in Society Group". |
| 10 | 39.9–44.7 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Comment BOT"**, with a gentle pulse. Groove music from here. |
| 11 | 45.0–55.0 | Rohan | Back to day light. CU, then wide. | surprised on "बीवी", relieved and laughing at the end | Phone insert: **"बीवी ❤️ calling"**. He forwards the link (a whoosh). Last caption: **"आज पहली बार इज़्ज़त मिली!"** |
| end | 55.3–57.9 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells or ringtones. Use phone **vibration buzz**, taps, message pops, a whoosh on each insert, and the counter's tick-tick-tick on line 3.
- Morning bed: birds and a distant society gate or scooter. Night beat (line 8): fan hum.
- A soft pad from line 4, then a warm 92–96 BPM groove from Botza's entrance (line 5). Duck it under the voice.

## Product truth (keep it accurate)
- Botza answers only from what the society gives it (the PDF). Show no calls made by Botza and no live bookings.
- The link is private, for members only. All names and numbers are fictional.

## Thumbnail idea
- Rohan stressed, the phone at his ear, "40 कॉल" in red.
- Botza on the desk, calm.
- Text: **"सेक्रेटरी = पानी वाले का नंबर?"**

_Rules used: H1 (question on screen within 2 s), R1/R2/R3 (40-calls intensifier at ~11 s, the 2 AM re-hook at ~33 s), E1 + loop-back (respect comes back at the end), X1 (no flat stretch: a new visual every line)._
