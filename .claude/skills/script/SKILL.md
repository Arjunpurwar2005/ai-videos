---
name: script
description: Write two-voice Botza reel scripts in Hindi (Devanagari) ready to paste into ElevenLabs, built from the story bank and the viral-reel rulebook, saved as scripts/dayNN.md. Mixes Botza story reels with general AI reels. Use when the user types /script.
argument-hint: "[nothing = next day | 5 = next 5 days | an idea | news | ideas]"
---

# /script: two-voice Botza reel scripts

Project root: `c:\Users\arjun\Desktop\broad`. Talk to the user in short Hinglish.

## Inputs
| You type | What happens |
|---|---|
| `/script` | Write the next day: the first idea in `scripts/STORY-BANK.md` with status `todo`. |
| `/script 5` | Write the next 5 days. |
| `/script <idea>` | Write a script on that idea as the next day, and add it to the bank as `done`. |
| `/script news` | A GENERAL reel on a fresh AI news item. Use WebSearch for news from the last 7 days and pick one that is true, big and easy to explain. Name the source in Notes. Never invent news. |
| `/script ideas` | Add 20 new ideas to the bank: new segments, new pain points, no repeats. No scripts. |

## Before writing (every time)
1. Read `reel-rules/RULEBOOK.md`: the Top 5, the hook rules and the templates. They are mandatory. Also read `scripts/hook-seeds.md`: 50 real pain-point questions from Botza's own cards, a good source for first lines (adapt them into Hindi; don't use one twice in 10 days).
2. Read `scripts/STORY-BANK.md` and the last 8 `scripts/dayNN.md` files, so the new script doesn't repeat:
   - a business field used in the last 5 days
   - an opening line pattern
   - an emotion used in the last 3 days
   - the Voice 1 character used in the last 2 days
3. **Mix rule:** after 2–3 STORY reels comes 1 GENERAL reel. Never two GENERAL reels in a row, and never 4 STORY reels in a row. The bank already follows this order. Keep it when adding ideas.

## Botza: what you may say (nothing else)
Botza (बॉटज़ा, said "Bot-zaa", always **male**) is an AI chatbot by PanScience. It has two sides:
- **Public chatbot** on the business website. Visitors ask in their own words, follow-ups included, and get instant answers 24/7 from the business's own information: services, fees, courses, process, timings, policies, documents. For questions the team chooses, Botza can reply with a short **video answer** the team added.
- **Internal (private) chatbot** for the team or members, through a **shared private link**, with no portal needed. Staff ask about HR policies, leave, holidays, forms, SOPs and circulars and get answers from internal documents.

Also true:
- **Setup:** put in the website link, or upload PDFs/docs, and press "क्रिएट बॉट". There's no developer and no tech team: easy to configure and ready to use.
- **Updates:** fees or policies change? The team updates the info inside Botza itself, and answers change right away.
- **Only from your information:** it doesn't make up answers that aren't in what you gave it.
- **Dashboard:** shows how many messages came in and what people are asking most.
- **Your own look:** it matches the website's own UI, so it feels like the company's own bot, with no third-party branding or ads, unlike many chatbots.
- **Languages:** answers in English, Hindi and Hinglish.

**Never:**
- live info: stock, seats or rooms available today, order status, delivery tracking, today's appointment slots
- invented stats, client names, testimonials or prices; Botza's own pricing (say "pricing on request" if needed)
- features not listed above, such as WhatsApp integration, payments, bookings, calls or CRM
- Botza "training" ("Train my bot" is wrong; it's "क्रिएट बॉट")

Every business and person is fictional. Questions shown must be **static, document-based facts**.

## Two reel types (both: Voice 1 = a person, Voice 2 = BOTZA)
- **STORY:** a person in a real-feeling situation with a repetitive-question pain. Botza arrives as the fix. Cast: **Priya, Neha** (female verb forms), **Rohan, Kabir** (male verb forms). Others (Mummy, a customer, the boss) appear only inside quotes or as on-screen text, never as a third voice.
- **GENERAL:** an AI topic people are curious about (RAG, why chatbots make things up, AI agents, a myth vs a fact, a news item). The person asks or is confused, and Botza explains in simple desi examples.
  - Botza ties it back to itself in **one natural line** (e.g. "मैं भी ऐसे ही काम करता हूँ, सिर्फ़ आपकी वेबसाइट और डॉक्यूमेंट्स से जवाब देता हूँ").
  - The CTA is softer: "फ़ॉलो करो, ऐसी और बातें आसान भाषा में।" or the standard CTA.

## Story engine (how to find stories that don't feel the same)
**Idea = segment + pain moment + emotion + twist.**

- **Segments with heavy repeat questions:**
  - colleges, coaching, schools
  - startups, agencies, SaaS
  - clinics, hospitals, diagnostic labs
  - housing societies (RWA secretary), real-estate builders, PG/hostels, co-working spaces
  - hotels, homestays, travel agents, banquet/wedding venues, event planners
  - gyms, salons, driving schools, dance/music academies, pet clinics
  - CA/law firms, insurance agents, interior designers, car service centres, furniture stores, restaurants (menu, timings)
  - NGOs, franchise owners
  - internal teams: HR, IT helpdesk, sales, new joiners, factory floor SOPs, hospital nurses' SOPs, school staff circulars
- **Pain moments:**
  - the same question for the 50th time
  - a WhatsApp number on the site, flooded with "price?" and "timing?"
  - "I built a chatbot once, it didn't work, I shut it down"
  - a developer quote too high, or waiting months on the IT team
  - an old bot that gave wrong answers or had another company's logo on it
  - a midnight enquiry nobody answered, so the visitor went to a competitor
  - the one person who knows everything is on leave
  - parents calling 5 times
  - a new joiner's endless questions
  - a policy changed and everyone gave different answers
  - a secretary's phone never stops
  - not knowing what visitors actually ask (dashboard reveal)
- **Emotions:** comedy, frustration → relief, family warmth, suspense, embarrassment, pride. Rotate them.
- **Twists (Head Fake):** set up one expectation and deliver another. Examples:
  - the phone rings again and it's not a customer, it's Mummy
  - the "boss" asking the silly question is the founder
  - the bot everyone praises turns out to be Botza, not a new hire

## Script structure (40–45 s, 105–125 spoken words in total)
Use the rulebook's Triple Loop inside the Dopamine Loop:

1. **Hook (line 1, 0–3 s):** Stakes plus an open curiosity loop the viewer relates to in 2 seconds. Use a rulebook hook template when one fits, and put its ID in Notes. Don't open with the problem explained; open in the middle of the moment.
2. **Intensifier (by ~10–15 s):** raise the stakes or add a second problem.
3. **Big Question / Head Fake:** an uncertain outcome, then a flipped expectation.
4. **Botza enters:** Botza says its name in its first line, in any phrasing. Don't always use "मैं हूँ बॉटज़ा".
5. **Re-hook (~20–25 s):** a short question from Voice 1 that Botza answers, such as a doubt ("पर टेक टीम?") or a wow.
6. **Payoff:** show one or two Botza facts in action, varied per script: setup, internal link, video answer, dashboard, your-own-look, follow-ups, or no made-up answers. Don't pack every feature in.
7. **CTA (Botza):** "कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।"
8. **Loop-back (last line, Voice 1):** echoes line 1, changed by the ending, so the reel loops.

Voice 1 gets 5–7 lines and Botza 4–6. Each line is one breath, about 6–14 words.

## Hindi and ElevenLabs rules
- All spoken lines are in **Devanagari**. English words are spelled as spoken: वेबसाइट, लिंक, पीडीएफ़, क्रिएट बॉट, डैशबोर्ड, चैटबॉट.
- Short forms go letter by letter: डी-एम, एच-आर, ए-आई, आर-ए-जी, आई-टी. Numbers are written as words.
- Botza is always बॉटज़ा and always male: संभालूँगा, दूँगा, देता हूँ.
- **Emotion through punctuation:**
  - `…` or `--` for a pause or suspense, and a comma for a short pause
  - `!` / `?!` for shock, `?` for curiosity
  - "quotes" for quoted questions and sarcasm; customer questions always go in quotes
  - fillers: हम्म…, अरे…, उफ़्फ़…, हाहा; stutter for nerves: म-मेरे
  - Devanagari has no CAPS, so use `!` or `--` for emphasis

## Variety guardrails (learned from the review of days 01–50)
Check the last 10 days and avoid:
- **Overused re-hooks:**
  - "बदल गया तो?" (what if it changes)
  - "टेक टीम / डेवलपर / कोडिंग?"
  - "डॉक्यूमेंट में ना हो तो?"
  - "पर ये तो दिखाने की चीज़ है" (video)
  - "दूसरी कंपनी का बॉट दिखेगा?" (own look: use it in at most 1 reel in 10)

  Find the doubt that is specific to this character.
- **Overused Botza entries:** the "X नहीं, …" correction, the "ये सवाल/ड्यूटी अब बॉटज़ा की" handover, and the third-person "बॉटज़ा समझाता है". Instead try:
  - a sound or action ("ऑर्डर, ऑर्डर!")
  - a question back
  - a dare
  - Botza showing an answer before naming himself
- **The full setup line** "लिंक डालो / पीडीएफ़ अपलोड करो / क्रिएट बॉट दबाओ": spell it out only when setup IS the story. Otherwise compress it into one story beat.
- **Used-up twists:**
  - "the phone rings again, and it's family" (don't use it again)
  - "a shy parent won't call a third time"
  - "someone already asked the bot"
- **Opening shapes:** rotate them. Don't use an irony aphorism, a repeat count, or a late-night timestamp more than once in 3 days.
  - Other shapes: a raw mid-moment quote, a visual action, a bold claim, or T1.
  - Not every "24/7" reel needs a night scene; daytime chaos works too.
- **GENERAL reels:**
  - Hold Botza's answer to line 4–5.
  - Don't write a "मतलब ए-आई… X जैसा!" recap line.
  - Avoid the shopkeeper/bhaiya and chai analogies (use exam, doctor, munim, machines, sport…).
  - Open with T1 in about 1 of 3.
  - Same topic at most once a fortnight (hallucination and semantic search are already used up).
- **Loop-back:** don't always repeat line 1 with "बस अब…". Try a visual callback or a reversed speaker.

## Output: one file per day, `scripts/dayNN.md` (NN = 01, 02…), exactly this format

````
# Day NN · STORY|GENERAL · <Segment>
**Title:** <short Hinglish title>
**Voice 1:** <NAME> · **Voice 2:** BOTZA · **Emotion:** <…> · **Feature:** <public / internal / setup / dashboard / video answer / own look / topic>

<2–3 line Hinglish summary: who, what pain, a hint of the twist without giving it away.>

## Dialogue (play order)
1. **<NAME>:** <line>
2. **<NAME>:** <line>
3. **BOTZA:** <line>
…

## ElevenLabs: Voice 1 · <NAME>
```
<all Voice 1 lines in play order, a blank line between them>
```

## ElevenLabs: Voice 2 · BOTZA
```
<all Botza lines in play order, a blank line between them>
```

## Notes
- **Loops:** Hook: … · Intensifier: … · Head Fake: … · Re-hook: … · Loop-back: …
- **On-screen text:** 2–3 short captions or chat bubbles that match the spoken words exactly
- **Voice settings:** <NAME> stability ~35–40% (emotional) · BOTZA ~50% (warm, steady)
- **Rules used:** <rulebook IDs, e.g. H1, T1, R1, R2, R3, X1> · **Words:** <n> · **~<s> s**
````

After writing, set that idea's status in `STORY-BANK.md` to `done → dayNN`.

## Run the checker (mandatory)
`python .claude/skills/script/check.py --fix scripts/dayNN.md`
- It rebuilds both ElevenLabs blocks from the Dialogue, so edit only the Dialogue and let `--fix` copy it.
- It also updates the Words count and checks: words (Devanagari words only, 105–125), no Latin letters in spoken lines, बॉटज़ा, the CTA, line counts and the loop-back line.
- Rework the script until it prints ✓. Long scripts are the usual failure: cut filler words, not story beats.

## Check before saving (fix, don't skip)
- [ ] The hook lands in 3 s and opens a loop. There's an intensifier, a re-hook and a loop-back.
- [ ] 105–125 words, about 40–45 s.
- [ ] Field, opening pattern, emotion and Voice 1 character differ from recent days.
- [ ] Only allowed Botza claims, and only static questions.
- [ ] Devanagari throughout, बॉटज़ा male, the CTA exact, quotes used for questions.
- [ ] The ElevenLabs blocks contain exactly the dialogue lines, in order, nothing else.

Then reply in 2 lines per script: "Day NN: <title> (<segment>, <type>)", plus the hook line.
