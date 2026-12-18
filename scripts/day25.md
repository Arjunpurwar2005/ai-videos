# Day 25 · STORY · CA firm
**Title:** Tax season ka toofan
**Voice 1:** PRIYA · **Voice 2:** BOTZA · **Emotion:** overwhelm → comedy · **Feature:** public chatbot + follow-ups

Priya ek CA ki assistant hai. Tax season mein do phone, dono pe ek hi sawaal: ITR ke liye kaun-se documents? Phir cabin se Sir bulaate hain… aur unka sawaal sunke Priya hans padti hai.

## Dialogue (play order)
1. **PRIYA:** "हाँ जी, फ़ॉर्म सोलह, पैन… एक मिनट होल्ड --" "हाँ जी, आप भी? फ़ॉर्म सोलह, पैन…"
2. **PRIYA:** टैक्स सीज़न, सौ क्लाइंट्स, एक सवाल -- "आई-टी-आर के लिए कौन-से डॉक्यूमेंट्स?"
3. **PRIYA:** और अब केबिन से सर की आवाज़ -- "प्रिया, ज़रा इधर आना…"
4. **BOTZA:** जाने से पहले, प्रिया -- बॉटज़ा का सवाल। ये लिस्ट कहीं लिखी है?
5. **PRIYA:** हाँ, फ़र्म की चेकलिस्ट… पीडीएफ़ में पड़ी है।
6. **BOTZA:** वही मुझे दे दो। वेबसाइट पर हर क्लाइंट को लिस्ट मैं दूँगा, आधी रात भी।
7. **PRIYA:** और "सैलरी भी है, दुकान भी है" जैसे फ़ॉलो-अप?
8. **BOTZA:** वो भी -- उसी चेकलिस्ट से, उसके केस वाला हिस्सा।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **PRIYA:** केबिन में गई… सर बोले, "आई-टी-आर में कौन-से डॉक्यूमेंट्स लगते हैं?" मैंने कहा, "हाँ जी… वेबसाइट खोलिए।"

## ElevenLabs: Voice 1 · PRIYA
```
"हाँ जी, फ़ॉर्म सोलह, पैन… एक मिनट होल्ड --" "हाँ जी, आप भी? फ़ॉर्म सोलह, पैन…"

टैक्स सीज़न, सौ क्लाइंट्स, एक सवाल -- "आई-टी-आर के लिए कौन-से डॉक्यूमेंट्स?"

और अब केबिन से सर की आवाज़ -- "प्रिया, ज़रा इधर आना…"

हाँ, फ़र्म की चेकलिस्ट… पीडीएफ़ में पड़ी है।

और "सैलरी भी है, दुकान भी है" जैसे फ़ॉलो-अप?

केबिन में गई… सर बोले, "आई-टी-आर में कौन-से डॉक्यूमेंट्स लगते हैं?" मैंने कहा, "हाँ जी… वेबसाइट खोलिए।"
```

## ElevenLabs: Voice 2 · BOTZA
```
जाने से पहले, प्रिया -- बॉटज़ा का सवाल। ये लिस्ट कहीं लिखी है?

वही मुझे दे दो। वेबसाइट पर हर क्लाइंट को लिस्ट मैं दूँगा, आधी रात भी।

वो भी -- उसी चेकलिस्ट से, उसके केस वाला हिस्सा।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: a raw mid-moment: one call on hold, a second caller with the same question, the same list recited twice in one breath
  - Intensifier: 100 clients, one question, and now Sir is calling her into the cabin
  - Head Fake: the boss calls her in (trouble?), and he asks the same ITR question
  - Re-hook: "फ़ॉलो-अप?" (salary plus a shop)
  - Loop-back: "हाँ जी…" returns, this time to the boss, and the website answers it
- **On-screen text:**
  - two phones, one on each ear: "होल्ड ⏸️ · होल्ड ⏸️"
  - chat: "सैलरी भी है, दुकान भी" → the matching checklist
  - Sir at his desk: "प्रिया, ITR में कौन-से डॉक्यूमेंट्स?" 😅
- **Voice settings:** PRIYA stability ~36% (frazzled → amused) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 124 · **~45 s**
