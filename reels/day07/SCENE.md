# Day 07 · AI jhooth kyun bolta hai? · 3D scene plan

**Format:** 9:16 (1080×1920), ~50.1 s dialogue + 2.6 s end card (~53 s total). Hindi voices, Hindi captions. GENERAL reel (AI explainer: hallucination).
**Story:** Rohan's old chatbot told a customer, with full confidence, "Open on Sunday too!" The customer came and found the shutter down. Did the AI lie on purpose? Botza explains with the street uncle who gives directions even when he doesn't know the way: that guessing is called hallucination. Botza's fix is a map: it answers only from your website and documents, and says "I don't know" for anything that isn't there.

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. The times below are estimates until the audio is in.
- `audio/ROHAN.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/03-explainer/`: **Rohan**, prefix `Explainer_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `Explainer_`
  - look: curly hair, round glasses, Botza-orange tee, open denim shirt
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Rohan's face looks faceted. Botza looks fine either way.

## Set
- **Place:** the counter of Rohan's small café ("Rohan's Café", fictional), Monday morning, just after opening.
- **Props:**
  - a wooden counter with a laptop showing his old chatbot, a cash box, a steel tea glass
  - a small "OPEN · 9 AM–8 PM" board on the counter (no Sunday hours written anywhere, which is the point)
  - behind him, a half-raised rolling shutter and a window onto the lane
  - a menu board on the wall
- **Light:**
  - Morning: warm sunlight through the half-raised shutter (orange key), cool fill.
  - Line 2 insert (Sunday, shutter down): flat grey daylight, a bit gloomy.
  - Lines 4–6 (the uncle story): the inserts use a warm, sepia "memory" tint; the café light stays normal.
- **Botza:** sits on the counter to the right of the laptop, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). Hide it, or keep it in the dark, until line 3.

## Shots (times are estimates; after the audio is in, `voice.py scenetimes 07` makes them match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–5.1 | Rohan | **HOOK.** Wide → fast push-in. Rohan slams the laptop half-shut and points at it. | surprised → stressed on "पूरे कॉन्फ़िडेंस से" | Big caption in the first second: **"AI झूठ क्यों बोलता है?"** The question has to be on screen within 2 s. Chat insert on the laptop: "रविवार खुले हैं?" → bot: "हाँ जी! 😊" |
| 2 | 5.4–10.4 | Rohan | **Intensifier.** Insert, then CU. | eyeroll | Insert: the customer's phone view of the café with the **shutter down**, a "SUNDAY" date chip. The bot reply "हाँ जी!" gets a red **❌** stamp (whoosh + thud). |
| 3 | 10.6–14.2 | Botza | **Botza CU, counter level** (Rohan blurred behind) | thinking on "झूठ?" → wink on "मैं बॉटज़ा" | **Head fake:** caption "झूठ?" with a strike-through, then "वजह… और भी अजीब". Antenna tips glow on its entrance; a small "Botza" name chip. |
| 4 | 14.5–19.2 | Botza | **Story insert** (full-screen, sepia memory tint) | – | A flat illustrated street corner: an uncle silhouette in a vest points confidently, speech bubble **"सीधा जाके लेफ़्ट!"**. A dotted path goes left… into a dead end. |
| 5 | 19.4–23.6 | Rohan | CU | smirk (laughing) | Caption chip: **"शर्मा अंकल 😂"**. Then a small "?" pops next to his laptop on "मेरे बॉट से क्या लेना?". |
| 6 | 23.8–30.3 | Botza | Botza CU → **split insert** | deadpan → neutral on "हैलुसिनेशन" | Split: the uncle's "सीधा जाके लेफ़्ट!" on top, the bot's "हाँ जी, रविवार खुले हैं!" below. Both get a **"अंदाज़ा"** tag. Then a big title card: **"Hallucination = कॉन्फ़िडेंट गेस"**. |
| 7 | 30.6–31.7 | Rohan | **Re-hook.** Snap zoom to CU. | stressed (alarmed) | Caption: **"अगला बॉट भी?!"** The laptop screen flickers. A quick heartbeat thump, no music for a beat. |
| 8 | 32.0–36.8 | Botza | Botza CU → **map insert** | happy | The uncle silhouette now holds a **map**. The map morphs into two cards: **"rohanscafe.in"** (website) and **"Timings.pdf"** (fictional). Caption: "मेरा नक़्शा = आपकी वेबसाइट + डॉक्यूमेंट्स". |
| 9 | 37.1–40.9 | Botza | **Proof insert** (chat on the café site, Botza in the café's own colours, no third-party logo) | wink at the end | Chat 1: "रविवार खुले हैं?" → "नहीं, रविवार बंद · Timings.pdf" ✓. Chat 2: "पार्किंग है?" → **"मुझे नहीं पता, ये वेबसाइट पर नहीं लिखा।"** Caption: **"सिर्फ़ आपके डॉक्यूमेंट्स से · नहीं पता तो 'नहीं पता'"**. |
| 10 | 41.2–44.0 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Follow"**, with a gentle pulse. Small sub-chip: "AI, आसान भाषा में". |
| 11 | 44.3–49.8 | Rohan | Medium → wide. He opens the laptop again, shaking his head and laughing. | smirk → relieved | Loop-back to the hook: the "झूठ" word from line 1 flips into the uncle's speech bubble. Last caption: **"वो 'सीधा जाके लेफ़्ट' वाले अंकल थे!"** |
| end | 50.1–52.7 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells, chimes or ringtones. Use taps, message pops, a whoosh on each insert, a stamp thud on the ❌ in line 2, and a rolling-shutter rattle under the line-2 insert.
- Café bed: a light lane ambience (a scooter passing, a pressure cooker far off). Line 7 drops to near-silence with one heartbeat thump.
- A soft pad from line 2, then a warm 92–96 BPM groove from Botza's entrance (line 3). Duck it under the voice.

## Product truth (keep it accurate)
- Botza answers only from the business's own website, PDFs and documents. When something isn't there, it says it doesn't know instead of guessing. Don't claim it can never be wrong; show it sticking to the documents.
- It does no live tasks: no bookings, no payments, no calls, no order status.
- On the site it has the business's own look (no third-party logo or ads).
- "Rohan's Café", "rohanscafe.in", "Timings.pdf" and all chats are fictional.
- GENERAL reel: the CTA is **"Follow"**, not "Comment BOT".

## Thumbnail idea
- Rohan pointing at the laptop, shocked; the chat bubble "हाँ जी, रविवार खुले हैं!" with a red ❌; the shutter down behind.
- Botza on the counter, calm, holding up a tiny map.
- Text: **"AI झूठ क्यों बोलता है?"**

_Rules used: H1 (question on screen within 2 s, the reason held back), R1/R2/R3 (the shutter-down intensifier at ~5 s, "झूठ?" head fake at ~10 s, "अगला बॉट भी?!" re-hook at ~31 s), E1 + loop-back (the "lie" turns into the uncle joke), X1 (a new visual every line)._
