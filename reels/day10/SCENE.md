# Day 10 · Chatbot vs AI agent · 3D scene plan

**Format:** 9:16 (1080×1920), ~48.0 s dialogue + 2.6 s end card (~51 s total). Hindi voices, Hindi captions. GENERAL reel (AI explainer: agents vs chatbots).
**Story:** In every meeting it's "AI agent, AI agent", and Priya just nods. Yesterday her boss asked her the difference. Botza explains with a railway station: the inquiry counter answers questions (a chatbot); an agent is the friend who stands in the queue and gets your ticket. Then it says honestly which one it is: the counter. Most people only need the counter anyway: fees, process, timings. Next meeting, Priya won't nod; she'll explain.

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. The times below are estimates until the audio is in.
- `audio/PRIYA.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/02-explainer/`: **Priya**, prefix `ExplainerF_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `ExplainerF_`
  - look: high ponytail, Botza-orange tee, white open shirt, jeans
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Priya's face looks faceted. Botza looks fine either way.

## Set
- **Place:** a small office meeting room, glass wall behind, mid-morning. Priya sits at the end of the table.
- **Props:**
  - a meeting table with her laptop, a notebook and a coffee mug
  - a whiteboard behind her with **"AI AGENT"** scribbled several times and circled
  - a wall TV showing a video-call grid of blurred, faceless tiles (fictional colleagues), each with an "AI agent!" speech bubble
  - a marker on the table (she uses it in line 11)
- **Light:** cool office daylight through the glass, a soft warm fill on Priya. The railway inserts (lines 4–6) use a warm station-yellow look with a little haze.
- **Botza:** sits on the meeting table next to her laptop, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). Hide it, or keep it in the dark, until line 3.

## Shots (times are estimates; after the audio is in, `voice.py scenetimes 10` makes them match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–5.7 | Priya | **HOOK.** Wide → slow push-in. The wall TV tiles pop "AI agent!" bubbles one after another; Priya nods along, a beat late each time. | smirk (sheepish, fake-confident) | Big caption in the first second: **"AI एजेंट और चैटबॉट में फ़र्क़?"** The question has to be on screen within 2 s. |
| 2 | 6.0–8.7 | Priya | **Intensifier.** Snap zoom to CU. | surprised → stressed on "फ़र्क़?!" | Laptop chat insert: **"Boss: प्रिया, चैटबॉट vs एजेंट, फ़र्क़?"** with a typing-dots wait. All the TV tiles turn to look at her. A sweat-drop pop. |
| 3 | 9.0–13.6 | Botza | **Botza CU, table level** (Priya blurred behind) | neutral → wink on "मैं कौन सा हूँ" | **Head fake:** a chip "बॉटज़ा = ?" with the answer held back. Antenna tips glow on its entrance; a small "Botza" name chip. |
| 4 | 13.9–18.7 | Botza | **Station insert** (full-screen, warm station-yellow) | – | A stylised railway station: an **"पूछताछ / ENQUIRY"** window, someone asks, the counter answers. Caption: **"🪟 इंक्वायरी काउंटर = चैटबॉट (जवाब)"**. |
| 5 | 19.0–22.4 | Botza | **Split screen** | – | Left half stays: the counter. Right half: a friend stands in the ticket queue and walks out holding a ticket. Caption: **"🎟️ दोस्त = एजेंट (काम)"**. |
| 6 | 22.6–25.4 | Priya | **Re-hook.** CU, she points at Botza. | confused | The split screen shrinks to two chips on either side of Botza: **"काउंटर?"** · **"टिकट?"**. Caption: **"काउंटर वाले हो या टिकट वाले?"** |
| 7 | 25.7–31.3 | Botza | Botza CU; it hops toward the "काउंटर" chip | deadpan → happy on "सही जवाब" | The "टिकट" chip fades. Chips **"बुकिंग ✗"** **"पेमेंट ✗"** get crossed out. Caption: **"बॉटज़ा = आपकी वेबसाइट और डॉक्यूमेंट्स से सही जवाब"**. |
| 8 | 31.6–34.0 | Priya | CU, arms crossed | eyeroll (doubtful) | Caption chip: **"पर लोग तो टिकट वाला दोस्त चाहते हैं?"** The ticket chip flickers back in for a beat. |
| 9 | 34.3–38.2 | Botza | Botza CU → **dashboard insert** | thinking → neutral | Back at the counter, the queue's speech bubbles read **"फ़ीस?"**, **"प्रोसेस?"**, **"टाइमिंग?"**. Then a sample dashboard of a fictional coaching institute: **"सबसे ज़्यादा पूछा गया: फ़ीस · प्रोसेस · टाइमिंग"** (no percentages). |
| 10 | 38.5–41.4 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Follow"**, with a gentle pulse. Small sub-chip: "AI, आसान भाषा में". Groove music from here. |
| 11 | 41.7–47.7 | Priya | Wide: same meeting room as line 1. She stands, picks up the marker and draws "काउंटर vs टिकट" on the whiteboard; the TV tiles turn to her. Then CU. | smirk → relieved | Loop-back to the hook: the "AI AGENT" scribbles get a neat split under them. Last caption: **"सिर नहीं हिलाऊँगी, समझाऊँगी।"** |
| end | 48.0–50.6 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells, chimes or ringtones (and no station announcement chime). Use taps, message pops, a whoosh on each insert, a marker squeak on line 11.
- Office bed: AC hum and soft keyboard clicks. Station inserts: a far-off train rumble and crowd murmur, low.
- Line 2: a quick silence after "फ़र्क़?!" before Botza enters.
- A soft pad from line 2, then a warm 92–96 BPM groove from Botza's entrance (line 3). Duck it under the voice.

## Product truth (keep it accurate)
- Botza is the **inquiry counter**: it answers from the business's own website, PDFs and documents. It is not an agent: no bookings, no payments, no calls, no tickets, no order status. Never show Botza holding or buying a ticket; the ticket belongs only to the "friend = agent" side.
- It handles follow-up questions in one chat and answers in Hindi too. It has the business's own look on the client's site (no third-party logo or ads).
- The dashboard shows message counts and the most-asked questions. Don't show made-up percentages for "most people stop at the counter".
- The boss chat, the colleagues and the coaching institute are fictional.
- GENERAL reel: the CTA is **"Follow"**, not "Comment BOT".

## Thumbnail idea
- Priya mid-nod, sheepish, the whiteboard full of "AI AGENT" behind her.
- Botza on the table next to a small "पूछताछ" window sign.
- Text: **"AI एजेंट vs चैटबॉट: फ़र्क़?"**

_Rules used: H1 (question on screen within 2 s), R1/R2/R3 (the boss question as intensifier at ~6 s, "मैं कौन सा हूँ" head fake at ~10 s, "काउंटर वाले हो या टिकट वाले?" re-hook at ~26 s), E1 + loop-back (the same meeting, now she explains), X1 (a new visual every line)._
