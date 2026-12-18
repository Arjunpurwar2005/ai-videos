# Day 44 · STORY · Café franchise
**Title:** 12 outlet, 12 alag jawab
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** chaos → control · **Feature:** internal link + instant updates

Kabir ke baarah café outlets hain, aur ek hi SOP sawaal ke baarah alag jawab. SOP file hai, par padhta koi nahi, sab Kabir ko call karte hain. Ab wo baarah shehron ki flights book karne wala hai…

## Dialogue (play order)
1. **KABIR:** एक सवाल, बारह आउटलेट्स… और बारह अलग जवाब!
2. **KABIR:** "बचा हुआ दूध कब फेंकना है?" पुणे कुछ कहता है, जयपुर -- "सूँघ के देख लो!"
3. **KABIR:** एस-ओ-पी फ़ाइल है… पर पढ़ता कौन है? सब मुझे कॉल करते हैं।
4. **KABIR:** अब सोच रहा हूँ, बारह शहर जाकर ख़ुद समझाऊँ।
5. **BOTZA:** फ़्लाइट्स कैंसल करो, कबीर। बारह शहरों में बॉटज़ा पहुँचेगा -- एक लिंक से।
6. **BOTZA:** एस-ओ-पी डालो, "क्रिएट बॉट", लिंक स्टाफ़ को -- बस।
7. **BOTZA:** पुणे पूछे या जयपुर, जवाब एक -- उसी एस-ओ-पी से।
8. **KABIR:** और कल नियम बदला तो? फिर बारह कॉल?
9. **BOTZA:** मुझमें एक बार अपडेट करो, बारहों आउटलेट्स में जवाब तुरंत बदलेगा।
10. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
11. **KABIR:** एक सवाल, बारह आउटलेट्स… और अब -- एक ही जवाब।

## ElevenLabs: Voice 1 · KABIR
```
एक सवाल, बारह आउटलेट्स… और बारह अलग जवाब!

"बचा हुआ दूध कब फेंकना है?" पुणे कुछ कहता है, जयपुर -- "सूँघ के देख लो!"

एस-ओ-पी फ़ाइल है… पर पढ़ता कौन है? सब मुझे कॉल करते हैं।

अब सोच रहा हूँ, बारह शहर जाकर ख़ुद समझाऊँ।

और कल नियम बदला तो? फिर बारह कॉल?

एक सवाल, बारह आउटलेट्स… और अब -- एक ही जवाब।
```

## ElevenLabs: Voice 2 · BOTZA
```
फ़्लाइट्स कैंसल करो, कबीर। बारह शहरों में बॉटज़ा पहुँचेगा -- एक लिंक से।

एस-ओ-पी डालो, "क्रिएट बॉट", लिंक स्टाफ़ को -- बस।

पुणे पूछे या जयपुर, जवाब एक -- उसी एस-ओ-पी से।

मुझमें एक बार अपडेट करो, बारहों आउटलेट्स में जवाब तुरंत बदलेगा।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "बारह अलग जवाब!" (adapted from hook seed #40)
  - Intensifier: the "सूँघ के देख लो" answer, and a file nobody opens
  - Head Fake: Kabir is about to fly to twelve cities; the fix is one private link
  - Re-hook: "कल नियम बदला तो?"
  - Loop-back: twelve outlets, now one answer
- **On-screen text:**
  - a map with 12 pins, each with a different speech bubble
  - "बचा हुआ दूध कब फेंकना है?" → one answer on 12 phones
  - "एक अपडेट → 12 आउटलेट्स"
- **Voice settings:** KABIR stability ~35% (harried → in control) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 118 · **~43 s**
