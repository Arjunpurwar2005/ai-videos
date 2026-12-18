# Day 26 · STORY · Real-estate builder
**Title:** Sample flat ka video
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** frustration → pride · **Feature:** public chatbot + video answer

Rohan builder ki sales team mein hai. Delhi wale buyer roz poochhte hain "sample flat dikha doge?", boss ko deal isi hafte chahiye, aur madam ne bol diya: kitchen dekhe bina token nahi. Par flat uthakar Delhi kaun le jaaye?

## Dialogue (play order)
1. **ROHAN:** "हम दिल्ली में हैं… सैंपल फ़्लैट दिखा दोगे?" -- आज का तीसरा कॉल।
2. **ROHAN:** बाक़ी दिन वही कॉपी-पेस्ट -- "कारपेट एरिया?", "क्लबहाउस?", "पज़ेशन कब?"
3. **ROHAN:** और बॉस का ऑर्डर -- "दिल्ली वाली डील, इसी हफ़्ते!"
4. **ROHAN:** अब फ़्लैट उठाकर दिल्ली तो नहीं ले जा सकता!
5. **BOTZA:** ले जाना नहीं, दिखाना है। मैं बॉटज़ा, आपकी प्रोजेक्ट वेबसाइट पर।
6. **BOTZA:** टीम ने सैंपल फ़्लैट का वॉकथ्रू वीडियो जोड़ा है -- पूछते ही मैं वही दिखाता हूँ।
7. **ROHAN:** पर उनकी मैडम अड़ी हैं -- "किचन देखे बिना, टोकन नहीं!"
8. **BOTZA:** तो किचन का वीडियो भी जोड़ दो। "किचन दिखाओ" आते ही, वही क्लिप।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **ROHAN:** अब मैं पूछता हूँ -- "सैंपल फ़्लैट दिखा दूँ?"… दिल्ली से जवाब आता है, "देख लिया, कल आ रहे हैं!"

## ElevenLabs: Voice 1 · ROHAN
```
"हम दिल्ली में हैं… सैंपल फ़्लैट दिखा दोगे?" -- आज का तीसरा कॉल।

बाक़ी दिन वही कॉपी-पेस्ट -- "कारपेट एरिया?", "क्लबहाउस?", "पज़ेशन कब?"

और बॉस का ऑर्डर -- "दिल्ली वाली डील, इसी हफ़्ते!"

अब फ़्लैट उठाकर दिल्ली तो नहीं ले जा सकता!

पर उनकी मैडम अड़ी हैं -- "किचन देखे बिना, टोकन नहीं!"

अब मैं पूछता हूँ -- "सैंपल फ़्लैट दिखा दूँ?"… दिल्ली से जवाब आता है, "देख लिया, कल आ रहे हैं!"
```

## ElevenLabs: Voice 2 · BOTZA
```
ले जाना नहीं, दिखाना है। मैं बॉटज़ा, आपकी प्रोजेक्ट वेबसाइट पर।

टीम ने सैंपल फ़्लैट का वॉकथ्रू वीडियो जोड़ा है -- पूछते ही मैं वही दिखाता हूँ।

तो किचन का वीडियो भी जोड़ दो। "किचन दिखाओ" आते ही, वही क्लिप।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: a Delhi buyer's raw question, mid-call: "सैंपल फ़्लैट दिखा दोगे?" (hook seed #20 moved into a live moment)
  - Intensifier: the same copy-paste all day, and the boss wants the Delhi deal this week
  - Head Fake: "can't carry a flat to Delhi" (no need, the video goes instead)
  - Re-hook: the buyer's wife: "किचन देखे बिना, टोकन नहीं!" (a person and a pressure)
  - Loop-back: reversed speaker: now Rohan offers to show the flat, and Delhi says "देख लिया, कल आ रहे हैं!"
- **On-screen text:**
  - incoming call: "दिल्ली · सैंपल फ़्लैट दिखा दोगे?" (3rd today)
  - a video bubble: "सैंपल फ़्लैट वॉकथ्रू ▶" then "किचन ▶"
  - "Delhi → Site Visit ✅"
- **Voice settings:** ROHAN stability ~36% (fed up → proud) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 124 · **~45 s**
