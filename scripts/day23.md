# Day 23 · STORY · Pet clinic
**Title:** Puppy ka pehla vaccine
**Voice 1:** NEHA · **Voice 2:** BOTZA · **Emotion:** panic → warmth · **Feature:** public chatbot (instant, no waiting)

Dopahar ka toofan: Neha ka naya puppy uski chappal chaba raha hai, office call chal rahi hai, aur use pehle vaccine ke baare mein kuch nahi pata. Clinic ka phone busy, Google pe 10 alag jawab… aur website ki chat? Wahan bhi line lagegi kya?

## Dialogue (play order)
1. **NEHA:** मेरा पपी मुझे ऐसे देख रहा है… जैसे मुझे सब पता हो।
2. **NEHA:** मुझे कुछ नहीं पता! पहला वैक्सीन कब? कितने हफ़्ते पर?
3. **NEHA:** वो चप्पल चबा रहा है, ऑफ़िस कॉल चालू, क्लिनिक का फ़ोन -- बिज़ी, बिज़ी!
4. **NEHA:** इंटरनेट पर दस जवाब… वेबसाइट की चैट -- यहाँ भी लाइन लगेगी?
5. **BOTZA:** इस लाइन में आप पहली हैं। मैं बॉटज़ा, इसी क्लिनिक का।
6. **BOTZA:** वैक्सीन शेड्यूल, पहली विज़िट में क्या लाना -- सब केयर गाइड से।
7. **NEHA:** इंटरनेट जैसे दस जवाब तो नहीं दोगे?
8. **BOTZA:** सिर्फ़ एक -- जो आपके क्लिनिक ने लिखा। अपनी तरफ़ से कुछ नहीं।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **NEHA:** पपी वैसे ही देख रहा है… चप्पल अब भी मुँह में। पर इस बार, मुझे सच में पता है।

## ElevenLabs: Voice 1 · NEHA
```
मेरा पपी मुझे ऐसे देख रहा है… जैसे मुझे सब पता हो।

मुझे कुछ नहीं पता! पहला वैक्सीन कब? कितने हफ़्ते पर?

वो चप्पल चबा रहा है, ऑफ़िस कॉल चालू, क्लिनिक का फ़ोन -- बिज़ी, बिज़ी!

इंटरनेट पर दस जवाब… वेबसाइट की चैट -- यहाँ भी लाइन लगेगी?

इंटरनेट जैसे दस जवाब तो नहीं दोगे?

पपी वैसे ही देख रहा है… चप्पल अब भी मुँह में। पर इस बार, मुझे सच में पता है।
```

## ElevenLabs: Voice 2 · BOTZA
```
इस लाइन में आप पहली हैं। मैं बॉटज़ा, इसी क्लिनिक का।

वैक्सीन शेड्यूल, पहली विज़िट में क्या लाना -- सब केयर गाइड से।

सिर्फ़ एक -- जो आपके क्लिनिक ने लिखा। अपनी तरफ़ से कुछ नहीं।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: the puppy looks at her like she knows everything (she doesn't)
  - Intensifier: daytime chaos: a chewed slipper, an office call, the clinic line busy, ten different answers online
  - Head Fake: "will the chat make me wait in line too?" She's first in line: it's the clinic's own bot
  - Re-hook: "दस जवाब तो नहीं दोगे?"
  - Loop-back: the same look, the slipper still in his mouth, and now she really does know
- **On-screen text:**
  - "2:14 PM 🐶" over a chewed slipper and a laptop on mute
  - the clinic phone: "बिज़ी… बिज़ी… बिज़ी" · a search screen with "10 अलग जवाब" crossed out
  - the clinic chat: "पहला वैक्सीन कब?" → answer from "केयर गाइड"
- **Voice settings:** NEHA stability ~37% (frazzled → soft) · BOTZA ~52% (gentle)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 123 · **~45 s**
