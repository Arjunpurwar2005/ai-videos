# Day 02 · WhatsApp wali galti · 3D scene plan

**Format:** 9:16 (1080×1920), ~50.6 s dialogue + 2.6 s end card (~53 s total). Hindi voices, Hindi captions.
**Story:** Priya, an interior designer, put her WhatsApp number on her studio website. Now "price?" and "how many days?" messages pour in at midnight, every night. Then one night the phone is silent. Something wrong? No: Botza is answering on her website, and she set it up herself that evening. In the morning the dashboard shows who asked what.

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. The times below are from this file.
- `audio/PRIYA.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/01-designer/`: **Priya**, prefix `Designer_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `Designer_`
  - look: auburn bob, round green glasses, freckles, rust top with a beige shirt-jacket
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Priya's face looks faceted. Botza looks fine either way.

## Set
- **Place:** Priya's home studio corner, a design desk next to her bed. Midnight for most of the reel; next morning for lines 9 and 11.
- **Props:**
  - a desk with a laptop showing her studio website, mood boards, fabric and tile swatches, a paint fan deck, a mug
  - her phone face-up on the desk
  - a bed edge and a pillow in frame
  - fairy lights on the wall
- **Light:**
  - Night: dark blue room, a warm desk lamp, and the phone screen glow lighting her face.
  - Line 4 (the silent phone): the phone stays dark, and the room feels oddly calm.
  - Morning (lines 9 and 11): soft sunlight through the curtains.
- **Botza:** sits on the desk next to the laptop, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). It stays dim and hidden until line 5, then its antenna tips glow.

## Shots (times are estimates; after the audio is in, `voice.py scenetimes 2` makes them match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–5.1 | Priya | **HOOK.** Wide → slow push-in. Priya's head drops onto her arms at the desk, eyes closing. | stressed (sleepy) | Big caption in the first second: **"क्लाइंट्स मेसेज कब करते हैं?"** The answer comes only at "जब मेरी आँख लगती है", as the phone lights up. |
| 2 | 5.4–9.2 | Priya | CU | eyeroll | Website insert: her studio site footer with a big green **WhatsApp: +91 98xxx xxxx** button, circled in red. |
| 3 | 9.4–14.4 | Priya | **Intensifier.** UI montage over a CU. | stressed | Phone insert at **12:04 AM**: WhatsApp messages stack ("प्राइस?", "कितने दिन?", "प्राइस??"), and the unread badge counts up to **200 unread**. Phone buzzes on each. |
| 4 | 14.7–18.0 | Priya | **Head fake.** Medium shot: she lifts her head and stares at a dark, silent phone. | confused | No notifications. Silence (cut the music for a beat). Caption: "कुछ गड़बड़?" |
| 5 | 18.2–22.9 | Botza | **Botza CU, desk level** (Priya blurred behind) | neutral → happy on "मैं बॉट-ज़ा" | Website insert: the chat bubble on her site. A visitor asks "कितने दिन?", Botza answers instantly ("आम तौर पर 3–4 हफ़्ते…", fictional). |
| 6 | 23.2–25.9 | Botza | **Flashback insert** (that evening, warm light) | wink | "Create bot" screen: her website link pasted, a hand-cursor clicks **"क्रिएट बॉट"**. Time chip: **7:30 PM**. |
| 7 | 26.2–29.7 | Botza | Botza CU, then a split insert | happy | Website chat at **12:10 AM**: several visitor questions, each answered in seconds. The phone beside it stays dark. |
| 8 | 30.0–34.0 | Priya | **Re-hook.** CU, she sits up. | confused | Caption: **"रात को कौन आया, क्या पूछा?"** |
| 9 | 34.2–38.1 | Botza | Morning light. Botza CU → **dashboard insert**. | neutral | Dashboard card: **"रात के मेसेज · 47"**, **"सबसे ज़्यादा पूछा गया: कितने दिन?"** (fictional numbers). |
| 10 | 38.4–43.5 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Comment BOT"**, with a gentle pulse. Groove music from here. |
| 11 | 43.8–50.3 | Priya | Morning wide, then CU. She wakes up fresh and stretches. | relieved → smirk | Phone: 0 unread. Last caption: **"बस अब नींद नहीं टूटती।"** |
| end | 50.6–53.2 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells or ringtones. Use WhatsApp-style **vibration buzzes** (rapid on line 3), message pops, and a whoosh on each insert.
- Night bed: ceiling fan hum and a distant city at night. Line 4 drops to near-silence: only the fan.
- Morning: birds and a soft street.
- A soft pad from line 4, then a warm 92–96 BPM groove from Botza's entrance (line 5). Duck it under the voice.

## Product truth (keep it accurate)
- Botza answers only from her website's content. It doesn't take bookings or send quotes by itself.
- Setup: paste the website link, then "Create bot" (no tech team).
- The dashboard shows message counts and the most-asked questions.
- All names, numbers and answers are fictional.

## Thumbnail idea
- Priya half-asleep at the desk, the phone glowing with **"200 unread"**.
- Botza on the desk, calm.
- Text: **"वेबसाइट पर WhatsApp नंबर = ग़लती?"**

_Rules used: H1 (question on screen in the first second, answer held back), R1/R2/R3 (200 unread intensifier at ~10 s, the silent phone as head fake at ~14 s, "who came at night?" re-hook at ~33 s), E1 + loop-back ("जब आँख लगती है" returns, with sleep intact), X1 (a new visual every line)._
