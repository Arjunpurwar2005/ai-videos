# Day 21 · GENERAL · AI explainer (rule bots vs AI)
**Title:** Button wale bots se nafrat kyun?
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** rant → relief · **Feature:** topic: rule-based bots vs AI

Rohan ek "press 1, press 2" wale bot mein phas gaya hai. Uska sawaal kisi button mein hai hi nahi. Botza samjhata hai ki purane rule wale bot aur AI wale bot mein asli farq kya hai.

## Dialogue (play order)
1. **ROHAN:** "एक दबाइए, दो दबाइए…" भाई, मुझे बस एक सवाल पूछना है!
2. **ROHAN:** मेरा सवाल किसी बटन में नहीं… और बॉट बोलता है, "सॉरी, समझ नहीं आया।"
3. **ROHAN:** और फिर -- वापस मेन मेन्यू! तीसरी बार!
4. **BOTZA:** तीसरी बार? उफ़्फ़। रोहन, मैं बॉटज़ा -- ग़लती तुम्हारी नहीं, उस बॉट की बनावट की है।
5. **BOTZA:** पुराना बॉट टेप रिकॉर्डर जैसा है -- जो बटन में भरा, बस वही बजेगा।
6. **BOTZA:** ए-आई वाला बॉट डॉक्टर जैसा -- अपने शब्दों में बोलो, "पेट में कुछ अजीब", वो समझ जाता है।
7. **ROHAN:** और दूसरा सवाल… फिर मेन मेन्यू?
8. **BOTZA:** नहीं, अगला सवाल भी, बिना शुरू से शुरू किए। मैं भी ऐसे ही चलता हूँ -- सिर्फ़ आपकी वेबसाइट की जानकारी से।
9. **BOTZA:** फ़ॉलो करो, ऐसी और ए-आई की बातें, आसान भाषा में।
10. **ROHAN:** अगली बार कोई बॉट बोले "एक दबाइए"… मैं दबाऊँगा -- बैक बटन।

## ElevenLabs: Voice 1 · ROHAN
```
"एक दबाइए, दो दबाइए…" भाई, मुझे बस एक सवाल पूछना है!

मेरा सवाल किसी बटन में नहीं… और बॉट बोलता है, "सॉरी, समझ नहीं आया।"

और फिर -- वापस मेन मेन्यू! तीसरी बार!

और दूसरा सवाल… फिर मेन मेन्यू?

अगली बार कोई बॉट बोले "एक दबाइए"… मैं दबाऊँगा -- बैक बटन।
```

## ElevenLabs: Voice 2 · BOTZA
```
तीसरी बार? उफ़्फ़। रोहन, मैं बॉटज़ा -- ग़लती तुम्हारी नहीं, उस बॉट की बनावट की है।

पुराना बॉट टेप रिकॉर्डर जैसा है -- जो बटन में भरा, बस वही बजेगा।

ए-आई वाला बॉट डॉक्टर जैसा -- अपने शब्दों में बोलो, "पेट में कुछ अजीब", वो समझ जाता है।

नहीं, अगला सवाल भी, बिना शुरू से शुरू किए। मैं भी ऐसे ही चलता हूँ -- सिर्फ़ आपकी वेबसाइट की जानकारी से।

फ़ॉलो करो, ऐसी और ए-आई की बातें, आसान भाषा में।
```

## Notes
- **Loops:**
  - Hook: "एक दबाइए, दो दबाइए…" (everyone has been stuck here)
  - Intensifier: "सॉरी, समझ नहीं आया" and back to the main menu, a third time
  - Head Fake: Rohan blames all bots; the problem is the old rule-based type
  - Re-hook: "और दूसरा सवाल… फिर मेन मेन्यू?" (the line 3 rage comes back)
  - Loop-back: "एक दबाइए" returns, and he presses back
- **On-screen text:**
  - a menu bot: "1. Fees 2. Timings 3. Other" → "Sorry, I didn't understand"
  - split screen: "📼 रूल बॉट = बटन" vs "🧠 ए-आई बॉट = मतलब"
  - "अपने शब्दों में पूछो"
- **Voice settings:** ROHAN stability ~35% (ranting → relieved) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 125 · **~45 s**
