# Day 22 · STORY · SaaS (visitor)
**Title:** Saat tab khule hain
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** confusion → clarity · **Feature:** public chatbot + video answer

Kabir ek SaaS tool samajhne ki koshish mein 7 tab khol chuka hai: pricing, features, FAQ, har page pe nayi term. Wo competitor ke paas jaane hi wala tha, ki kone mein kuch pop hua… ek aur pop-up?

## Dialogue (play order)
1. **KABIR:** टैब नंबर सात… और अब भी नहीं समझा, ये सॉफ़्टवेयर करता क्या है।
2. **KABIR:** प्राइसिंग, फ़ीचर्स, एफ़-ए-क्यू… हर पेज पर नई टर्म -- "सीट्स", "वर्कस्पेस", "ऐड-ऑन"।
3. **KABIR:** सब बंद करने ही वाला था… कि कोने में फिर पॉप-अप?!
4. **BOTZA:** हाँ, पॉप-अप… पर काम का। मैं बॉटज़ा, इसी वेबसाइट का -- टैब्स छोड़ो, सीधा पूछो।
5. **KABIR:** ठीक है… "पाँच लोगों की टीम, कौन-सा प्लान सही रहेगा?"
6. **BOTZA:** पाँच लोग? टीम प्लान। और "वर्कस्पेस" मतलब -- टीम का ऑनलाइन कमरा।
7. **KABIR:** समझ तो आया… पर एक बार चलते हुए देख पाता तो…
8. **BOTZA:** उसके लिए टीम ने डेमो वीडियो जोड़ा है। ये रहा, यहीं चैट में।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **KABIR:** टैब नंबर सात… आख़िरी टैब निकला। बाक़ी छह बंद, और साइन-अप खुला।

## ElevenLabs: Voice 1 · KABIR
```
टैब नंबर सात… और अब भी नहीं समझा, ये सॉफ़्टवेयर करता क्या है।

प्राइसिंग, फ़ीचर्स, एफ़-ए-क्यू… हर पेज पर नई टर्म -- "सीट्स", "वर्कस्पेस", "ऐड-ऑन"।

सब बंद करने ही वाला था… कि कोने में फिर पॉप-अप?!

ठीक है… "पाँच लोगों की टीम, कौन-सा प्लान सही रहेगा?"

समझ तो आया… पर एक बार चलते हुए देख पाता तो…

टैब नंबर सात… आख़िरी टैब निकला। बाक़ी छह बंद, और साइन-अप खुला।
```

## ElevenLabs: Voice 2 · BOTZA
```
हाँ, पॉप-अप… पर काम का। मैं बॉटज़ा, इसी वेबसाइट का -- टैब्स छोड़ो, सीधा पूछो।

पाँच लोग? टीम प्लान। और "वर्कस्पेस" मतलब -- टीम का ऑनलाइन कमरा।

उसके लिए टीम ने डेमो वीडियो जोड़ा है। ये रहा, यहीं चैट में।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: seven tabs and still no idea what the product does
  - Intensifier: every page brings new jargon, and he's about to leave
  - Head Fake: "another pop-up?" Botza admits it ("हाँ, पॉप-अप… पर काम का"), and it's the site's own bot, in the site's own look
  - Re-hook: "एक बार चलते हुए देख पाता तो…"
  - Loop-back: tab number seven becomes the last tab he needed
- **On-screen text:**
  - a browser bar with 7 tabs, the counter blinking "7"
  - chat: "5 लोगों की टीम, कौन-सा प्लान?" → "टीम प्लान · वर्कस्पेस = टीम का ऑनलाइन कमरा"
  - a video bubble: "डेमो ▶"
- **Voice settings:** KABIR stability ~38% (confused → clear) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 123 · **~45 s**
