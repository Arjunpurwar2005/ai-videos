# Day 02 · STORY · Interior designer
**Title:** WhatsApp wali galti
**Voice 1:** PRIYA · **Voice 2:** BOTZA · **Emotion:** frustration → relief · **Feature:** public chatbot + dashboard

Priya ne studio ki website pe apna WhatsApp number daal diya. Ab har raat 12 baje "price?" "kitne din?" ki baarish. Phir ek raat phone bilkul shaant hai… kyun?

## Dialogue (play order)
1. **PRIYA:** क्लाइंट्स मेसेज कब करते हैं? ठीक तब… जब मेरी आँख लगती है।
2. **PRIYA:** ग़लती मेरी -- वेबसाइट पर व्हाट्सऐप नंबर डाल दिया।
3. **PRIYA:** रात बारह बजे -- "प्राइस?", "कितने दिन?"… दो सौ अनरीड!
4. **PRIYA:** पर आज रात फ़ोन शांत है… कुछ गड़बड़?
5. **BOTZA:** "कितने दिन?" -- जवाब भेज दिया। मैं बॉटज़ा, आपकी वेबसाइट पर बैठा हूँ।
6. **BOTZA:** शाम को आपने ही लिंक डाला, "क्रिएट बॉट" दबाया था।
7. **BOTZA:** विज़िटर पूछता है, मैं तुरंत जवाब देता हूँ -- रात बारह बजे भी।
8. **PRIYA:** पर रात को कौन आया, क्या पूछा… मुझे पता कैसे चलेगा?
9. **BOTZA:** सुबह डैशबोर्ड खोलो -- कितने मेसेज, सबसे ज़्यादा क्या पूछा।
10. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
11. **PRIYA:** क्लाइंट्स अब भी तब पूछते हैं, जब आँख लगती है… बस अब नींद नहीं टूटती।

## ElevenLabs: Voice 1 · PRIYA
```
क्लाइंट्स मेसेज कब करते हैं? ठीक तब… जब मेरी आँख लगती है।

ग़लती मेरी -- वेबसाइट पर व्हाट्सऐप नंबर डाल दिया।

रात बारह बजे -- "प्राइस?", "कितने दिन?"… दो सौ अनरीड!

पर आज रात फ़ोन शांत है… कुछ गड़बड़?

पर रात को कौन आया, क्या पूछा… मुझे पता कैसे चलेगा?

क्लाइंट्स अब भी तब पूछते हैं, जब आँख लगती है… बस अब नींद नहीं टूटती।
```

## ElevenLabs: Voice 2 · BOTZA
```
"कितने दिन?" -- जवाब भेज दिया। मैं बॉटज़ा, आपकी वेबसाइट पर बैठा हूँ।

शाम को आपने ही लिंक डाला, "क्रिएट बॉट" दबाया था।

विज़िटर पूछता है, मैं तुरंत जवाब देता हूँ -- रात बारह बजे भी।

सुबह डैशबोर्ड खोलो -- कितने मेसेज, सबसे ज़्यादा क्या पूछा।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "मेसेज कब करते हैं?" (from hook seed #1)
  - Intensifier: 200 unread at midnight
  - Head Fake: tonight the phone is silent. Is something wrong? No, Botza is answering on the site, and she set it up herself that evening.
  - Re-hook: "रात को कौन आया, क्या पूछा… मुझे पता कैसे चलेगा?" (answered by the dashboard)
  - Loop-back: "जब मेरी आँख लगती है", this time with sleep intact
- **On-screen text:**
  - "12:04 AM · 200 unread"
  - the website chat at 12:04 AM: "कितने दिन?" → instant answer
  - morning dashboard card: "रात के मेसेज · सबसे ज़्यादा पूछा गया"
- **Voice settings:** PRIYA stability ~38% (tired → relieved) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 123 · **~45 s**
