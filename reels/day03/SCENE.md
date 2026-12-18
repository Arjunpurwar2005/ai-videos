# Day 03 · RAG = open-book exam · 3D scene plan

**Format:** 9:16 (1080×1920), ~52.7 s dialogue + 2.6 s end card (~55 s total). Hindi voices, Hindi captions.
**Story:** GENERAL reel (AI explainer). Neha has heard that the easiest way to keep a chatbot honest is called "RAG", but she can't say what it is. Without it, a bot guesses and tells a customer the wrong fee. Botza doesn't define it; first it asks about her school exams. Closed-book exam = guessing from memory; open-book = find the right page, then write from it. That is RAG. Whose book? Yours: your website and documents.

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. Once it's in, the times below are matched to this file.
- `audio/NEHA.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/02-explainer/`: **Neha**, prefix `ExplainerF_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `ExplainerF_`
  - look: high ponytail, Botza-orange tee, white open shirt, jeans
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Neha's face looks faceted. Botza looks fine either way.

## Set
- **Place:** a bright explainer corner: Neha at a desk facing camera, a whiteboard behind her. Daytime.
- **Props:**
  - a desk with a laptop, a stack of school notebooks and one thick textbook, a highlighter, a mug
  - a whiteboard behind her with "RAG = ?" scribbled in marker
  - a small shelf of books at the edge of frame
- **Light:** clean, soft daylight (white key, warm fill). For the exam flashback (lines 4–6), swap the whiteboard backdrop to a school exam hall look (green chalkboard reading "परीक्षा · किताबें बंद", a wall clock), slightly desaturated. Back to the bright set from line 7, when the book opens.
- **Botza:** sits on the desk to the right of the book stack, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). Hide it, or keep it in the dark, until line 4.

## Shots (times are estimates; after the audio is in, `voice.py scenetimes 3` makes them match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–6.1 | Neha | **HOOK.** Wide → fast push-in. Neha leans in to camera and taps the whiteboard. | smirk | Big caption in the first second: **"चैटबॉट को ईमानदार कैसे रखें?"** Then a chip pops on "आर-ए-जी": **"RAG = ?"** The meaning is held back. |
| 2 | 6.3–10.7 | Neha | **Intensifier.** CU, then a chat insert. | surprised | Chat insert: a customer asks "फ़ीस कितनी है?", a generic bot answers "₹5,000" with a red **"गेस!"** stamp, next to the real fee in the document "₹3,500" (fictional numbers). |
| 3 | 11.0–14.5 | Neha | CU, she throws up her hands | confused | Two question chips pop around her head: **"ऐप?"** **"कोर्स?"**, each with a "?" wobble. Soft pad starts. |
| 4 | 14.7–19.1 | Botza | **Head fake. Botza CU, desk level** (Neha blurred behind). The backdrop flips to the exam hall. | neutral → wink on "याद है?" | Botza's antenna tips glow on its entrance; a small "Botza" name chip. Chalkboard: **"बिना किताब वाला एग्ज़ाम"**. Expected: a definition. Got: a question. |
| 5 | 19.4–23.2 | Neha | MS in the exam-hall look, laughing | smirk → eyeroll on "कुछ भी लिख आओ" | Answer-sheet insert: a pen scribbles fast, a crossed-out line, then random text. Caption: **"रट्टा मारो… भूले तो कुछ भी लिख आओ"** |
| 6 | 23.4–26.7 | Botza | Botza CU, then a split insert | deadpan | Left: a closed book with a chat bubble making things up. Label: **"बंद किताब = गेस"**. A "गप्प" tag stamps on the bubble. |
| 7 | 27.0–32.3 | Botza | **Payoff insert.** Back to the bright set; the book on the desk flips open. | happy | Right half of the split fills in: **"ओपन-बुक = सही पेज → जवाब"**. A highlighter sweeps one line on the page, an arrow carries it into a chat answer. Caption: **"RAG = Retrieval-Augmented Generation"**, with R·A·G lighting up as "सही पेज ढूँढो" → "उसी से लिखो". |
| 8 | 32.6–35.1 | Neha | **Re-hook.** CU, she squints at the open book. | confused | Caption: **"पर किताब किसकी?"** The book cover turns blank, with a "?" on it. |
| 9 | 35.4–42.4 | Botza | Botza CU → insert | thinking → neutral on "आपकी" | The book cover reads **"आपकी वेबसाइट + डॉक्यूमेंट्स"**: a website link card and two PDF cards fly into it. Then a chat: a question that isn't in the docs gets **"ये जानकारी डॉक्यूमेंट्स में नहीं है"**. Chip: **"सिर्फ़ आपके डॉक्यूमेंट्स से"**. |
| 10 | 42.7–46.0 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Follow"**, with a gentle pulse. Small line under it: "ए-आई, आसान भाषा में". |
| 11 | 46.3–52.4 | Neha | Wide, then CU. She holds the open book up to camera. | relieved → smirk | The whiteboard now reads "RAG = ओपन-बुक". Last caption: **"किताब खुली रखो -- आर-ए-जी।"** |
| end | 52.7–55.3 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells, chimes or ringtones. Use taps, chip pops, a whoosh on each insert, a marker squeak on line 1, a pen scribble on line 5, a red-stamp thud on "गेस!" (line 2) and "गप्प" (line 6), and a page-flip rustle on line 7.
- Room bed: light room tone. Exam-hall beat (lines 4–6): a quiet hall and a slow wall-clock tick.
- A soft pad from line 3, then a warm 92–96 BPM groove from Botza's entrance (line 4). Duck it under the voice.

## Product truth (keep it accurate)
- RAG is shown simply: find the right page in your own content, then answer from it. No jargon beyond the full form on line 7.
- Botza answers only from the business's own website, PDFs and documents. If it isn't written there, Botza says so; it doesn't make it up.
- Show no live tasks (no bookings, payments or calls).
- This is a GENERAL reel: the CTA is "फ़ॉलो करो", so the chip says **"Follow"**, not "Comment BOT".
- All fees, names and chat text are fictional.

## Thumbnail idea
- Neha holding the open book, eyebrows up.
- Botza on the desk, wink.
- Text: **"RAG = ओपन-बुक एग्ज़ाम?"**

_Rules used: H1 + T1 (named method "RAG = ?" on screen within 1 s, meaning held back), R1/R2/R3 (wrong-fee intensifier at ~5 s, the exam-question head fake at ~14 s, "पर किताब किसकी?" re-hook at ~34 s), E1 + loop-back (the hook line returns with its meaning), X1 (a new visual every line)._
