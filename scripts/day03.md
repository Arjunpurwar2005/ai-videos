# Day 03 · GENERAL · AI explainer (RAG)
**Title:** RAG = open-book exam
**Voice 1:** NEHA · **Voice 2:** BOTZA · **Emotion:** curiosity · **Feature:** topic: RAG

Neha ne suna hai ki chatbot ko imaandaar rakhne ka sabse aasaan tareeka "RAG" hai. Par RAG hai kya, aur iske bina bot galat fees bata dega? Botza seedha jawab nahi deta, pehle school ke exam ki yaad dilata hai.

## Dialogue (play order)
1. **NEHA:** चैटबॉट को ईमानदार रखने का सबसे आसान तरीक़ा? उसका नाम है आर-ए-जी।
2. **NEHA:** ये ना हो तो? बॉट गेस मारेगा… ग़लत फ़ीस बता देगा?!
3. **NEHA:** पर आर-ए-जी है क्या -- कोई ऐप? कोई कोर्स?
4. **BOTZA:** पहले एक सवाल, नेहा -- मैं बॉटज़ा। बिना किताब वाला एग्ज़ाम याद है?
5. **NEHA:** हाँ! रट्टा मारो… और भूल गए, तो कुछ भी लिख आओ।
6. **BOTZA:** आम ए-आई भी वही -- याद से लिखता है, भूले तो गप्प।
7. **BOTZA:** ओपन-बुक सोचो -- पहले सही पेज ढूँढो, फिर उसी से लिखो। यही है आर-ए-जी।
8. **NEHA:** ओपन-बुक वाले… पर किताब किसकी?
9. **BOTZA:** आपकी। मैं आपकी वेबसाइट और डॉक्यूमेंट्स में सही पेज ढूँढकर जवाब देता हूँ -- जो लिखा नहीं, वो बनाता नहीं।
10. **BOTZA:** फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
11. **NEHA:** चैटबॉट को ईमानदार रखने का सबसे आसान तरीक़ा? किताब खुली रखो -- आर-ए-जी।

## ElevenLabs: Voice 1 · NEHA
```
चैटबॉट को ईमानदार रखने का सबसे आसान तरीक़ा? उसका नाम है आर-ए-जी।

ये ना हो तो? बॉट गेस मारेगा… ग़लत फ़ीस बता देगा?!

पर आर-ए-जी है क्या -- कोई ऐप? कोई कोर्स?

हाँ! रट्टा मारो… और भूल गए, तो कुछ भी लिख आओ।

ओपन-बुक वाले… पर किताब किसकी?

चैटबॉट को ईमानदार रखने का सबसे आसान तरीक़ा? किताब खुली रखो -- आर-ए-जी।
```

## ElevenLabs: Voice 2 · BOTZA
```
पहले एक सवाल, नेहा -- मैं बॉटज़ा। बिना किताब वाला एग्ज़ाम याद है?

आम ए-आई भी वही -- याद से लिखता है, भूले तो गप्प।

ओपन-बुक सोचो -- पहले सही पेज ढूँढो, फिर उसी से लिखो। यही है आर-ए-जी।

आपकी। मैं आपकी वेबसाइट और डॉक्यूमेंट्स में सही पेज ढूँढकर जवाब देता हूँ -- जो लिखा नहीं, वो बनाता नहीं।

फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
```

## Notes
- **Loops:**
  - Hook: T1, "सबसे आसान तरीक़ा… उसका नाम है आर-ए-जी" (a named method she can't explain yet)
  - Intensifier: without it the bot guesses, and the customer gets the wrong fee
  - Head Fake: she expects a definition; Botza asks about her school exams instead, and the answer lands at line 7
  - Re-hook: "पर किताब किसकी?" (closed by Botza's next line: yours)
  - Loop-back: the T1 line again, now with its meaning: keep the book open
- **On-screen text:**
  - "RAG = ?" on line 1, then "RAG = Retrieval-Augmented Generation" on line 7
  - split screen: "📕 बंद किताब = गेस" vs "📖 ओपन-बुक = सही पेज → जवाब"
  - "सिर्फ़ आपके डॉक्यूमेंट्स से"
- **Voice settings:** NEHA stability ~40% (curious, playful) · BOTZA ~50%
- **Rules used:** H1, T1, R1, R2, R3, E1, X1 · **Words:** 123 · **~45 s**
