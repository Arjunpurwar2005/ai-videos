# Day 08 · Mummy ka teesra call · 3D scene plan

**Format:** 9:16 (1080×1920), ~47.7 s dialogue + 2.6 s end card (~50 s total). Hindi voices, Hindi captions.
**Story:** Priya's brother is getting married. Mummy has already called the banquet hall twice. She picks up the phone for a third call, dials… and cuts it: "How do I ask a third time? What will the hall people think?" And the questions keep coming. Priya tells her the hall's website has Botza: ask as many times as you like, in Hindi, and it remembers the last question. In the end Mummy picks up the phone again, this time to tell Mausi: "Hall final!"

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. The times below are estimates until the audio is in.
- `audio/PRIYA.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/03-student/`: **Priya** (the daughter, she narrates), prefix `Student_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `Student_`
  - look: long open hair, pink headband, lilac sweatshirt, backpack
- `models/05-planner/`: **Mummy** (does not speak), prefix `Planner_`
  - same 15 files and rig; load her as a second character with the same code and the prefix `Planner_`
  - she has no lines, so no lip-sync: keep `Planner_mouth_rest` and swap only her expressions
  - look: red silk saree with gold border, bun with gajra, bindi, jhumkas, bangles
  - she appears in lines 1, 2, 4, 8 and 10 (see the table): on the sofa behind Priya, or in short reaction cuts
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Priya's and Mummy's faces look faceted. Botza looks fine either way.

## Set
- **Place:** the family living room in the middle of wedding prep, early evening.
- **Props:**
  - a sofa (Mummy's spot) with a stack of wedding cards and a box of mithai
  - marigold garlands on the door, fairy lights along the wall
  - Priya's study table next to the sofa: laptop, her phone, her backpack dropped on the chair
  - Mummy's phone in her hand
  - a wall calendar with the wedding date circled
- **Light:** warm evening lamp light, marigold-orange and gold, with soft fairy-light bokeh behind. Line 4 dims a little (Mummy's quiet moment); lines 8–10 brighten back to full warm.
- **Botza:** sits on Priya's study table next to the laptop, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). Hide it, or keep it in the dark, until line 5.

## Shots (times are estimates; after the audio is in, `voice.py scenetimes 08` makes them match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–4.3 | Priya | **HOOK.** Mummy on the sofa in the background, Priya in front turning to look at her. Slow push-in on Mummy's thumb hitting the red button. | Priya: smirk · Mummy: pleading | Big caption in the first second: **"मम्मी ने कॉल क्यों काटा?"** The question has to be on screen within 2 s. Phone insert: **"Shubh Banquet ☎ · Call cancelled"** (fictional hall). |
| 2 | 4.6–8.6 | Priya | **Mummy reaction cut** (CU on Mummy, Priya's voice over), then back to Priya | Mummy: stressed · Priya: eyeroll (fond) | Caption chip: **"तीसरी बार?"** A call log insert: "Shubh Banquet · 2 calls today". |
| 3 | 8.8–14.5 | Priya | **Intensifier.** UI montage over a CU of Priya. | confused | Question cards stack fast around Mummy's phone: "कितने मेहमान आ सकते हैं?", "डेकोरेशन पैकेज में है?", "खाना?", "पार्किंग?". A chip ticks **"Call #3?"** in red. |
| 4 | 14.8–18.9 | Priya | Medium: Mummy in the background, quietly folding wedding cards, the phone face-down. | Priya: pleading · Mummy: stressed | The room dims a little. Caption: **"भाई की शादी… मम्मी चुप"**. The music cuts for a beat. |
| 5 | 19.2–23.4 | Botza | **Botza CU, table level** (Priya blurred behind) | neutral → happy on "जितनी बार चाहें" | **Head fake:** not another call. Website insert: the Shubh Banquet site with a chat bubble in the hall's own colours (no third-party logo). Antenna tips glow on its entrance; a small "Botza" name chip. |
| 6 | 23.6–27.2 | Botza | **Insert**, then Botza CU | wink on "हिंदी में भी" | A **Shubh_Banquet_Packages.pdf** card slides into the chat bubble (whoosh). A language chip flips **EN → हिंदी**. |
| 7 | 27.5–31.7 | Priya | **Re-hook.** CU, she leans in. | confused | Caption: **"पिछला सवाल याद रहेगा?"** |
| 8 | 31.9–36.6 | Botza | **Chat insert in Hindi** (Mummy typing on Priya's phone, short cut of Mummy: relieved) | happy | One chat, three questions, each answered from the PDF (fictional): "कितने मेहमान?" → "500 तक" · "और खाने में?" → "दो पैकेज: वेज बुफ़े, 2 मिठाई" · "और पार्किंग?" → "80 गाड़ियाँ". A thin line links each follow-up to the one before. |
| 9 | 36.9–41.6 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Comment BOT"**, with a gentle pulse. Groove music from here. |
| 10 | 41.9–47.4 | Priya | Wide: Mummy picks up the phone again, now beaming; Priya laughs. Then CU on Priya. | Mummy: relieved → smirk · Priya: smirk | Loop-back to the hook: the same thumb, this time on the green button. Phone insert: **"मौसी ❤️ calling"**. Last caption: **"हॉल फ़ाइनल! 🎉"** |
| end | 47.7–50.3 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells, chimes or ringtones. Use phone **vibration buzz**, the soft tap of the red "cut" button, message pops, and a whoosh on each insert.
- Home bed: a ceiling fan, wedding-house chatter far off, a pressure cooker whistle in the distance (low).
- Line 4 drops to near-silence: only the fan.
- A soft pad from line 4, then a warm 92–96 BPM groove from Botza's entrance (line 5). Duck it under the voice. A light dholak-flavoured fill is fine on line 10.

## Product truth (keep it accurate)
- Botza answers only from the hall's own website and its package PDF. It does not book the hall, take an advance, confirm dates or make calls. Mummy decides and calls Mausi herself.
- It handles follow-up questions in one chat and answers in Hindi.
- On the hall's site it has the hall's own look (no third-party logo or ads). The hall set it up with "link/PDF → क्रिएट बॉट", no tech team.
- "Shubh Banquet", the PDF and all numbers are fictional.

## Thumbnail idea
- Mummy in her red saree, thumb on the red "cut" button, a shy face.
- Botza on the table, gentle smile.
- Text: **"मम्मी ने कॉल क्यों काटा?"**

_Rules used: H1 (question on screen within 2 s, the reason held back), R1/R2/R3 (the third-call question pile-up at ~8 s, the "not another call" head fake at ~18 s, "पिछला सवाल याद रहेगा?" re-hook at ~30 s), E1 + loop-back (the phone is picked up again, now to say "हॉल फ़ाइनल"), X1 (a new visual every line)._
