# Day 16 · STORY · College (parent)
**Title:** Papa ka hostel sawaal
**Voice 1:** PRIYA · **Voice 2:** BOTZA · **Emotion:** family warmth · **Feature:** public chatbot in Hindi + video answer

Priya ke papa chhote shehar se hain. Girls' hostel ke rules pe unke sawaal khatam hi nahi hote, par college ko teesri baar call karne mein sharmate hain. Phir raat 2 baje papa online dikhte hain… kisse baat kar rahe hain?

## Dialogue (play order)
1. **PRIYA:** पापा का "बस एक आख़िरी सवाल"… कभी आख़िरी नहीं होता।
2. **PRIYA:** "गेट कितने बजे बंद?", "मेस की टाइमिंग?", "गेस्ट आ सकते हैं?"
3. **PRIYA:** दो बार फ़ोन कर चुके… तीसरी बार बोले, "रहने दे, वो क्या सोचेंगे।"
4. **PRIYA:** रात दो बजे पापा ऑनलाइन… किससे बात कर रहे हैं?!
5. **BOTZA:** मुझसे! मैं बॉटज़ा, कॉलेज की वेबसाइट वाला। मुझसे कैसी शर्म?
6. **BOTZA:** पापा जी हिंदी में पूछें, जवाब हिंदी में -- कॉलेज के अपने हॉस्टल रूल्स से।
7. **PRIYA:** पर पापा को पढ़ना नहीं… आँखों से देखना है।
8. **BOTZA:** इसीलिए कॉलेज ने हॉस्टल का वीडियो जोड़ा है। सवाल आया, वीडियो चला।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **PRIYA:** सुबह पापा का मेसेज -- "सब देख लिया। बस एक आख़िरी सवाल… खाना टाइम पे खाएगी ना?"

## ElevenLabs: Voice 1 · PRIYA
```
पापा का "बस एक आख़िरी सवाल"… कभी आख़िरी नहीं होता।

"गेट कितने बजे बंद?", "मेस की टाइमिंग?", "गेस्ट आ सकते हैं?"

दो बार फ़ोन कर चुके… तीसरी बार बोले, "रहने दे, वो क्या सोचेंगे।"

रात दो बजे पापा ऑनलाइन… किससे बात कर रहे हैं?!

पर पापा को पढ़ना नहीं… आँखों से देखना है।

सुबह पापा का मेसेज -- "सब देख लिया। बस एक आख़िरी सवाल… खाना टाइम पे खाएगी ना?"
```

## ElevenLabs: Voice 2 · BOTZA
```
मुझसे! मैं बॉटज़ा, कॉलेज की वेबसाइट वाला। मुझसे कैसी शर्म?

पापा जी हिंदी में पूछें, जवाब हिंदी में -- कॉलेज के अपने हॉस्टल रूल्स से।

इसीलिए कॉलेज ने हॉस्टल का वीडियो जोड़ा है। सवाल आया, वीडियो चला।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "बस एक आख़िरी सवाल" that is never the last (hook seed #21)
  - Intensifier: Papa is too shy to call the college a third time, so the worry stays
  - Head Fake: Papa online at 2 AM, chatting with someone… it's the college's bot
  - Re-hook: "पर पापा को देखना है" (can a chatbot show the hostel?)
  - Loop-back: the "last question" returns, and this time it's for Priya, not the college
- **On-screen text:**
  - "2:07 AM · पापा online"
  - the college site chat in Hindi: "गेट कितने बजे बंद होता है?" → instant answer
  - a video bubble: "हॉस्टल टूर ▶"
- **Voice settings:** PRIYA stability ~38% (fond, teasing → emotional) · BOTZA ~50% (warm, respectful)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 122 · **~44 s**
