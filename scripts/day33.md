# Day 33 · STORY · Co-working space
**Title:** Day pass mein kya-kya?
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** comedy · **Feature:** public chatbot + own look

Kabir ek co-working space ka community manager hai. Din bhar "wifi hai?", "coffee free?" ke jawab, upar se boss ki daant ki reply late kyun. Phir ek din website pe ek "visitor" sab kuch test karta hai… aur woh visitor koi aur nahi hai.

## Dialogue (play order)
1. **KABIR:** "हाय, कोई है?"… हाँ, मैं हूँ। अगला सवाल भी मुझे पता है।
2. **KABIR:** "डे पास में वाई-फ़ाई है?", "कॉफ़ी फ़्री?", "मीटिंग रूम शामिल है?" -- दिन में पचास बार!
3. **KABIR:** ऊपर से बॉस -- "कबीर, रिप्लाई में देर क्यों?"
4. **BOTZA:** देर अब नहीं होगी। बॉटज़ा आपकी वेबसाइट पर, चौबीसों घंटे।
5. **BOTZA:** डे पास की डिटेल्स दो, हर "हाय, कोई है?" का जवाब मैं दूँगा।
6. **KABIR:** पर लगेगा, कोई बाहर का चैटबॉट चिपका दिया?
7. **BOTZA:** बिलकुल नहीं। मैं आपकी वेबसाइट के ही रंग-रूप में दिखता हूँ, कोई और ब्रांडिंग नहीं।
8. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
9. **KABIR:** अगले दिन बॉस ने ख़ुद वेबसाइट पर टेस्ट किया -- "ये नया बंदा कौन रखा? कमाल है!"
10. **KABIR:** "हाय, कोई है?"… हाँ सर, है। नाम है -- बॉटज़ा।

## ElevenLabs: Voice 1 · KABIR
```
"हाय, कोई है?"… हाँ, मैं हूँ। अगला सवाल भी मुझे पता है।

"डे पास में वाई-फ़ाई है?", "कॉफ़ी फ़्री?", "मीटिंग रूम शामिल है?" -- दिन में पचास बार!

ऊपर से बॉस -- "कबीर, रिप्लाई में देर क्यों?"

पर लगेगा, कोई बाहर का चैटबॉट चिपका दिया?

अगले दिन बॉस ने ख़ुद वेबसाइट पर टेस्ट किया -- "ये नया बंदा कौन रखा? कमाल है!"

"हाय, कोई है?"… हाँ सर, है। नाम है -- बॉटज़ा।
```

## ElevenLabs: Voice 2 · BOTZA
```
देर अब नहीं होगी। बॉटज़ा आपकी वेबसाइट पर, चौबीसों घंटे।

डे पास की डिटेल्स दो, हर "हाय, कोई है?" का जवाब मैं दूँगा।

बिलकुल नहीं। मैं आपकी वेबसाइट के ही रंग-रूप में दिखता हूँ, कोई और ब्रांडिंग नहीं।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "हाय, कोई है?"… and Kabir already knows the next question (adapted from hook seed #28)
  - Intensifier: fifty times a day, plus the boss complaining about slow replies
  - Head Fake: the boss tests the website and praises the "new hire". It's Botza.
  - Re-hook: "कोई बाहर का चैटबॉट चिपका दिया?"
  - Loop-back: "हाय, कोई है?", answered by Botza this time
- **On-screen text:**
  - chat bubble: "हाय, कोई है?" with a counter "×50"
  - the website widget in the co-working brand colours: "कोई और ब्रांडिंग नहीं"
  - boss's text: "ये नया बंदा किसको रखा?"
- **Voice settings:** KABIR stability ~35% (deadpan, comic) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 123 · **~45 s**
