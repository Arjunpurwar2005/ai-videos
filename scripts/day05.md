# Day 05 · STORY · Diagnostic lab
**Title:** Khaali pet, subah 6 baje
**Voice 1:** NEHA · **Voice 2:** BOTZA · **Emotion:** panic → relief · **Feature:** public chatbot 24/7 (answers from the lab's test-prep guide)

Neha ke papa ka blood test hai. Subah 6 baje papa bhookhe baithe hain, chai maang rahe hain, aur lab 8 baje khulegi. Phone band hai… toh itni subah jawab dega kaun?

## Dialogue (play order)
1. **NEHA:** सुबह के छह बजे, पापा भूखे बैठे हैं… और लैब आठ बजे खुलेगी।
2. **NEHA:** पापा पूछ रहे हैं, "बेटा, चाय पी लूँ? पानी तो चलेगा ना?"
3. **NEHA:** लैब का फ़ोन -- "अभी बंद है।" और टेस्ट -- आज ही!
4. **NEHA:** वेबसाइट खोली… पर इतनी सुबह कौन जवाब देगा?
5. **BOTZA:** मैं दूँगा, नेहा जी। इसी लैब की वेबसाइट वाला बॉटज़ा -- चौबीसों घंटे जागता हूँ।
6. **BOTZA:** लैब की टेस्ट-प्रेप गाइड कहती है -- चाय नहीं, सादा पानी चलेगा।
7. **NEHA:** पर ये पक्का? ग़लत निकला तो टेस्ट बेकार!
8. **BOTZA:** पक्का। लैब ने अपनी गाइड डाली, मैं सिर्फ़ उसी से बोलता हूँ।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **NEHA:** सुबह के छह बजे, लैब बंद… पर जवाब खुला था। पापा, पानी पी लो!

## ElevenLabs: Voice 1 · NEHA
```
सुबह के छह बजे, पापा भूखे बैठे हैं… और लैब आठ बजे खुलेगी।

पापा पूछ रहे हैं, "बेटा, चाय पी लूँ? पानी तो चलेगा ना?"

लैब का फ़ोन -- "अभी बंद है।" और टेस्ट -- आज ही!

वेबसाइट खोली… पर इतनी सुबह कौन जवाब देगा?

पर ये पक्का? ग़लत निकला तो टेस्ट बेकार!

सुबह के छह बजे, लैब बंद… पर जवाब खुला था। पापा, पानी पी लो!
```

## ElevenLabs: Voice 2 · BOTZA
```
मैं दूँगा, नेहा जी। इसी लैब की वेबसाइट वाला बॉटज़ा -- चौबीसों घंटे जागता हूँ।

लैब की टेस्ट-प्रेप गाइड कहती है -- चाय नहीं, सादा पानी चलेगा।

पक्का। लैब ने अपनी गाइड डाली, मैं सिर्फ़ उसी से बोलता हूँ।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "पापा भूखे बैठे हैं… लैब आठ बजे खुलेगी" (two hours of panic, what now?)
  - Intensifier: papa wants chai, and the lab phone says "closed"
  - Head Fake: she expects nobody to answer at 6 am; the lab's own site bot does
  - Re-hook: "पर ये पक्का? ग़लत निकला तो टेस्ट बेकार!" (trust on test day)
  - Loop-back: "सुबह के छह बजे, लैब बंद… पर जवाब खुला था"
- **On-screen text:**
  - "6:02 AM · लैब खुलेगी 8:00 AM"
  - chat bubble: "चाय पी सकते हैं?" → "चाय नहीं, सादा पानी चलेगा · टेस्ट-प्रेप गाइड"
  - "सिर्फ़ लैब की गाइड से"
- **Voice settings:** NEHA stability ~35% (panicky → relieved) · BOTZA ~50% (calm, reassuring)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 119 · **~43 s**
