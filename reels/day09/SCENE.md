# Day 09 · Sawaal pe sawaal · 3D scene plan

**Format:** 9:16 (1080×1920), ~49.5 s dialogue + 2.6 s end card (~52 s total). Hindi voices, Hindi captions.
**Story:** Neha's "quick question" always lasts twenty minutes: size, fabric, delivery, EMI policy. Last time the salesman said "Madam, after lunch?" and never came back. Now she's at the furniture store's website bot and bets it will give up within ten questions. Botza says "start counting", and answers every follow-up in one chat. Twist: her questions still take twenty minutes, but nobody runs off to lunch now.

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. The times below are estimates until the audio is in.
- `audio/NEHA.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/03-student/`: **Neha** (the customer), prefix `Student_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `Student_`
  - look: long open hair, pink headband, lilac sweatshirt, backpack
- `models/09-support/`: **store staff** (does not speak), prefix `Support_`
  - same 15 files and rig; load her as a second character with the same code and the prefix `Support_`
  - she has no lines, so no lip-sync: keep `Support_mouth_rest` and swap only her expressions
  - look: ponytail, headset with mic, navy polo, beige cardigan, ID lanyard
  - she appears at the store counter in the background in line 1 and in a short reaction cut in line 11. She is **not** the salesman of line 3 (the script says "सेल्समैन"), so line 3 shows an empty counter instead.
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Neha's and the staff's faces look faceted. Botza looks fine either way.

## Set
- **Place:** the showroom of a furniture store ("Aaram Furniture", fictional), midday. Neha sits on a display sofa with her phone; the staff counter is in the background.
- **Props:**
  - a grey display sofa with a price tag and a fabric swatch book open on the armrest
  - a side table next to the sofa (Botza's spot) with a small plant
  - the staff counter in the back with a computer, a "SALE" standee and a wall clock
  - a "LUNCH BREAK" board for line 3
  - Neha's phone, showing the store's website
- **Light:** bright, clean showroom light (cool white overhead, warm accent lamps on the sofas). Line 3 goes a touch flat and grey (the "abandoned" counter). Warm again from line 5.
- **Botza:** sits on the side table next to the sofa, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). Hide it, or keep it in the dark, until line 5.

## Shots (times are estimates; after the audio is in, `voice.py scenetimes 09` makes them match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–5.2 | Neha | **HOOK.** Wide → push-in. Neha walks in and drops onto the display sofa; behind her, the store staff sees her and freezes. | Neha: smirk · staff: surprised | Big caption in the first second: **"'क्विक क्वेश्चन' = बीस मिनट?"** The question has to be on screen within 2 s. A timer chip starts at **00:00**. |
| 2 | 5.4–10.6 | Neha | **Intensifier.** Rapid-fire CU, one punch-in per question. | confused (fast) | Four question bubbles fire out one after another: "साइज़?", "फ़ैब्रिक?", "डिलीवरी कितने दिन?", "EMI पॉलिसी?". The timer jumps **00:00 → 19:58**. |
| 3 | 10.9–16.3 | Neha | Insert: the **empty staff counter**, then CU of Neha | eyeroll | A "LUNCH BREAK" board on the counter, an office chair still spinning. Caption chip: **"मैडम, लंच के बाद?"** then "…और फिर कभी नहीं". |
| 4 | 16.6–20.2 | Neha | CU, phone up, the store website open | smirk (challenging) | Phone insert: the Aaram Furniture site with a chat bubble in the store's own colours (no third-party logo). A bet chip: **"बॉट हारेगा? 10 सवाल"**. |
| 5 | 20.5–23.7 | Botza | **Botza CU, side-table level** (Neha blurred behind) | surprised on "दस?" → wink on "गिनती शुरू करो" | **Head fake:** it doesn't back off; it dares her. A counter appears on screen: **"सवाल 0/10"**. Antenna tips glow on its entrance; a small "Botza" name chip. |
| 6 | 24.0–26.7 | Neha | CU, she types with one finger, eyes narrowed | smirk | Chat: **"ये फ़ैब्रिक धुल सकता है?"** Counter ticks to **"सवाल 1"**. |
| 7 | 27.0–30.7 | Botza | Botza CU → chat insert | neutral → happy on "और?" | Reply: **"हाँ, कवर निकालकर · केयर गाइड"** (from the store's care guide, fictional). Then a quick montage: counter ticks **2… 5… 9** with answered bubbles flying past. |
| 8 | 30.9–33.6 | Neha | **Re-hook.** CU, she leans in with a sly look. | smirk → confused | Chat: **"और अगर सोफ़ा दरवाज़े से अंदर न गया तो?"** Insert: a sofa stuck in a doorframe. Counter: **"सवाल 10"**. |
| 9 | 33.9–37.7 | Botza | Botza CU → chat insert | happy | Reply from the store's return-policy page (fictional): "डिलीवरी के समय फ़िट न हो तो, 7 दिन में रिटर्न". Counter: **"सवाल 11 ✓"**, closing the bet. Caption: **"एक चैट · जितने चाहे फ़ॉलो-अप"**. |
| 10 | 38.0–42.8 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Comment BOT"**, with a gentle pulse. Groove music from here. |
| 11 | 43.0–49.3 | Neha | Wide, then a short **staff reaction cut**: the staff at the counter, relaxed, sipping chai, gives a small thumbs-up. Back to Neha. | Neha: smirk → relieved · staff: relieved | Loop-back to the hook: the timer chip again reads **20:00**. Last caption: **"बस अब कोई लंच पर नहीं भागता।"** |
| end | 49.5–52.1 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells, chimes or ringtones. Use phone taps, message pops (a quick run of pops on line 2 and the line-7 montage), a soft tick on each counter step, and a whoosh on each insert.
- Showroom bed: soft store ambience, a far-off shop announcement murmur (no chime), the creak of a sofa as she sits.
- Line 3: the spinning chair squeak, then near-silence.
- A soft pad from line 4, then a warm 92–96 BPM groove from Botza's entrance (line 5). Duck it under the voice.

## Product truth (keep it accurate)
- Botza answers only from the store's own website and documents (care guide, return policy). It does not place orders, check delivery or order status, approve EMI or process a return.
- It handles follow-up questions in one chat. It has the store's own look on the store's site (no third-party logo or ads).
- The store set it up with "link/PDF → क्रिएट बॉट", no tech team.
- "Aaram Furniture", the policies and all answers are fictional.

## Thumbnail idea
- Neha on the sofa, phone up, a mischievous grin; a big counter **"सवाल 11"**.
- Botza on the side table, unbothered.
- Text: **"क्विक क्वेश्चन = 20 मिनट?"**

_Rules used: H1 (question on screen within 2 s), R1/R2/R3 (the four-question burst and the lunch escape at ~5–10 s, the "10 questions" bet as head fake at ~18 s, the sofa-in-the-door re-hook at ~30 s), E1 + loop-back (still twenty minutes, nobody runs; the counter passes ten and closes the bet), X1 (a new visual every line)._
