# Day 39 · STORY · Car service centre
**Title:** Pehli service free hai?
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** comedy · **Feature:** public chatbot + dashboard

Kabir service centre ka sabse achha advisor hai, aur din bhar ek hi sawaal ka jawab deta hai: "pehli service free hai?" Botza pehle jawab deta hai, phir naam batata hai, aur dashboard pe ek cliffhanger chhodta hai. Phir phone bajta hai… aur is baar customer ghar ka hai.

## Dialogue (play order)
1. **KABIR:** सर्विस सेंटर का सबसे अच्छा एडवाइज़र… दिन भर एक ही जवाब देता है। वो मैं हूँ।
2. **KABIR:** "पहली सर्विस फ़्री है?", "वारंटी में क्या कवर है?" -- काउंटर पर भी, फ़ोन पर भी।
3. **KABIR:** और असली कस्टमर… लाइन में खड़ा है।
4. **BOTZA:** "पहली सर्विस फ़्री?" -- पॉलिसी कहती है, हाँ। ऐसे, कबीर… मैं बॉटज़ा, वेबसाइट पर।
5. **BOTZA:** वारंटी की पीडीएफ़ मुझे दो… आप लाइन वाले कस्टमर को देखो।
6. **KABIR:** पर लोग सबसे ज़्यादा पूछते क्या हैं?
7. **BOTZA:** डैशबोर्ड खोलो… टॉप सवाल देखकर हँसी आएगी।
8. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
9. **KABIR:** डैशबोर्ड पर नंबर वन, वही सवाल… तभी फ़ोन बजा। पापा -- "बेटा, पहली सर्विस फ़्री है न?"
10. **KABIR:** सबसे अच्छा एडवाइज़र अब जवाब नहीं, लिंक भेजता है… पापा को भी!

## ElevenLabs: Voice 1 · KABIR
```
सर्विस सेंटर का सबसे अच्छा एडवाइज़र… दिन भर एक ही जवाब देता है। वो मैं हूँ।

"पहली सर्विस फ़्री है?", "वारंटी में क्या कवर है?" -- काउंटर पर भी, फ़ोन पर भी।

और असली कस्टमर… लाइन में खड़ा है।

पर लोग सबसे ज़्यादा पूछते क्या हैं?

डैशबोर्ड पर नंबर वन, वही सवाल… तभी फ़ोन बजा। पापा -- "बेटा, पहली सर्विस फ़्री है न?"

सबसे अच्छा एडवाइज़र अब जवाब नहीं, लिंक भेजता है… पापा को भी!
```

## ElevenLabs: Voice 2 · BOTZA
```
"पहली सर्विस फ़्री?" -- पॉलिसी कहती है, हाँ। ऐसे, कबीर… मैं बॉटज़ा, वेबसाइट पर।

वारंटी की पीडीएफ़ मुझे दो… आप लाइन वाले कस्टमर को देखो।

डैशबोर्ड खोलो… टॉप सवाल देखकर हँसी आएगी।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "सबसे अच्छा एडवाइज़र… वो मैं हूँ" (adapted from hook seed #33)
  - Intensifier: the real customer waits in line while the same three questions repeat
  - Head Fake: the dashboard's number-one question… then the phone rings, and it's Papa asking it
  - Re-hook: "लोग सबसे ज़्यादा पूछते क्या हैं?" → cliffhanger "टॉप सवाल देखकर हँसी आएगी" (pays off at line 9)
  - Entry: Botza answers the question first, then names himself (no handover line); setup compressed into "पीडीएफ़ मुझे दो… आप कस्टमर को देखो"
  - Loop-back: "सबसे अच्छा एडवाइज़र" returns, now sending the link, even to Papa
- **On-screen text:**
  - counter scene: "पहली सर्विस फ़्री है?" × 3 speech bubbles
  - dashboard: "Top question #1 · पहली सर्विस फ़्री है?"
  - phone screen: "Papa calling…"
- **Voice settings:** KABIR stability ~35% (dry, comic) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 121 · **~44 s**
