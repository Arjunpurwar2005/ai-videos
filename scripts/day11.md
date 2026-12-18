# Day 11 · STORY · Salon
**Title:** Asli sawaal kya hai?
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** surprise · **Feature:** dashboard + video answer

Rohan ko pakka yakeen tha ki salon mein sab sirf price poochte hain. Rate-list bhi chipka di, phir bhi sawaal nahi ruke. Dashboard khulta hai… aur top sawaal kuch aur hi nikalta hai.

## Dialogue (play order)
1. **ROHAN:** मुझे पक्का यक़ीन था -- सलून में सब बस पूछते हैं, "प्राइस क्या है?"
2. **ROHAN:** रेट-लिस्ट वेबसाइट पर चिपका दी… फिर भी सवाल नहीं रुके।
3. **ROHAN:** आख़िर लोग पूछ क्या रहे हैं?!
4. **BOTZA:** वो मैं दिखाता हूँ, रोहन। बॉटज़ा का डैशबोर्ड खोलो।
5. **BOTZA:** नंबर वन सवाल देखो… तैयार हो?
6. **ROHAN:** सबसे ऊपर… "ब्राइडल पैकेज में क्या-क्या है?" -- प्राइस नहीं?!
7. **BOTZA:** नहीं। दाम से पहले लोग देखना चाहते हैं, मिलेगा क्या।
8. **ROHAN:** पर दुल्हनें तो बोलती हैं -- "लिस्ट नहीं, लुक दिखाओ!"
9. **BOTZA:** तो दिखाओ। वीडियो जोड़ो -- ये सवाल आते ही, मैं वीडियो से जवाब दूँगा।
10. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
11. **ROHAN:** सब "प्राइस क्या है?" पूछते हैं -- यही यक़ीन था… अब यक़ीन नहीं, डैशबोर्ड है।

## ElevenLabs: Voice 1 · ROHAN
```
मुझे पक्का यक़ीन था -- सलून में सब बस पूछते हैं, "प्राइस क्या है?"

रेट-लिस्ट वेबसाइट पर चिपका दी… फिर भी सवाल नहीं रुके।

आख़िर लोग पूछ क्या रहे हैं?!

सबसे ऊपर… "ब्राइडल पैकेज में क्या-क्या है?" -- प्राइस नहीं?!

पर दुल्हनें तो बोलती हैं -- "लिस्ट नहीं, लुक दिखाओ!"

सब "प्राइस क्या है?" पूछते हैं -- यही यक़ीन था… अब यक़ीन नहीं, डैशबोर्ड है।
```

## ElevenLabs: Voice 2 · BOTZA
```
वो मैं दिखाता हूँ, रोहन। बॉटज़ा का डैशबोर्ड खोलो।

नंबर वन सवाल देखो… तैयार हो?

नहीं। दाम से पहले लोग देखना चाहते हैं, मिलेगा क्या।

तो दिखाओ। वीडियो जोड़ो -- ये सवाल आते ही, मैं वीडियो से जवाब दूँगा।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "मुझे पक्का यक़ीन था" (adapted from hook seed #2; "था" tells you he was wrong, but about what?)
  - Intensifier: the rate list is up and the questions still don't stop
  - Head Fake: the top question on the dashboard isn't price at all
  - Re-hook: the brides' pressure, "लिस्ट नहीं, लुक दिखाओ!"
  - Loop-back: the same belief, replaced by the dashboard
- **On-screen text:**
  - dashboard card: "सबसे ज़्यादा पूछा गया #1 · ब्राइडल पैकेज में क्या-क्या है?"
  - "प्राइस क्या है?" sliding down the list
  - chat bubble: "ब्राइडल पैकेज?" → ▶ video answer
- **Voice settings:** ROHAN stability ~38% (smug → stunned → convinced) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 116 · **~42 s**
