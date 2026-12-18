# Day 31 · GENERAL · AI explainer (semantic search)
**Title:** Sabse pakka tareeka: semantic search
**Voice 1:** NEHA · **Voice 2:** BOTZA · **Emotion:** aha · **Feature:** topic: semantic search

Neha ne hospital ki website pe search kiya "Sunday ko doctor baithte hain?", jawab aaya "koi result nahi", jabki usi page pe bada-bada "OPD saaton din" likha tha. Iska ilaaj ek naam hai: semantic search. Par uska matlab kya? Botza ek dadi ki misaal se samjhata hai.

## Dialogue (play order)
1. **NEHA:** सही जवाब पाने का सबसे पक्का तरीक़ा? नाम है -- सिमैंटिक सर्च।
2. **NEHA:** अस्पताल की साइट पर लिखा -- "संडे को डॉक्टर बैठते हैं?"
3. **NEHA:** जवाब -- "कोई रिज़ल्ट नहीं।" उसी पेज पर बड़ा-बड़ा -- "ओ-पी-डी सातों दिन"!
4. **BOTZA:** "संडे" और "सातों दिन" -- आपके लिए एक बात। पर सर्च को किसने बताया? मैं बॉटज़ा।
5. **BOTZA:** पुरानी सर्च सिर्फ़ टाइप किए शब्द ढूँढती है। शब्द नहीं, तो कुछ नहीं।
6. **BOTZA:** दादी से बोलो "कुछ मीठा?" -- वो नाम नहीं पूछतीं, लड्डू ले आती हैं।
7. **NEHA:** पर दादी ख़ुद लिखें -- "इतवार को डॉक्टर साहब हैं?"
8. **BOTZA:** संडे, रविवार, इतवार -- मतलब एक, जवाब एक। यही है सिमैंटिक सर्च।
9. **BOTZA:** मैं भी मतलब पकड़ता हूँ, फिर जवाब सिर्फ़ आपकी वेबसाइट और डॉक्यूमेंट्स से।
10. **BOTZA:** फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
11. **NEHA:** "संडे को डॉक्टर?" -- इस बार जवाब, "हाँ, ओ-पी-डी सातों दिन।"

## ElevenLabs: Voice 1 · NEHA
```
सही जवाब पाने का सबसे पक्का तरीक़ा? नाम है -- सिमैंटिक सर्च।

अस्पताल की साइट पर लिखा -- "संडे को डॉक्टर बैठते हैं?"

जवाब -- "कोई रिज़ल्ट नहीं।" उसी पेज पर बड़ा-बड़ा -- "ओ-पी-डी सातों दिन"!

पर दादी ख़ुद लिखें -- "इतवार को डॉक्टर साहब हैं?"

"संडे को डॉक्टर?" -- इस बार जवाब, "हाँ, ओ-पी-डी सातों दिन।"
```

## ElevenLabs: Voice 2 · BOTZA
```
"संडे" और "सातों दिन" -- आपके लिए एक बात। पर सर्च को किसने बताया? मैं बॉटज़ा।

पुरानी सर्च सिर्फ़ टाइप किए शब्द ढूँढती है। शब्द नहीं, तो कुछ नहीं।

दादी से बोलो "कुछ मीठा?" -- वो नाम नहीं पूछतीं, लड्डू ले आती हैं।

संडे, रविवार, इतवार -- मतलब एक, जवाब एक। यही है सिमैंटिक सर्च।

मैं भी मतलब पकड़ता हूँ, फिर जवाब सिर्फ़ आपकी वेबसाइट और डॉक्यूमेंट्स से।

फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
```

## Notes
- **Loops:**
  - Hook: T1: "the surest way to get the right answer… it's called semantic search" (what does the name mean?)
  - Intensifier: "कोई रिज़ल्ट नहीं", while "ओ-पी-डी सातों दिन" is printed on the same page
  - Head Fake: the website looks broken. It isn't; old search only matches typed words. Botza enters with a question back ("सर्च को किसने बताया?"), not a correction.
  - Re-hook: dadi herself types "इतवार को डॉक्टर साहब हैं?" (the analogy's own character turns into the hardest test)
  - Loop-back: the same Sunday question, now answered straight
  - Botza's answer is held to line 5; the name's meaning lands at line 8. No "so AI is X?" recap line.
- **On-screen text:**
  - title card: "सबसे पक्का तरीक़ा = सिमैंटिक सर्च"
  - search box: "संडे को डॉक्टर बैठते हैं?" → "No results" (big "OPD सातों दिन" heading behind it)
  - "संडे = रविवार = इतवार"
- **Voice settings:** NEHA stability ~40% (annoyed → aha) · BOTZA ~50%
- **Rules used:** T1, H1, R1, R2, R3, E1, X1 · **Words:** 125 · **~45 s**
