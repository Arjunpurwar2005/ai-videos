# Day 48 · STORY · Nursery school
**Title:** Teen saal ka admission
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** comedy · **Feature:** public + Hinglish understanding

Rohan pehli baar papa bana hai, aur bete ka nursery admission uske liye zindagi ka sabse mushkil exam ban gaya. Excel sheet, sau sawaal, aur school ka phone hamesha busy. Raat 1 baje wo adhi-neend wali Hinglish mein type karta hai… aur subah ek surprise intezaar kar raha hai.

## Dialogue (play order)
1. **ROHAN:** ज़िंदगी का सबसे मुश्किल एग्ज़ाम… मेरे तीन साल के बेटे का।
2. **ROHAN:** बीवी से बोला, "मैं संभाल लूँगा।" तीन दिन बाद -- एक्सेल शीट, सौ सवाल, ज़ीरो क्लैरिटी।
3. **ROHAN:** "उम्र कितनी चाहिए?", "कौन से डॉक्यूमेंट्स?", "फ़ोटो कितनी?" -- स्कूल का फ़ोन हमेशा बिज़ी!
4. **ROHAN:** रात एक बजे, आधी नींद में टाइप किया -- "भाई एडमिशन के लिए क्या-क्या लगेगा?"
5. **BOTZA:** "बर्थ सर्टिफ़िकेट, पते का प्रूफ़, चार फ़ोटो…" -- स्कूल की पॉलिसी से। मैं बॉटज़ा।
6. **BOTZA:** उम्र का नियम, फ़ॉर्म की तारीख़ -- सब एक चैट में।
7. **ROHAN:** रुको… आधी-अधूरी हिंग्लिश समझ आ गई?!
8. **BOTZA:** हिंदी, इंग्लिश, हिंग्लिश -- जैसे पूछो, वैसे जवाब।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **ROHAN:** सुबह बीवी को लिस्ट दिखाई। बोली, "मैंने कल ही बॉट से पूछ लिया था।" एग्ज़ाम की टॉपर -- बीवी।

## ElevenLabs: Voice 1 · ROHAN
```
ज़िंदगी का सबसे मुश्किल एग्ज़ाम… मेरे तीन साल के बेटे का।

बीवी से बोला, "मैं संभाल लूँगा।" तीन दिन बाद -- एक्सेल शीट, सौ सवाल, ज़ीरो क्लैरिटी।

"उम्र कितनी चाहिए?", "कौन से डॉक्यूमेंट्स?", "फ़ोटो कितनी?" -- स्कूल का फ़ोन हमेशा बिज़ी!

रात एक बजे, आधी नींद में टाइप किया -- "भाई एडमिशन के लिए क्या-क्या लगेगा?"

रुको… आधी-अधूरी हिंग्लिश समझ आ गई?!

सुबह बीवी को लिस्ट दिखाई। बोली, "मैंने कल ही बॉट से पूछ लिया था।" एग्ज़ाम की टॉपर -- बीवी।
```

## ElevenLabs: Voice 2 · BOTZA
```
"बर्थ सर्टिफ़िकेट, पते का प्रूफ़, चार फ़ोटो…" -- स्कूल की पॉलिसी से। मैं बॉटज़ा।

उम्र का नियम, फ़ॉर्म की तारीख़ -- सब एक चैट में।

हिंदी, इंग्लिश, हिंग्लिश -- जैसे पूछो, वैसे जवाब।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "सबसे मुश्किल एग्ज़ाम… तीन साल के बेटे का" (whose exam is it, really?)
  - Intensifier: an Excel sheet, a hundred questions, and the school's phone always busy
  - Head Fake: Rohan thinks he cracked it alone at 1 am; his wife had already asked the same bot
  - Entry: Botza answers first (the document list), then names himself; no "X नहीं, Y" correction
  - Re-hook: "आधी-अधूरी हिंग्लिश समझ आ गई?!"
  - Loop-back: the "exam" returns, and the topper is the wife
- **On-screen text:**
  - an Excel sheet titled "एडमिशन मिशन 😵" full of question marks
  - chat: "भाई एडमिशन के लिए क्या-क्या लगेगा?" → instant list
  - "🏆 टॉपर: बीवी"
- **Voice settings:** ROHAN stability ~35% (comic, frazzled) · BOTZA ~50% (warm, amused)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 124 · **~45 s**
