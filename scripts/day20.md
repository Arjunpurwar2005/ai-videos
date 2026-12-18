# Day 20 · STORY · PG / hostel
**Title:** Chart koi nahi padhta
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** comedy · **Feature:** internal private link (residents) + only your info

Kabir ne PG ke gate pe bada-sa chart chipkaya hai: gate time, dinner, guest rules. Phir bhi din bhar wahi sawaal. Ek ladke ne toh chart ki photo bhej ke poocha, "isme gate time kahan hai?" Ab Kabir usse bhi bada chart chhapwane chala hai…

## Dialogue (play order)
1. **KABIR:** गेट पर चार्ट -- "रात दस बजे गेट बंद।" पहला सवाल? "भैया, गेट कब बंद होगा?"
2. **KABIR:** सब चार्ट पर लिखा है… फिर भी दिन भर कॉल!
3. **KABIR:** एक ने तो चार्ट की फ़ोटो भेजी -- "इसमें गेट टाइम कहाँ है?"
4. **KABIR:** बस! अब इतना बड़ा चार्ट छपवाऊँगा कि…
5. **BOTZA:** प्रिंटर रोको, कबीर! मैं बॉटज़ा -- लोग पढ़ते नहीं, पूछते हैं।
6. **BOTZA:** चार्ट वाली पीडीएफ़ मुझे दो -- प्राइवेट लिंक, सिर्फ़ रहने वालों के लिए।
7. **KABIR:** पर मेरे लड़के हर रूल पर मोल-भाव करते हैं -- "बस आज साढ़े दस?"
8. **BOTZA:** जो रूल्स में लिखा, बस वही। अपनी तरफ़ से कोई छूट नहीं।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **KABIR:** चार्ट अब भी गेट पर… लड़के उसी के नीचे खड़े, लिंक से पूछते हैं। मुझसे नहीं।

## ElevenLabs: Voice 1 · KABIR
```
गेट पर चार्ट -- "रात दस बजे गेट बंद।" पहला सवाल? "भैया, गेट कब बंद होगा?"

सब चार्ट पर लिखा है… फिर भी दिन भर कॉल!

एक ने तो चार्ट की फ़ोटो भेजी -- "इसमें गेट टाइम कहाँ है?"

बस! अब इतना बड़ा चार्ट छपवाऊँगा कि…

पर मेरे लड़के हर रूल पर मोल-भाव करते हैं -- "बस आज साढ़े दस?"

चार्ट अब भी गेट पर… लड़के उसी के नीचे खड़े, लिंक से पूछते हैं। मुझसे नहीं।
```

## ElevenLabs: Voice 2 · BOTZA
```
प्रिंटर रोको, कबीर! मैं बॉटज़ा -- लोग पढ़ते नहीं, पूछते हैं।

चार्ट वाली पीडीएफ़ मुझे दो -- प्राइवेट लिंक, सिर्फ़ रहने वालों के लिए।

जो रूल्स में लिखा, बस वही। अपनी तरफ़ से कोई छूट नहीं।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: a giant "gate closes at 10" chart, and the very first question is "gate kab band hota hai?" (an irony seen mid-moment, not a repeat count)
  - Intensifier: everything is on the chart, calls all day, and one resident sends a photo of the chart asking where the gate time is
  - Head Fake: Kabir's fix is an even bigger chart; Botza flips it: "लोग पढ़ते नहीं, पूछते हैं"
  - Re-hook: "मेरे लड़के हर रूल पर मोल-भाव करते हैं" (a resident-specific doubt: will the bot bend the rules?)
  - Loop-back: the chart is still on the gate, unread; the residents ask the link standing right under it, not Kabir
- **On-screen text:**
  - the gate chart: "गेट बंद: रात 10 बजे" with a resident's chat bubble right below it: "भैया, गेट कब बंद होता है?"
  - a photo of the chart sent back with "इसमें गेट टाइम कहाँ है?" 🤦
  - a private link card: "PG Rules · सिर्फ़ रेज़िडेंट्स" → "बस आज साढ़े दस?" → "रूल्स के हिसाब से गेट रात 10 बजे बंद होता है।"
- **Voice settings:** KABIR stability ~35% (exasperated → comic) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 124 · **~45 s**
