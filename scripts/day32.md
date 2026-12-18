# Day 32 · STORY · School staff
**Title:** Circular kahan hai?
**Voice 1:** PRIYA · **Voice 2:** BOTZA · **Emotion:** frustration → relief · **Feature:** internal (private link for staff)

Priya ek teacher hai. Exam-duty ka circular bana, group mein gaya, notice board pe laga, par tees teachers phir bhi office mein khade hain. Aur jab Priya khud poochhne jaati hai… clerk kya bolta hai?

## Dialogue (play order)
1. **PRIYA:** सर्कुलर बना, ग्रुप में गया, नोटिस बोर्ड पर लगा… पढ़ा किसी ने नहीं।
2. **PRIYA:** अब तीस टीचर्स ऑफ़िस में खड़े हैं -- "एग्ज़ाम ड्यूटी किसकी? कब से?"
3. **PRIYA:** मैं भी ग्रुप में चार सौ मेसेज ऊपर स्क्रॉल कर रही हूँ… नहीं मिला।
4. **PRIYA:** लाइन में पहुँची, तो क्लर्क बोले -- "प्रिया मैडम… आप भी?!"
5. **BOTZA:** शर्माइए मत, मैडम। सर्कुलर ढूँढना बंद, बॉटज़ा से पूछना शुरू।
6. **BOTZA:** ऑफ़िस सर्कुलर्स मुझे दे दे… फिर चार सौ मेसेज कोई स्क्रॉल नहीं करेगा।
7. **PRIYA:** पर ये बच्चों और पेरेंट्स तक तो नहीं पहुँचेगा?
8. **BOTZA:** नहीं। एक प्राइवेट लिंक, सिर्फ़ स्टाफ़ के लिए। कोई पोर्टल नहीं, लिंक खोलो और पूछो।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **PRIYA:** सर्कुलर अब भी कोई नहीं पढ़ता… पर एग्ज़ाम ड्यूटी, सबको पता है!

## ElevenLabs: Voice 1 · PRIYA
```
सर्कुलर बना, ग्रुप में गया, नोटिस बोर्ड पर लगा… पढ़ा किसी ने नहीं।

अब तीस टीचर्स ऑफ़िस में खड़े हैं -- "एग्ज़ाम ड्यूटी किसकी? कब से?"

मैं भी ग्रुप में चार सौ मेसेज ऊपर स्क्रॉल कर रही हूँ… नहीं मिला।

लाइन में पहुँची, तो क्लर्क बोले -- "प्रिया मैडम… आप भी?!"

पर ये बच्चों और पेरेंट्स तक तो नहीं पहुँचेगा?

सर्कुलर अब भी कोई नहीं पढ़ता… पर एग्ज़ाम ड्यूटी, सबको पता है!
```

## ElevenLabs: Voice 2 · BOTZA
```
शर्माइए मत, मैडम। सर्कुलर ढूँढना बंद, बॉटज़ा से पूछना शुरू।

ऑफ़िस सर्कुलर्स मुझे दे दे… फिर चार सौ मेसेज कोई स्क्रॉल नहीं करेगा।

नहीं। एक प्राइवेट लिंक, सिर्फ़ स्टाफ़ के लिए। कोई पोर्टल नहीं, लिंक खोलो और पूछो।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "पढ़ा किसी ने नहीं" (adapted from hook seed #26)
  - Intensifier: 30 teachers at the office, and Priya can't find it either
  - Head Fake: she's the one who's frustrated… then the clerk catches her in the same line: "आप भी?!"
  - Re-hook: "बच्चों और पेरेंट्स तक तो नहीं पहुँचेगा?"
  - Loop-back: nobody reads the circular, and now nobody has to
- **On-screen text:**
  - "Exam Duty Circular · Seen by 0"
  - a staff-room queue with "30 टीचर्स"
  - private link card: "Staff Help · सिर्फ़ स्टाफ़ के लिए"
- **Voice settings:** PRIYA stability ~38% (fed up → embarrassed → relieved) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 125 · **~45 s**
