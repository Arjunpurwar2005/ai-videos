# Day 30 · STORY · Insurance agent
**Title:** Claim ke documents?
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** exhausted → relief · **Feature:** public chatbot + dashboard

Rohan insurance agent hai. Naye client ke saath badi meeting chal rahi hai, aur jeb mein phone saatvi baar kaanpta hai: "claim ke liye kya chahiye?", jabki list website ki PDF mein padi hai. Jawab na de toh client doosre agent ke paas. Meeting ke baad phone mein saat messages… is baar kya likha hai?

## Dialogue (play order)
1. **ROHAN:** क्लाइंट मीटिंग में हूँ… जेब में फ़ोन, सातवीं बार काँपा।
2. **ROHAN:** हर बार वही -- "क्लेम के लिए क्या-क्या चाहिए?" लिस्ट तो वेबसाइट की पीडीएफ़ में है!
3. **ROHAN:** जवाब न दूँ… तो क्लाइंट दूसरे एजेंट के पास!
4. **BOTZA:** पॉलिसी कॉपी, क्लेम फ़ॉर्म, अस्पताल के बिल… -- ये रही लिस्ट। मैं बॉटज़ा, आपकी वेबसाइट पर।
5. **BOTZA:** क्लेम की पीडीएफ़ मुझे दे दो। मीटिंग आप संभालो, चेकलिस्ट मैं दूँगा।
6. **ROHAN:** पर पता कैसे चलेगा, लोग असल में क्या पूछ रहे हैं?
7. **BOTZA:** डैशबोर्ड खोलो -- कितने मेसेज आए, सबसे ज़्यादा क्या पूछा गया।
8. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
9. **ROHAN:** मीटिंग ख़त्म, डरते-डरते फ़ोन खोला… फिर सात मेसेज!
10. **ROHAN:** फ़ोन फिर सात बार काँपा… पर सातों में बस -- "थैंक यू, पूरी लिस्ट मिल गई!"

## ElevenLabs: Voice 1 · ROHAN
```
क्लाइंट मीटिंग में हूँ… जेब में फ़ोन, सातवीं बार काँपा।

हर बार वही -- "क्लेम के लिए क्या-क्या चाहिए?" लिस्ट तो वेबसाइट की पीडीएफ़ में है!

जवाब न दूँ… तो क्लाइंट दूसरे एजेंट के पास!

पर पता कैसे चलेगा, लोग असल में क्या पूछ रहे हैं?

मीटिंग ख़त्म, डरते-डरते फ़ोन खोला… फिर सात मेसेज!

फ़ोन फिर सात बार काँपा… पर सातों में बस -- "थैंक यू, पूरी लिस्ट मिल गई!"
```

## ElevenLabs: Voice 2 · BOTZA
```
पॉलिसी कॉपी, क्लेम फ़ॉर्म, अस्पताल के बिल… -- ये रही लिस्ट। मैं बॉटज़ा, आपकी वेबसाइट पर।

क्लेम की पीडीएफ़ मुझे दे दो। मीटिंग आप संभालो, चेकलिस्ट मैं दूँगा।

डैशबोर्ड खोलो -- कितने मेसेज आए, सबसे ज़्यादा क्या पूछा गया।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: mid-meeting, the phone buzzes in his pocket for the seventh time (adapted from hook seed #31, moved from night to daytime)
  - Intensifier: the answer already sits in an unopened PDF, and if he doesn't reply, the client goes to another agent
  - Head Fake: seven messages again after the meeting. More work? No, seven thank-yous.
  - Re-hook: "पता कैसे चलेगा, लोग असल में क्या पूछ रहे हैं?" (answered with the dashboard, not another "what if it isn't in the PDF?")
  - Loop-back: the phone buzzed seven times again, and this time every buzz is a thank-you
- **On-screen text:**
  - "मीटिंग में · 📳 (7) क्लेम के लिए क्या-क्या चाहिए?"
  - website chat: the claim-document checklist appears instantly
  - dashboard: "आज के मेसेज · सबसे ज़्यादा पूछा: क्लेम डॉक्यूमेंट्स"
  - "थैंक यू, पूरी लिस्ट मिल गई!" × 7
- **Voice settings:** ROHAN stability ~35% (drained → relieved) · BOTZA ~50% (calm, reassuring)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 122 · **~44 s**
