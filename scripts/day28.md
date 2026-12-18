# Day 28 · GENERAL · AI explainer (context)
**Title:** AI ki memory hoti hai?
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** curiosity · **Feature:** topic: context (why follow-ups work)

Kabir ne chatbot ko sirf aadha sawaal likha, "aur hostel ki?", aur poora jawab aa gaya. Ab usko shak hai: kahin ye chupke se sab save toh nahi kar raha? Botza ek auto wale ki misaal se samjhata hai.

## Dialogue (play order)
1. **KABIR:** चैटबॉट को बस इतना लिखा -- "और हॉस्टल की?"… आधा सवाल। फिर भी पूरा जवाब!
2. **KABIR:** फ़ीस तो पहले पूछी थी… याद कैसे रहा?
3. **KABIR:** कहीं चुपके से मेरी हर बात सेव तो नहीं हो रही?!
4. **BOTZA:** हम्म… पहले एक ऑटो की सवारी करो, कबीर। मैं बॉटज़ा।
5. **BOTZA:** ऑटो वाले को बोलो "स्टेशन", फिर "और कितना?"… वो समझ जाते हैं, किराया।
6. **BOTZA:** इसे कहते हैं कॉन्टेक्स्ट। हर नए सवाल पर, चैटबॉट पूरी बातचीत फिर से पढ़ता है।
7. **KABIR:** मतलब तुम मुझे… हमेशा याद रखोगे?
8. **BOTZA:** हाहा, नहीं! याद बस इसी बातचीत तक, कोई जासूसी डायरी नहीं।
9. **BOTZA:** मैं भी फ़ॉलो-अप ऐसे ही समझता हूँ, और जवाब सिर्फ़ आपकी वेबसाइट से देता हूँ।
10. **BOTZA:** फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
11. **KABIR:** आधा सवाल, पूरा जवाब… क्योंकि बात पूरी सुनी गई थी।

## ElevenLabs: Voice 1 · KABIR
```
चैटबॉट को बस इतना लिखा -- "और हॉस्टल की?"… आधा सवाल। फिर भी पूरा जवाब!

फ़ीस तो पहले पूछी थी… याद कैसे रहा?

कहीं चुपके से मेरी हर बात सेव तो नहीं हो रही?!

मतलब तुम मुझे… हमेशा याद रखोगे?

आधा सवाल, पूरा जवाब… क्योंकि बात पूरी सुनी गई थी।
```

## ElevenLabs: Voice 2 · BOTZA
```
हम्म… पहले एक ऑटो की सवारी करो, कबीर। मैं बॉटज़ा।

ऑटो वाले को बोलो "स्टेशन", फिर "और कितना?"… वो समझ जाते हैं, किराया।

इसे कहते हैं कॉन्टेक्स्ट। हर नए सवाल पर, चैटबॉट पूरी बातचीत फिर से पढ़ता है।

हाहा, नहीं! याद बस इसी बातचीत तक, कोई जासूसी डायरी नहीं।

मैं भी फ़ॉलो-अप ऐसे ही समझता हूँ, और जवाब सिर्फ़ आपकी वेबसाइट से देता हूँ।

फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
```

## Notes
- **Loops:**
  - Hook: "आधा सवाल, फिर भी पूरा जवाब" (how?)
  - Intensifier: "मेरी हर बात सेव तो नहीं हो रही?!" (a privacy worry). Botza opens with an auto ride instead of the answer, so the hook stays open until line 6 and the privacy fear until line 8.
  - Head Fake: "हमेशा याद रखोगे?" No, only within this conversation.
  - Re-hook: "मतलब तुम मुझे… हमेशा याद रखोगे?"
  - Loop-back: "आधा सवाल, पूरा जवाब" returns, now explained
- **On-screen text:**
  - chat bubbles: "कॉलेज की फ़ीस?" → answer, then "और हॉस्टल की?" → answer
  - "कॉन्टेक्स्ट = इसी बातचीत की याद"
  - an auto meter: "स्टेशन" → "और कितना?" → "₹ किराया"
- **Voice settings:** KABIR stability ~40% (curious, a little suspicious) · BOTZA ~50% (warm, steady)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 122 · **~44 s**
