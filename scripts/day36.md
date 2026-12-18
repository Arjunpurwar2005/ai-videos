# Day 36 · STORY · Restaurant
**Title:** Jain food milega?
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** chaos → calm · **Feature:** public chatbot (menu) + follow-ups

Rohan ka restaurant Saturday raat full hai, aur phone pe "Jain khana milega?", "party room mein DJ?", "parking hai?" Udhar daal jal gayi. Rohan socha ek banda sirf phone ke liye rakh le… par jo aaya, woh banda nahi tha.

## Dialogue (play order)
1. **ROHAN:** मेरे रेस्टोरेंट का फ़ोन… दरवाज़े से ज़्यादा बजता है।
2. **ROHAN:** शनिवार, रात साढ़े आठ, हर टेबल फ़ुल -- और फ़ोन पर "जैन खाना मिलेगा?"
3. **ROHAN:** फिर "पार्टी रूम में डीजे अलाउड है?", "पार्किंग है?"… उधर दाल जल गई!
4. **ROHAN:** बस, अब सिर्फ़ फ़ोन उठाने के लिए एक बंदा रखता हूँ।
5. **BOTZA:** देखिए -- "जैन खाना मिलेगा?"… हाँ, मेन्यू में पूरा जैन सेक्शन है। मैं बॉटज़ा, आपकी वेबसाइट पर।
6. **BOTZA:** बस मेन्यू और पार्टी रूम के रूल्स मुझे दे दो। आप दाल संभालिए, मेहमानों के सवाल मैं।
7. **ROHAN:** पर कोई पूछे, "जैन में पनीर वाला कुछ?"
8. **BOTZA:** मेन्यू से छाँटकर, जैन वाले पनीर ही बताऊँगा।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **ROHAN:** रेस्टोरेंट का फ़ोन अब कम बजता है… और दरवाज़ा? रुकता ही नहीं!

## ElevenLabs: Voice 1 · ROHAN
```
मेरे रेस्टोरेंट का फ़ोन… दरवाज़े से ज़्यादा बजता है।

शनिवार, रात साढ़े आठ, हर टेबल फ़ुल -- और फ़ोन पर "जैन खाना मिलेगा?"

फिर "पार्टी रूम में डीजे अलाउड है?", "पार्किंग है?"… उधर दाल जल गई!

बस, अब सिर्फ़ फ़ोन उठाने के लिए एक बंदा रखता हूँ।

पर कोई पूछे, "जैन में पनीर वाला कुछ?"

रेस्टोरेंट का फ़ोन अब कम बजता है… और दरवाज़ा? रुकता ही नहीं!
```

## ElevenLabs: Voice 2 · BOTZA
```
देखिए -- "जैन खाना मिलेगा?"… हाँ, मेन्यू में पूरा जैन सेक्शन है। मैं बॉटज़ा, आपकी वेबसाइट पर।

बस मेन्यू और पार्टी रूम के रूल्स मुझे दे दो। आप दाल संभालिए, मेहमानों के सवाल मैं।

मेन्यू से छाँटकर, जैन वाले पनीर ही बताऊँगा।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "फ़ोन दरवाज़े से ज़्यादा बजता है" (adapted from hook seed #36)
  - Intensifier: Saturday rush, three questions in a row, and the dal burns
  - Head Fake: Rohan plans to hire a phone guy. What arrives isn't a guy: Botza shows up by answering the Jain question first, then names himself.
  - Re-hook: a specific follow-up from the menu: "जैन में पनीर वाला कुछ?"
  - Loop-back: the phone and the door swap places
- **On-screen text:**
  - "शनिवार 8:30 PM · जैन खाना मिलेगा?"
  - website chat: "जैन में पनीर वाला कुछ?" → only the Jain paneer dishes from the menu
  - "फ़ोन कम… दरवाज़ा ज़्यादा"
- **Voice settings:** ROHAN stability ~35% (frantic → calm) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 124 · **~45 s**
