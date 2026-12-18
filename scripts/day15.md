# Day 15 · STORY · D2C support team
**Title:** Customer ne pakda
**Voice 1:** NEHA · **Voice 2:** BOTZA · **Emotion:** embarrassment → relief · **Feature:** internal chatbot (one source of truth) + updates

Neha ki support team ne ek hi customer ko return policy ke do alag jawab de diye. Customer ne dono ka screenshot bheja, aur ab post karne ki dhamki. Galti kisi ek ki nahi thi… policy badli thi, team ko pata nahi tha.

## Dialogue (play order)
1. **NEHA:** कस्टमर ने दो स्क्रीनशॉट भेजे… दोनों में मेरी टीम। दोनों में अलग जवाब।
2. **NEHA:** एक में "रिटर्न सात दिन", दूसरे में "पंद्रह दिन"। ऊपर से -- "सच कौन सा?"
3. **NEHA:** और धमकी -- "सोशल मीडिया पर डालूँगा, टैग करके!"
4. **NEHA:** ग़लती किसकी? पॉलिसी पिछले महीने बदली… आधी टीम को पता ही नहीं।
5. **BOTZA:** तो टीम को एक जगह चाहिए, नेहा। वो जगह मैं हूँ -- बॉटज़ा।
6. **BOTZA:** रिटर्न पॉलिसी की पीडीएफ़ डालो, टीम को प्राइवेट लिंक दो -- सब वहीं से पूछें।
7. **NEHA:** और पॉलिसी फिर बदली तो?
8. **BOTZA:** बॉटज़ा के अंदर ही अपडेट करो। जवाब उसी पल बदलेगा -- पूरी टीम के लिए।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **NEHA:** कस्टमर ने फिर स्क्रीनशॉट भेजा… इस बार एक ही जवाब, और नीचे -- "थैंक्यू!"

## ElevenLabs: Voice 1 · NEHA
```
कस्टमर ने दो स्क्रीनशॉट भेजे… दोनों में मेरी टीम। दोनों में अलग जवाब।

एक में "रिटर्न सात दिन", दूसरे में "पंद्रह दिन"। ऊपर से -- "सच कौन सा?"

और धमकी -- "सोशल मीडिया पर डालूँगा, टैग करके!"

ग़लती किसकी? पॉलिसी पिछले महीने बदली… आधी टीम को पता ही नहीं।

और पॉलिसी फिर बदली तो?

कस्टमर ने फिर स्क्रीनशॉट भेजा… इस बार एक ही जवाब, और नीचे -- "थैंक्यू!"
```

## ElevenLabs: Voice 2 · BOTZA
```
तो टीम को एक जगह चाहिए, नेहा। वो जगह मैं हूँ -- बॉटज़ा।

रिटर्न पॉलिसी की पीडीएफ़ डालो, टीम को प्राइवेट लिंक दो -- सब वहीं से पूछें।

बॉटज़ा के अंदर ही अपडेट करो। जवाब उसी पल बदलेगा -- पूरी टीम के लिए।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: two screenshots, same team, two answers (caught red-handed)
  - Intensifier: the customer threatens to post it and tag the brand
  - Head Fake: whose fault is it? Nobody's: the policy changed and half the team never heard
  - Re-hook: "और पॉलिसी फिर बदली तो?"
  - Loop-back: another screenshot from the customer, this time a "थैंक्यू"
- **On-screen text:**
  - two chat screenshots side by side: "7 दिन" vs "15 दिन" with a red ❓
  - private link card: "Support Team · Policy Help"
  - "एक पॉलिसी · एक जवाब · पूरी टीम"
- **Voice settings:** NEHA stability ~38% (embarrassed, tense → relieved) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 122 · **~44 s**
