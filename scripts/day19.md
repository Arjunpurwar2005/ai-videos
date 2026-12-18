# Day 19 · STORY · Online course creator
**Title:** "Absolutely!" wala bot
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** fear → relief · **Feature:** only your information (no made-up answers)

Kabir ke purane chatbot ne ek student ko aisa refund promise kar diya jo uski policy mein hai hi nahi. Ab student screenshot leke baitha hai, aur Kabir ko kisi bhi bot se darr lagta hai. Agla bot kya waada karega?

## Dialogue (play order)
1. **KABIR:** एक चैटबॉट ने मेरे नाम पर वादा कर दिया… जो मेरी पॉलिसी में है ही नहीं।
2. **KABIR:** स्टूडेंट ने पूछा, "छह महीने बाद रिफ़ंड मिलेगा?" बॉट बोला -- "बिलकुल!"
3. **KABIR:** पॉलिसी? सिर्फ़ सात दिन। अब स्टूडेंट स्क्रीनशॉट लिए बैठा है।
4. **KABIR:** अब किसी बॉट पर भरोसा नहीं… अगला क्या वादा करेगा?
5. **BOTZA:** वही, जो आपने लिखा है। मैं बॉटज़ा -- अंदाज़े से जवाब नहीं देता।
6. **BOTZA:** पूछो "छह महीने बाद रिफ़ंड?" -- जवाब: "पॉलिसी में सात दिन।"
7. **KABIR:** और जो सवाल पॉलिसी में है ही नहीं?
8. **BOTZA:** तो मैं बात बनाता नहीं। जो आपने दिया ही नहीं, वो मैं नहीं बोलता।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **KABIR:** अब मेरा बॉट भी वादा करता है… पर सिर्फ़ वही, जो मैं निभा सकता हूँ।

## ElevenLabs: Voice 1 · KABIR
```
एक चैटबॉट ने मेरे नाम पर वादा कर दिया… जो मेरी पॉलिसी में है ही नहीं।

स्टूडेंट ने पूछा, "छह महीने बाद रिफ़ंड मिलेगा?" बॉट बोला -- "बिलकुल!"

पॉलिसी? सिर्फ़ सात दिन। अब स्टूडेंट स्क्रीनशॉट लिए बैठा है।

अब किसी बॉट पर भरोसा नहीं… अगला क्या वादा करेगा?

और जो सवाल पॉलिसी में है ही नहीं?

अब मेरा बॉट भी वादा करता है… पर सिर्फ़ वही, जो मैं निभा सकता हूँ।
```

## ElevenLabs: Voice 2 · BOTZA
```
वही, जो आपने लिखा है। मैं बॉटज़ा -- अंदाज़े से जवाब नहीं देता।

पूछो "छह महीने बाद रिफ़ंड?" -- जवाब: "पॉलिसी में सात दिन।"

तो मैं बात बनाता नहीं। जो आपने दिया ही नहीं, वो मैं नहीं बोलता।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: a chatbot made a promise in his name that he can't keep
  - Intensifier: the student has a screenshot
  - Head Fake: Kabir expects the next bot to promise something worse; Botza promises nothing outside his policy
  - Re-hook: "और जो सवाल पॉलिसी में है ही नहीं?"
  - Loop-back: "वादा" comes back, kept this time
- **On-screen text:**
  - old bot bubble: "Absolutely! ✅" with a red stamp "पॉलिसी: 7 दिन"
  - the same question replayed: "छह महीने बाद रिफ़ंड?" → Botza: "पॉलिसी में सात दिन।"
  - "सिर्फ़ आपकी जानकारी से"
- **Voice settings:** KABIR stability ~35% (anxious → relieved) · BOTZA ~50% (calm, firm)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 123 · **~45 s**
