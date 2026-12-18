# Day 12 · STORY · Startup HR
**Title:** Kabir chhutti pe hai
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** stress → relief · **Feature:** internal chatbot (shared private link)

Kabir startup ka HR hai, aur saal mein pehli baar trek pe gaya hai. Pahad, barf… aur phone pe leave policy, holiday list, reimbursement form ke sawaal. Network jaane wala hai. Team ka kya hoga?

## Dialogue (play order)
1. **KABIR:** बारह हज़ार फ़ीट पर हूँ, सामने बर्फ़… और फ़ोन पर एच-आर की शिफ़्ट चालू।
2. **KABIR:** "सिक लीव कितनी?", "हॉलिडे लिस्ट कहाँ?", "रिइम्बर्समेंट का फ़ॉर्म?"
3. **KABIR:** छुट्टी मेरी… सवाल पूरी कंपनी के।
4. **KABIR:** नेटवर्क का एक डंडा बचा है… गया, तो टीम अटक जाएगी!
5. **BOTZA:** एक डंडा? काफ़ी है, कबीर। मैं बॉटज़ा।
6. **BOTZA:** पॉलिसी की पीडीएफ़्स डालो, "क्रिएट बॉट" -- नेटवर्क जाने से पहले!
7. **BOTZA:** टीम को एक प्राइवेट लिंक -- ना पोर्टल, ना आपका फ़ोन।
8. **KABIR:** पर टीम अपने स्टाइल में पूछती है -- "बुख़ार है, छुट्टी मिलेगी?"
9. **BOTZA:** तो पूछे। हिंदी, इंग्लिश या हिंग्लिश -- जवाब लीव पॉलिसी से ही।
10. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
11. **KABIR:** बारह हज़ार फ़ीट पर हूँ, सामने बर्फ़… और फ़ोन? साइलेंट। सिर्फ़ पहाड़ बोल रहे हैं।

## ElevenLabs: Voice 1 · KABIR
```
बारह हज़ार फ़ीट पर हूँ, सामने बर्फ़… और फ़ोन पर एच-आर की शिफ़्ट चालू।

"सिक लीव कितनी?", "हॉलिडे लिस्ट कहाँ?", "रिइम्बर्समेंट का फ़ॉर्म?"

छुट्टी मेरी… सवाल पूरी कंपनी के।

नेटवर्क का एक डंडा बचा है… गया, तो टीम अटक जाएगी!

पर टीम अपने स्टाइल में पूछती है -- "बुख़ार है, छुट्टी मिलेगी?"

बारह हज़ार फ़ीट पर हूँ, सामने बर्फ़… और फ़ोन? साइलेंट। सिर्फ़ पहाड़ बोल रहे हैं।
```

## ElevenLabs: Voice 2 · BOTZA
```
एक डंडा? काफ़ी है, कबीर। मैं बॉटज़ा।

पॉलिसी की पीडीएफ़्स डालो, "क्रिएट बॉट" -- नेटवर्क जाने से पहले!

टीम को एक प्राइवेट लिंक -- ना पोर्टल, ना आपका फ़ोन।

तो पूछे। हिंदी, इंग्लिश या हिंग्लिश -- जवाब लीव पॉलिसी से ही।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "बारह हज़ार फ़ीट… एच-आर की शिफ़्ट चालू" (adapted from hook seed #8: a holiday that feels like a shift)
  - Intensifier: one bar of network left, and the whole team will be stuck
  - Head Fake: one bar is enough; setup becomes a race against the network, and the questions move to a private link
  - Re-hook: "बुख़ार है, छुट्टी मिलेगी?" (will it understand how people really ask?)
  - Loop-back: same mountain, same snow, but the phone is silent
- **On-screen text:**
  - "📍 12,000 ft · 🔔 23 नोटिफ़िकेशन · 📶 1 बार"
  - private link card: "Team HR Help · सिर्फ़ टीम के लिए"
  - chat bubble: "बुख़ार है, छुट्टी मिलेगी?" → answer from the leave policy
- **Voice settings:** KABIR stability ~35% (stressed, breathless → calm) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 121 · **~44 s**
