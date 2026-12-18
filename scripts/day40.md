# Day 40 · STORY · Hospital nurses
**Title:** Raat 3 baje SOP
**Voice 1:** NEHA · **Voice 2:** BOTZA · **Emotion:** tension → calm · **Feature:** internal (private staff link + only from SOPs)

Neha ki night duty ka teesra din. Raat 3 baje ek sample label ka step yaad nahi, senior sister emergency mein hain, doctor ko jagaana matlab daant. Phone haath mein hai… par call kisko kare?

## Dialogue (play order)
1. **NEHA:** रात के तीन बजे हैं… और मेरे हाथ काँप रहे हैं।
2. **NEHA:** तीसरा दिन, और याद नहीं -- सैंपल के लेबल पर क्या-क्या लिखना है?
3. **NEHA:** सीनियर सिस्टर इमरजेंसी में। डॉक्टर को जगाऊँ? डाँट पक्की।
4. **NEHA:** फ़ोन उठाया… कॉल किसे करूँ?
5. **BOTZA:** कॉल नहीं, बस टाइप करो, नेहा। बॉटज़ा जाग रहा है।
6. **BOTZA:** हॉस्पिटल की सारी एस-ओ-पी पढ़कर बैठा हूँ -- स्टाफ़ के प्राइवेट लिंक पर।
7. **BOTZA:** "लेबल पर क्या लिखें?" -- ये रहे स्टेप्स, सीधे एस-ओ-पी से।
8. **NEHA:** पर ग़लत बता दिया तो? यहाँ ग़लती की जगह नहीं।
9. **BOTZA:** जो एस-ओ-पी में लिखा है, वही बताता हूँ। जो नहीं लिखा, वो बनाता नहीं।
10. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
11. **NEHA:** रात के तीन बजे हैं… हाथ अब नहीं काँप रहे। अगला पेशेंट?

## ElevenLabs: Voice 1 · NEHA
```
रात के तीन बजे हैं… और मेरे हाथ काँप रहे हैं।

तीसरा दिन, और याद नहीं -- सैंपल के लेबल पर क्या-क्या लिखना है?

सीनियर सिस्टर इमरजेंसी में। डॉक्टर को जगाऊँ? डाँट पक्की।

फ़ोन उठाया… कॉल किसे करूँ?

पर ग़लत बता दिया तो? यहाँ ग़लती की जगह नहीं।

रात के तीन बजे हैं… हाथ अब नहीं काँप रहे। अगला पेशेंट?
```

## ElevenLabs: Voice 2 · BOTZA
```
कॉल नहीं, बस टाइप करो, नेहा। बॉटज़ा जाग रहा है।

हॉस्पिटल की सारी एस-ओ-पी पढ़कर बैठा हूँ -- स्टाफ़ के प्राइवेट लिंक पर।

"लेबल पर क्या लिखें?" -- ये रहे स्टेप्स, सीधे एस-ओ-पी से।

जो एस-ओ-पी में लिखा है, वही बताता हूँ। जो नहीं लिखा, वो बनाता नहीं।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "हाथ काँप रहे हैं" (why? what's happening at 3 am?)
  - Intensifier: the senior is in an emergency, and waking the doctor means a scolding
  - Head Fake: she picks up the phone to call someone, but nobody needs to be called; she types into the staff link instead
  - Re-hook: "पर ग़लत बता दिया तो?"
  - Loop-back: same 3 am, hands steady now
- **On-screen text:**
  - "3:00 AM · वार्ड नंबर चार"
  - staff chat: "लेबल पर क्या लिखें?" → steps from the SOP
  - a private link card: "Staff SOP Help · सिर्फ़ स्टाफ़ के लिए"
- **Voice settings:** NEHA stability ~35% (tense → calm) · BOTZA ~50% (warm, steady)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 122 · **~44 s**
