# Day 18 · STORY · Travel agency
**Title:** Monday ka surprise
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** dread → pride · **Feature:** dashboard + public 24/7

Rohan ki travel agency mein har Monday ek pahaad jaisa backlog hota hai: package inclusions, visa documents. Is Sunday raat wo dashboard kholne se bhi darta hai… aur number dekh ke uski saans ruk jaati hai.

## Dialogue (play order)
1. **ROHAN:** मेरा इनबॉक्स मेरे बिज़नेस से तेज़ बढ़ता है… और कल सोमवार है।
2. **ROHAN:** हर सोमवार वही -- "पैकेज में क्या-क्या शामिल है?", "वीज़ा के लिए कौन-से डॉक्यूमेंट्स?"
3. **ROHAN:** जवाब देते-देते मंगल आ जाता है… और आधे क्लाइंट्स दूसरे एजेंट के पास।
4. **ROHAN:** डरते-डरते डैशबोर्ड खोला… दो सौ चालीस मेसेज?!
5. **BOTZA:** और सबका जवाब जा चुका है, रोहन। वीकेंड पर बॉटज़ा ड्यूटी पर था।
6. **BOTZA:** जो भी वेबसाइट पर आया, मैंने आपके ही आइटिनरेरी और वीज़ा पीडीएफ़ से जवाब दिया।
7. **ROHAN:** और जो भाग जाते थे?
8. **BOTZA:** उन्हें भी। और डैशबोर्ड बताता है, लोग सबसे ज़्यादा क्या पूछ रहे हैं।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **ROHAN:** इनबॉक्स अब भी तेज़ बढ़ता है… पर अब सोमवार मेरा फ़ेवरेट दिन है।

## ElevenLabs: Voice 1 · ROHAN
```
मेरा इनबॉक्स मेरे बिज़नेस से तेज़ बढ़ता है… और कल सोमवार है।

हर सोमवार वही -- "पैकेज में क्या-क्या शामिल है?", "वीज़ा के लिए कौन-से डॉक्यूमेंट्स?"

जवाब देते-देते मंगल आ जाता है… और आधे क्लाइंट्स दूसरे एजेंट के पास।

डरते-डरते डैशबोर्ड खोला… दो सौ चालीस मेसेज?!

और जो भाग जाते थे?

इनबॉक्स अब भी तेज़ बढ़ता है… पर अब सोमवार मेरा फ़ेवरेट दिन है।
```

## ElevenLabs: Voice 2 · BOTZA
```
और सबका जवाब जा चुका है, रोहन। वीकेंड पर बॉटज़ा ड्यूटी पर था।

जो भी वेबसाइट पर आया, मैंने आपके ही आइटिनरेरी और वीज़ा पीडीएफ़ से जवाब दिया।

उन्हें भी। और डैशबोर्ड बताता है, लोग सबसे ज़्यादा क्या पूछ रहे हैं।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: the inbox grows faster than the business, and tomorrow is Monday (hook seed #16)
  - Intensifier: replies drag to Tuesday and half the clients go to another agent
  - Head Fake: 240 messages on the dashboard (a nightmare?) and all are already answered
  - Re-hook: "और जो भाग जाते थे?" (brings back the line 3 stake: clients leaving for another agent)
  - Loop-back: the inbox line returns, and Monday flips from dread to favourite
- **On-screen text:**
  - "Sunday 11:48 PM · कल सोमवार 😬"
  - dashboard card: "240 मेसेज · सबका जवाब दिया गया"
  - top question tile: "वीज़ा के लिए कौन-से डॉक्यूमेंट्स?"
- **Voice settings:** ROHAN stability ~36% (dread → proud) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 121 · **~44 s**
