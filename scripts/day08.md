# Day 08 · STORY · Banquet hall
**Title:** Mummy ka teesra call
**Voice 1:** PRIYA · **Voice 2:** BOTZA · **Emotion:** family warmth · **Feature:** public chatbot + follow-ups (Hindi)

Priya ke bhai ki shaadi hai. Mummy banquet hall ko do baar call kar chuki hain, teesri baar sharm aa rahi hai, par sawaal abhi baaki hain. Phone uthaya… aur kaat diya. Ab kya?

## Dialogue (play order)
1. **PRIYA:** मम्मी ने फ़ोन उठाया, नंबर मिलाया… और फिर काट दिया।
2. **PRIYA:** बोलीं, "तीसरी बार कैसे पूछूँ? हॉल वाले क्या सोचेंगे?"
3. **PRIYA:** और सवाल ख़त्म ही नहीं -- "कितने मेहमान आ सकते हैं?", "डेकोरेशन पैकेज में है?"
4. **PRIYA:** भाई की शादी है… और मम्मी शर्म से चुप।
5. **BOTZA:** मम्मी जी से कहिए, हॉल की वेबसाइट पर बॉटज़ा है -- जितनी बार चाहें, पूछें।
6. **BOTZA:** हॉल की पैकेज पीडीएफ़ से जवाब देता हूँ -- और हिंदी में भी।
7. **PRIYA:** पर वो एक के बाद एक पूछेंगी… पिछला सवाल याद रहेगा?
8. **BOTZA:** बिलकुल। "और खाने में?", "और पार्किंग?" -- हर अगला सवाल, उसी बात से जोड़कर।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **PRIYA:** मम्मी ने फिर फ़ोन उठाया… इस बार मौसी को -- "हॉल फ़ाइनल!"

## ElevenLabs: Voice 1 · PRIYA
```
मम्मी ने फ़ोन उठाया, नंबर मिलाया… और फिर काट दिया।

बोलीं, "तीसरी बार कैसे पूछूँ? हॉल वाले क्या सोचेंगे?"

और सवाल ख़त्म ही नहीं -- "कितने मेहमान आ सकते हैं?", "डेकोरेशन पैकेज में है?"

भाई की शादी है… और मम्मी शर्म से चुप।

पर वो एक के बाद एक पूछेंगी… पिछला सवाल याद रहेगा?

मम्मी ने फिर फ़ोन उठाया… इस बार मौसी को -- "हॉल फ़ाइनल!"
```

## ElevenLabs: Voice 2 · BOTZA
```
मम्मी जी से कहिए, हॉल की वेबसाइट पर बॉटज़ा है -- जितनी बार चाहें, पूछें।

हॉल की पैकेज पीडीएफ़ से जवाब देता हूँ -- और हिंदी में भी।

बिलकुल। "और खाने में?", "और पार्किंग?" -- हर अगला सवाल, उसी बात से जोड़कर।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "नंबर मिलाया… और फिर काट दिया" (why?)
  - Intensifier: it's the third call, and the questions keep coming
  - Head Fake: will Mummy ever ask? She doesn't call at all; she types to the hall's bot
  - Re-hook: "पिछला सवाल याद रहेगा?"
  - Loop-back: Mummy picks up the phone again, this time to tell Mausi the hall is final
- **On-screen text:**
  - phone screen: "Shubh Banquet ☎ · Call cancelled" (fictional hall)
  - chat in Hindi: "कितने मेहमान?" → "और खाने में?" → "और पार्किंग?" (each answered)
  - "हॉल फ़ाइनल! 🎉"
- **Voice settings:** PRIYA stability ~40% (affectionate, amused) · BOTZA ~50% (gentle, respectful)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 120 · **~44 s**
