# Day 34 · STORY · NGO
**Title:** Volunteer kaise banein?
**Voice 1:** NEHA · **Voice 2:** BOTZA · **Emotion:** warmth · **Feature:** public chatbot + Hindi/Hinglish

Neha ek NGO chalati hai. Har hafte 200 emails, sab mein ek hi sawaal: volunteer kaise banein? Udhar bachche class mein didi ka intezaar kar rahe hain. Par NGO toh dil se chalti hai… bot se kaise?

## Dialogue (play order)
1. **NEHA:** मुझे छुट्टी चाहिए… काम से नहीं, अपने इनबॉक्स से।
2. **NEHA:** हर हफ़्ते दो सौ ईमेल -- "वॉलंटियर कैसे बनें?", "कौन-से डॉक्यूमेंट्स?", "वीकेंड पर आ सकते हैं?"
3. **NEHA:** और उधर बच्चे क्लास में बैठे, दीदी का इंतज़ार कर रहे हैं।
4. **NEHA:** पर बॉट? एन-जी-ओ दिल से चलती है… मशीन से नहीं।
5. **BOTZA:** दिल से ही तो लिख रहे हैं, नेहा -- "मदद कैसे करूँ?" उन्हें इंतज़ार क्यों? मैं बॉटज़ा।
6. **BOTZA:** वॉलंटियर गाइड दो -- बाक़ी दो सौ ईमेल मेरे।
7. **NEHA:** पर आधे लोग हिंदी में लिखते हैं, आधे हिंग्लिश में!
8. **BOTZA:** कोई बात नहीं। मैं हिंदी, इंग्लिश और हिंग्लिश, तीनों में जवाब देता हूँ।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **NEHA:** छुट्टी मिल गई… इनबॉक्स से। अब वो वक़्त, बच्चों के नाम।

## ElevenLabs: Voice 1 · NEHA
```
मुझे छुट्टी चाहिए… काम से नहीं, अपने इनबॉक्स से।

हर हफ़्ते दो सौ ईमेल -- "वॉलंटियर कैसे बनें?", "कौन-से डॉक्यूमेंट्स?", "वीकेंड पर आ सकते हैं?"

और उधर बच्चे क्लास में बैठे, दीदी का इंतज़ार कर रहे हैं।

पर बॉट? एन-जी-ओ दिल से चलती है… मशीन से नहीं।

पर आधे लोग हिंदी में लिखते हैं, आधे हिंग्लिश में!

छुट्टी मिल गई… इनबॉक्स से। अब वो वक़्त, बच्चों के नाम।
```

## ElevenLabs: Voice 2 · BOTZA
```
दिल से ही तो लिख रहे हैं, नेहा -- "मदद कैसे करूँ?" उन्हें इंतज़ार क्यों? मैं बॉटज़ा।

वॉलंटियर गाइड दो -- बाक़ी दो सौ ईमेल मेरे।

कोई बात नहीं। मैं हिंदी, इंग्लिश और हिंग्लिश, तीनों में जवाब देता हूँ।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "छुट्टी चाहिए… काम से नहीं, इनबॉक्स से" (adapted from hook seed #30)
  - Intensifier: 200 emails a week while the children wait (closed by "बाक़ी दो सौ ईमेल मेरे")
  - Head Fake: "एन-जी-ओ दिल से चलती है, मशीन से नहीं". Botza flips it with a question back: the volunteers write from the heart too, so why make them wait?
  - Re-hook: "आधे लोग हिंदी में, आधे हिंग्लिश में!"
  - Loop-back: the leave she wanted, from the inbox, and the time goes to the children
- **On-screen text:**
  - inbox: "200 · वॉलंटियर कैसे बनें?"
  - website chat in Hindi: "वॉलंटियर बनने के लिए क्या चाहिए?" → instant answer
  - "अब वो वक़्त, बच्चों के नाम"
- **Voice settings:** NEHA stability ~40% (tired, soft, warm) · BOTZA ~50% (gentle)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 121 · **~44 s**
