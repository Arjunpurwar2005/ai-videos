# Day 43 · STORY · Law firm
**Title:** Consultation ka process?
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** stress → relief · **Feature:** public + only your info (no legal advice)

Rohan junior associate hai. Bahas roz karta hai… bas court mein nahi, phone pe: "consultation ka process?", "kaun se documents laaun?" Case files pade hain. Phir Botza court mein entry leta hai, aur Rohan ka ek objection bhi hai.

## Dialogue (play order)
1. **ROHAN:** रोज़ बहस करता हूँ… बस कोर्ट में नहीं।
2. **ROHAN:** फ़ोन पर -- "कंसल्टेशन का प्रोसेस क्या है?", "कौन से डॉक्यूमेंट्स लाऊँ?"
3. **ROHAN:** दिन में तीस बार वही दलील। केस फ़ाइल्स वैसे ही पड़ी हैं।
4. **ROHAN:** जज साहब होते तो कहते -- "ये सवाल पहले भी आ चुका है!"
5. **BOTZA:** ऑर्डर, ऑर्डर! ये केस अब बॉटज़ा के हवाले।
6. **BOTZA:** फ़र्म की वेबसाइट और एफ़-ए-क्यू पढ़ ली है। प्रोसेस, डॉक्यूमेंट्स, टाइमिंग्स -- जवाब तुरंत।
7. **ROHAN:** ऑब्जेक्शन! बॉट क़ानूनी सलाह देने लगा तो?
8. **BOTZA:** ऑब्जेक्शन सस्टेन्ड। सलाह वकील देंगे -- मैं सिर्फ़ वही बताता हूँ जो आपके एफ़-ए-क्यू में लिखा है।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **ROHAN:** रोज़ बहस करता हूँ… और अब, कोर्ट में।

## ElevenLabs: Voice 1 · ROHAN
```
रोज़ बहस करता हूँ… बस कोर्ट में नहीं।

फ़ोन पर -- "कंसल्टेशन का प्रोसेस क्या है?", "कौन से डॉक्यूमेंट्स लाऊँ?"

दिन में तीस बार वही दलील। केस फ़ाइल्स वैसे ही पड़ी हैं।

जज साहब होते तो कहते -- "ये सवाल पहले भी आ चुका है!"

ऑब्जेक्शन! बॉट क़ानूनी सलाह देने लगा तो?

रोज़ बहस करता हूँ… और अब, कोर्ट में।
```

## ElevenLabs: Voice 2 · BOTZA
```
ऑर्डर, ऑर्डर! ये केस अब बॉटज़ा के हवाले।

फ़र्म की वेबसाइट और एफ़-ए-क्यू पढ़ ली है। प्रोसेस, डॉक्यूमेंट्स, टाइमिंग्स -- जवाब तुरंत।

ऑब्जेक्शन सस्टेन्ड। सलाह वकील देंगे -- मैं सिर्फ़ वही बताता हूँ जो आपके एफ़-ए-क्यू में लिखा है।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "बस कोर्ट में नहीं" (then where?)
  - Intensifier: the same "argument" thirty times a day while the case files pile up
  - Head Fake: Rohan raises an objection expecting a pushy bot, and Botza agrees with him: no legal advice, only the firm's FAQ
  - Re-hook: "ऑब्जेक्शन! बॉट क़ानूनी सलाह देने लगा तो?"
  - Loop-back: the same arguments, finally in court
- **On-screen text:**
  - "आज की बहस: 30 × 'कंसल्टेशन का प्रोसेस?'"
  - a gavel hit on "ऑर्डर, ऑर्डर!"
  - "सलाह वकील देंगे · जवाब एफ़-ए-क्यू से"
- **Voice settings:** ROHAN stability ~37% (stressed, dry humour → relieved) · BOTZA ~50% (warm, a little theatrical)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 112 · **~41 s**
