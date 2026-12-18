# Day 09 · STORY · Furniture store
**Title:** Sawaal pe sawaal
**Voice 1:** NEHA · **Voice 2:** BOTZA · **Emotion:** comedy · **Feature:** public chatbot + follow-ups in one chat

Neha ka "quick question" kabhi quick nahi hota. Size, fabric, delivery, EMI policy… pichli baar salesman lunch ke bahaane bhaag gaya. Ab website ka bot saamne hai. Ye kitne sawaal jhelega?

## Dialogue (play order)
1. **NEHA:** मेरा "क्विक क्वेश्चन" बीस मिनट चलता है… दुकानदार मुझे पहचानते हैं।
2. **NEHA:** सोफ़े का साइज़? फ़ैब्रिक? डिलीवरी कितने दिन में? ई-एम-आई की पॉलिसी?
3. **NEHA:** सेल्समैन बोला, "मैडम, लंच के बाद?" -- और फिर कभी नहीं।
4. **NEHA:** अब वेबसाइट का बॉट… ये भी दस सवाल में हारेगा।
5. **BOTZA:** दस? मैं बॉटज़ा हूँ, नेहा जी। गिनती शुरू करो।
6. **NEHA:** ठीक है… "ये फ़ैब्रिक धुल सकता है?"
7. **BOTZA:** स्टोर की केयर गाइड कहती है -- हाँ, कवर निकालकर। और?
8. **NEHA:** "और अगर सोफ़ा दरवाज़े से अंदर न गया तो?"
9. **BOTZA:** रिटर्न पॉलिसी भी बताता हूँ। एक चैट, जितने चाहे फ़ॉलो-अप।
10. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
11. **NEHA:** मेरा "क्विक क्वेश्चन" अब भी बीस मिनट चलता है… बस अब कोई लंच पर नहीं भागता।

## ElevenLabs: Voice 1 · NEHA
```
मेरा "क्विक क्वेश्चन" बीस मिनट चलता है… दुकानदार मुझे पहचानते हैं।

सोफ़े का साइज़? फ़ैब्रिक? डिलीवरी कितने दिन में? ई-एम-आई की पॉलिसी?

सेल्समैन बोला, "मैडम, लंच के बाद?" -- और फिर कभी नहीं।

अब वेबसाइट का बॉट… ये भी दस सवाल में हारेगा।

ठीक है… "ये फ़ैब्रिक धुल सकता है?"

"और अगर सोफ़ा दरवाज़े से अंदर न गया तो?"

मेरा "क्विक क्वेश्चन" अब भी बीस मिनट चलता है… बस अब कोई लंच पर नहीं भागता।
```

## ElevenLabs: Voice 2 · BOTZA
```
दस? मैं बॉटज़ा हूँ, नेहा जी। गिनती शुरू करो।

स्टोर की केयर गाइड कहती है -- हाँ, कवर निकालकर। और?

रिटर्न पॉलिसी भी बताता हूँ। एक चैट, जितने चाहे फ़ॉलो-अप।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "मेरा 'क्विक क्वेश्चन' बीस मिनट चलता है" (adapted from hook seed #3)
  - Intensifier: four questions in one breath, and the salesman who fled at lunch
  - Head Fake: she bets the bot will give up after ten questions; it dares her to start counting
  - Re-hook: "और अगर सोफ़ा दरवाज़े से अंदर न गया तो?"
  - Loop-back: the same twenty minutes, but nobody runs away now
- **On-screen text:**
  - an on-screen question counter from line 6, "सवाल 1… 2…", passing ten by line 9: "सवाल 11 ✓" (closes the "दस सवाल" bet)
  - chat bubble: "फ़ैब्रिक धुल सकता है?" → "हाँ, कवर निकालकर · केयर गाइड"
  - "एक चैट · जितने चाहे फ़ॉलो-अप"
- **Voice settings:** NEHA stability ~35% (rapid-fire, comic) · BOTZA ~50% (unbothered, cheerful)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 120 · **~44 s**
