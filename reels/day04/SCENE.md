# Day 04 · Chatbot band kar diya tha · 3D scene plan

**Format:** 9:16 (1080×1920), ~50.6 s dialogue + 2.6 s end card (~53 s total). Hindi voices, Hindi captions.
**Story:** Kabir runs a small digital agency. A freelancer spent three months building him a chatbot that answered "what's in the package?" with the weather, so Kabir pulled the plug himself. Now his team wants a chatbot again. Botza says it needs just a link: website link, PDF, "क्रिएट बॉट". Kabir tests it with a trap question ("do you market on the moon?"), and Botza honestly says it's not in his info. This time he doesn't pull the plug.

## What's in this folder
- `script.md`: the dialogue in play order, plus the story notes
- `audio/full.mp3`: all lines in play order. Once it's in, the times below are matched to this file.
- `audio/KABIR.mp3`, `audio/BOTZA.mp3`: one file per speaker, lines about 0.8 s apart (for /3d `silencedetect` sync)
- `models/02-founder/`: **Kabir**, prefix `Founder_`
  - 15 files: 7 mouth shapes, 7 expressions, A-pose
  - same rig and node names as Riya, so swap `Riya_` → `Founder_`
  - look: quiff, trimmed beard, black hoodie, jeans
- `models/botza/`: **Botza**, `Botza_{neutral,deadpan,happy,surprised,thinking,wink}.glb`, the names the template expects
- Each model folder has a `preview.png` showing the look.

**Model note:** the models have smooth normals. In the template's `shade()`, remove `flatShading = true`, or Kabir's face looks faceted. Botza looks fine either way.

## Set
- **Place:** Kabir's desk in a small digital agency office. Evening, the team has mostly left.
- **Props:**
  - a desk with a laptop and a second monitor, a coffee mug, a phone face-up
  - a power strip on the desk edge with one fat plug (the "plug" he pulls on line 1 and reaches for on line 11)
  - behind him: a glass wall with sticky notes and a whiteboard ("SEO · Ads · Social · Client calls")
  - a beanbag and a "Kabir Digital" neon sign on the back wall (fictional agency name)
- **Light:** cool monitor glow on his face, a warm practical lamp, city dusk through the glass. On line 1, when the plug comes out, the second monitor snaps dark and the room drops a stop. It warms up again from Botza's entrance.
- **Botza:** sits on the desk to the right of the laptop, the template's desk spot (`BG.position .36, .752, -.08`, scale 1.75). Hide it, or keep it in the dark, until line 4.

## Shots (times are estimates; after the audio is in, `voice.py scenetimes 4` makes them match `audio/full.mp3`)
| # | Time | Who | Shot | Expression | On screen / action |
|---|---|---|---|---|---|
| 1 | 0.1–8.2 | Kabir | **HOOK.** Wide → slow push-in. Kabir yanks the plug out of the power strip; the second monitor (old bot window) goes black. | eyeroll → stressed on "प्लग खींचा" | Big caption in the first second: **"अपना ही चैटबॉट क्यों बंद किया?"** Then a counter chip builds word by word: **"3 महीने · 1 फ़्रीलांसर · 1 चैटबॉट"**, and a red **OFF** stamp lands on "प्लग खींचा". |
| 2 | 8.5–11.5 | Kabir | **Intensifier.** CU, then a chat insert. | eyeroll | Old-bot chat: client asks **"पैकेज में क्या है?"**, the bot replies **"आज मौसम: धूप, 32°C"** with a sun icon. A red cross wipes over it. |
| 3 | 11.8–16.7 | Kabir | CU, then a laptop insert | confused → pleading on "फिर वही तमाशा?" | Team chat insert on the laptop: **"Team: सर, चैटबॉट लगाते हैं"**, with a thumbs-up pile-on. A calendar chip flips through 3 months. Caption: **"फिर वही तमाशा?"** Soft pad starts. |
| 4 | 16.9–21.1 | Botza | **Botza CU, desk level** (Kabir blurred behind) | neutral → happy on "मैं बॉटज़ा" | Botza's antenna tips glow on its entrance; a small "Botza" name chip. The "3 महीने" chip gets crossed out and becomes **"1 लिंक"**. |
| 5 | 21.4–25.3 | Botza | **STEP insert** (full-screen UI) | – | "Create bot" screen: the agency's website link is pasted, an **Agency_Packages.pdf** card uploads, and a hand-cursor taps **"क्रिएट बॉट"**. A "Bot ready" tick. Caption: **"लिंक + पीडीएफ़ → क्रिएट बॉट"** |
| 6 | 25.6–27.9 | Kabir | **Re-hook.** CU, arms crossed, leaning back. | confused | A 0.5 s glitch flash of the old weather answer. Caption: **"बस? पिछला भी यही बोलता था…"** |
| 7 | 28.2–29.0 | Botza | Botza CU, quick push-in | wink | A **"Test bot"** chat window slides open on the laptop. |
| 8 | 29.3–33.3 | Kabir | MS, he types fast, leaning in | smirk | Chat insert, typing animation: **"क्या आप चाँद पर भी मार्केटिंग करते हो?"** with a small moon icon. A trap set. |
| 9 | 33.6–38.2 | Botza | **Head fake.** Botza CU → chat insert → Kabir reaction cut | thinking → neutral; Kabir: surprised | Reply: **"ये आपकी जानकारी में नहीं है।"** Chip: **"सिर्फ़ आपके डॉक्यूमेंट्स से · गेस नहीं"**. Then the line-2 question again, "पैकेज में क्या है?", now answered from the PDF ("Starter: SEO + 12 सोशल पोस्ट/महीना", fictional). |
| 10 | 38.5–43.5 | Botza | Botza CU, **CTA** | happy | CTA chip: **"Comment BOT"**, with a gentle pulse. |
| 11 | 43.8–50.3 | Kabir | Wide, then CU on his hand. His hand hovers over the plug… and pats the power strip instead. | relieved → smirk | The second monitor glows on with the new bot chat. Last caption: **"इस बार प्लग खींचने का मन ही नहीं हुआ।"** |
| end | 50.6–53.2 | – | End card | – | Botza logo + **botza.panscience.ai** |

## Sound
- No bells, chimes or ringtones. Use a hard plug-out "thunk" and a monitor power-down whoosh on line 1, keyboard taps (line 8), message pops, a red-stamp thud on "OFF", and a whoosh on each insert.
- Office bed: AC hum, faint city traffic through the glass.
- A soft pad from line 3, then a warm 92–96 BPM groove from Botza's entrance (line 4). Duck it under the voice. Cut the music for a half-beat before Botza's reply on line 9.

## Product truth (keep it accurate)
- Setup: paste the website link, upload a PDF, then "क्रिएट बॉट" (no tech team, no months of building).
- Botza answers only from the agency's own website and documents. If something isn't there, it says so; it never guesses.
- Show no live tasks: no bookings, no quotes sent by itself, no calls.
- The agency name, packages and chat text are fictional.

## Thumbnail idea
- Kabir holding the pulled plug, annoyed.
- The old bot's bubble: "आज मौसम: धूप, 32°C" with a red cross.
- Botza on the desk, calm.
- Text: **"चैटबॉट का प्लग ख़ुद क्यों खींचा?"**

_Rules used: H1 (question on screen within 1 s, the reason held back), R1/R2/R3 (weather-answer and "team wants it again" intensifier at ~6–11 s, "पिछला भी यही बोलता था" re-hook at ~25 s, the moon trap as head fake at ~34 s), E1 + loop-back (the three-part line returns, the plug stays in), X1 (a new visual every line)._
