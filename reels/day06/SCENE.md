# Day 06 · Ye kiska logo hai? · 3D scene plan

**Format:** 9:16 (1080×1920), ~49.9 s dialogue + 2.6 s end card (~52 s total). Hindi voices, Hindi captions.
**Story:** Rohan runs a hill homestay. His website had a free chatbot with another company's logo on top and their ads inside. A guest asked, "this chatbot is yours, right?", and Rohan had no answer; another guest laughed, "is this a homestay or their shop?" Botza carries no name but his and takes on his site's colours. No ads, no laughs: check-in time and kitchen rules, answered like the homestay's own bot. When the question comes again, he says, "हाँ जी, अपना है!"

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. Once it's in, the times below are matched to this file.
- `audio/ROHAN.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/04-homestay/`: **Rohan**, prefix `Homestay_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `Homestay_`
  - look: full beard, beanie, mustard sweater, maroon muffler, boots
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.
- The guests have no model. Show them only through UI: chat messages and a review card.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Rohan's face looks faceted. Botza looks fine either way.

## Set
- **Place:** the reception counter of a small wooden hill homestay, **"Pine Nest Homestay"** (fictional). Misty morning.
- **Props:**
  - a wooden counter with a laptop showing the homestay website, a guest register and pen, a small potted plant
  - brass key hooks with room keys on the wall behind him, a framed photo of the valley
  - a kettle and two cutting-chai glasses on a side shelf
  - a window with pine trees and mist
- **Light:**
  - Lines 1–4: cool, grey misty light through the window, a single warm lamp on the counter.
  - From Botza's entrance (line 5): the mist thins and soft sun breaks through, warm on his face.
  - Line 7: a quick dip back to grey for the re-hook, then warm again on line 8.
- **Botza:** sits on the counter to the right of the laptop, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). Hide it, or keep it in the dark, until line 5.

## Shots (times are estimates; after the audio is in, `voice.py scenetimes 6` makes them match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–5.6 | Rohan | **HOOK.** Wide → slow push-in. Rohan behind the counter, he looks away from the laptop. | stressed (embarrassed) | Big caption in the first second, as a guest chat bubble: **"ये चैटबॉट… आपका ही है ना?"** Then a small chip: **"और मैं चुप।"** Why he's silent is held back. |
| 2 | 5.9–10.7 | Rohan | CU, then a website insert | eyeroll | The Pine Nest site, and in its corner a chat widget with another company's big logo (**"ChatZoo"**, fictional, half-blurred). A red circle around that logo. Caption: **"वेबसाइट मेरी… लोगो किसी और का!"** |
| 3 | 11.0–16.3 | Rohan | **Intensifier.** UI insert over a CU. | pleading | A blinking **"Sponsored"** ad strip pops up inside the widget (blurred, fictional). Then a guest review card: **"ये होमस्टे है या उनकी दुकान?"** with a laughing emoji, and the star rating drops 5 → 3. |
| 4 | 16.6–21.6 | Rohan | CU, cursor hovering over "Add new chatbot" on the laptop | confused | Caption: **"फिर वही बेइज़्ज़ती?"** Soft pad starts. |
| 5 | 21.9–27.0 | Botza | **Head fake. Botza CU, counter level** (Rohan blurred behind) | neutral → wink on "किसी और का नाम नहीं होता" | Botza's antenna tips glow on its entrance; a small "Botza" name chip. Widget insert: the other logo peels off and the **Pine Nest logo** takes its place. Chip: **"लोगो: सिर्फ़ आपका"**. Sun breaks through. |
| 6 | 27.3–30.9 | Botza | **Split insert** | happy | Left: the old widget (other logo + "Sponsored"). Right: a chat box in the homestay's own pine-green and wood colours; a colour picker slides to match the site. Caption: **"वही रंग, वही अंदाज़"** |
| 7 | 31.2–31.9 | Rohan | **Re-hook.** Snap CU, the light dips to grey. | confused | A 0.5 s glitch flash of the "Sponsored" strip and the laughing review. Caption: **"ऐड? फिर हँसी?"** |
| 8 | 32.2–37.6 | Botza | Botza CU, then a chat insert in the homestay's colours | happy | Guest: **"चेक-इन कितने बजे?"** → **"चेक-इन दोपहर 12 बजे से। किचन रात 10 बजे तक।"** (from the homestay's house rules, fictional). Chip: **"Ads: 0"**. |
| 9 | 37.9–42.8 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Comment BOT"**, with a gentle pulse. |
| 10 | 43.1–49.6 | Rohan | Warm sun. Wide, then CU. He reads a new guest message, then answers with a grin. | surprised → smirk on "हाँ जी, अपना है!" | Guest bubble again: **"ये चैटबॉट आपका ही है ना?"** A new review card slides in with 5 stars. Last caption: **"हाँ जी, अपना है!"** |
| end | 49.9–52.5 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells, chimes or ringtones. Use laptop taps, message pops, a whoosh on each insert, a glitch zap on the line-7 flash, and a soft "peel" on line 5 when the old logo comes off.
- Hill bed: wind in the pines, a few birds, a wooden floor creak, the kettle bubbling softly on the shelf.
- A soft pad from line 4, then a warm 92–96 BPM groove from Botza's entrance (line 5). Duck it under the voice. Drop the music for the line-7 beat, then bring it back on line 8.

## Product truth (keep it accurate)
- Botza has its own look on the homestay's site: the homestay's logo and colours, with no third-party logo and no ads.
- It answers only from the homestay's own website and documents (house rules: check-in time, kitchen rules). It takes no bookings or payments and makes no calls.
- Setup is "link/PDF → क्रिएट बॉट", with no tech team (not shown in this reel; don't contradict it).
- The homestay name, the "ChatZoo" logo, the times and the reviews are fictional.

## Thumbnail idea
- Rohan embarrassed at the counter, hand on his beanie.
- The laptop widget with someone else's logo, circled in red, and a "Sponsored" strip.
- Botza on the counter, calm.
- Text: **"मेरी वेबसाइट, किसी और का लोगो?"**

_Rules used: H1 (the guest's question on screen within 1 s, the reason held back), R1/R2/R3 (other logo plus ads and the laughing review as intensifier at ~6–11 s, Botza's "no name but yours" head fake at ~20 s, "ऐड? फिर हँसी?" re-hook at ~31 s), E1 + loop-back (the same guest question, answered with pride), X1 (a new visual every line)._
