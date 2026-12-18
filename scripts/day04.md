# Day 04 · STORY · Digital agency
**Title:** Chatbot band kar diya tha
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** frustration → relief · **Feature:** setup (link → क्रिएट बॉट, no tech team) + only your info

Kabir ki agency ne ek freelancer se chatbot banwaya tha. Teen mahine, ulte-seedhe jawab, aur end mein Kabir ne khud plug kheencha. Ab team phir "chatbot lagate hain" bol rahi hai… toh Kabir ek trick sawaal se test karta hai.

## Dialogue (play order)
1. **KABIR:** तीन महीने, एक फ़्रीलांसर, एक चैटबॉट… आख़िर में, मैंने ख़ुद उसका प्लग खींचा।
2. **KABIR:** क्लाइंट पूछता "पैकेज में क्या है?" -- वो बताता मौसम का हाल!
3. **KABIR:** अब टीम फिर बोली, "सर, चैटबॉट लगाते हैं"… फिर वही तमाशा?
4. **BOTZA:** तीन महीने क्यों, कबीर? मैं बॉटज़ा -- मुझे बस एक लिंक चाहिए।
5. **BOTZA:** वेबसाइट का लिंक डालो, पीडीएफ़ अपलोड करो, "क्रिएट बॉट" दबाओ।
6. **KABIR:** बस? पिछला भी यही बोलता था…
7. **BOTZA:** तो टेस्ट कर लो।
8. **KABIR:** चलो, टेस्ट -- "क्या आप चाँद पर भी मार्केटिंग करते हो?"
9. **BOTZA:** ये आपकी जानकारी में नहीं है। मैं सिर्फ़ आपके डॉक्यूमेंट्स से जवाब देता हूँ, गेस नहीं।
10. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
11. **KABIR:** तीन महीने, एक फ़्रीलांसर, एक चैटबॉट… इस बार प्लग खींचने का मन ही नहीं हुआ।

## ElevenLabs: Voice 1 · KABIR
```
तीन महीने, एक फ़्रीलांसर, एक चैटबॉट… आख़िर में, मैंने ख़ुद उसका प्लग खींचा।

क्लाइंट पूछता "पैकेज में क्या है?" -- वो बताता मौसम का हाल!

अब टीम फिर बोली, "सर, चैटबॉट लगाते हैं"… फिर वही तमाशा?

बस? पिछला भी यही बोलता था…

चलो, टेस्ट -- "क्या आप चाँद पर भी मार्केटिंग करते हो?"

तीन महीने, एक फ़्रीलांसर, एक चैटबॉट… इस बार प्लग खींचने का मन ही नहीं हुआ।
```

## ElevenLabs: Voice 2 · BOTZA
```
तीन महीने क्यों, कबीर? मैं बॉटज़ा -- मुझे बस एक लिंक चाहिए।

वेबसाइट का लिंक डालो, पीडीएफ़ अपलोड करो, "क्रिएट बॉट" दबाओ।

तो टेस्ट कर लो।

ये आपकी जानकारी में नहीं है। मैं सिर्फ़ आपके डॉक्यूमेंट्स से जवाब देता हूँ, गेस नहीं।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "मैंने ख़ुद उसका प्लग खींचा" (why would you kill your own bot?)
  - Intensifier: the old bot answered SEO questions with the weather, and the team wants a bot again
  - Head Fake: Kabir sets a trap question, expecting nonsense; Botza honestly says it's not in his info
  - Re-hook: "बस? पिछला भी यही बोलता था…" (his scar), which sets up the trap test
  - Loop-back: the same three-part line, but this time he doesn't pull the plug
- **On-screen text:**
  - "3 महीने · 1 फ़्रीलांसर · 1 चैटबॉट → OFF"
  - setup card: "लिंक + पीडीएफ़ → क्रिएट बॉट"
  - chat bubble: "चाँद पर मार्केटिंग?" → "ये आपकी जानकारी में नहीं है"
- **Voice settings:** KABIR stability ~35% (bitter → relieved) · BOTZA ~50% (warm, steady)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 124 · **~45 s**
