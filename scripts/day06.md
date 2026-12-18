# Day 06 · STORY · Homestay
**Title:** Ye kiska logo hai?
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** embarrassment → pride · **Feature:** own look (no third-party branding or ads)

Rohan ke homestay ki website pe ek free chatbot laga tha, upar kisi aur company ka logo aur beech mein unke ads. Ek guest ne seedha pooch liya, "ye aapka hi hai?" Rohan chup. Ab wahi sawaal phir aata hai…

## Dialogue (play order)
1. **ROHAN:** "ये चैटबॉट… आपका ही है ना?" -- गेस्ट ने पूछा, और मैं चुप।
2. **ROHAN:** होमस्टे मेरा, वेबसाइट मेरी… पर चैटबॉट पर किसी और कंपनी का लोगो!
3. **ROHAN:** ऊपर से उनके ऐड… गेस्ट हँसा, "ये होमस्टे है या उनकी दुकान?"
4. **ROHAN:** नया बॉट लगाऊँ… तो फिर वही बेइज़्ज़ती?
5. **BOTZA:** लोगो? सिर्फ़ आपका, रोहन। बॉटज़ा हूँ -- मुझ पर किसी और का नाम नहीं होता।
6. **BOTZA:** आपकी वेबसाइट के लुक में ढल जाता हूँ -- वही रंग, वही अंदाज़।
7. **ROHAN:** ऐड? फिर हँसी?
8. **BOTZA:** ना ऐड, ना हँसी। चेक-इन टाइम, किचन रूल्स -- गेस्ट को लगेगा, होमस्टे का अपना बॉट है।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **ROHAN:** "ये चैटबॉट आपका ही है ना?" -- आज फिर सवाल आया… मैंने कहा, "हाँ जी, अपना है!"

## ElevenLabs: Voice 1 · ROHAN
```
"ये चैटबॉट… आपका ही है ना?" -- गेस्ट ने पूछा, और मैं चुप।

होमस्टे मेरा, वेबसाइट मेरी… पर चैटबॉट पर किसी और कंपनी का लोगो!

ऊपर से उनके ऐड… गेस्ट हँसा, "ये होमस्टे है या उनकी दुकान?"

नया बॉट लगाऊँ… तो फिर वही बेइज़्ज़ती?

ऐड? फिर हँसी?

"ये चैटबॉट आपका ही है ना?" -- आज फिर सवाल आया… मैंने कहा, "हाँ जी, अपना है!"
```

## ElevenLabs: Voice 2 · BOTZA
```
लोगो? सिर्फ़ आपका, रोहन। बॉटज़ा हूँ -- मुझ पर किसी और का नाम नहीं होता।

आपकी वेबसाइट के लुक में ढल जाता हूँ -- वही रंग, वही अंदाज़।

ना ऐड, ना हँसी। चेक-इन टाइम, किचन रूल्स -- गेस्ट को लगेगा, होमस्टे का अपना बॉट है।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: the guest's question, and Rohan has no answer (why?)
  - Intensifier: another company's logo, plus their ads, on his own homestay site
  - Head Fake: he expects the same embarrassment from any new bot; Botza carries no name but his
  - Re-hook: "ऐड? फिर हँसी?" (the guest's laugh from line 3 comes back for one beat)
  - Loop-back: the same guest question, answered with pride this time
- **On-screen text:**
  - old widget: a strange logo + "Sponsored" ad strip (blurred, fictional)
  - split screen: old widget vs a chat box in the homestay's own colours
  - chat bubble: "चेक-इन कितने बजे?" → instant answer
- **Voice settings:** ROHAN stability ~38% (embarrassed → proud) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 121 · **~44 s**
