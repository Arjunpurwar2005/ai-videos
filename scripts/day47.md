# Day 47 · STORY · Hill homestay
**Title:** Heater hai? Kaise pahunchein?
**Voice 1:** NEHA · **Voice 2:** BOTZA · **Emotion:** warmth · **Feature:** public + video answer

Neha pahaadon mein homestay chalati hai, jahan network sirf chhat ke ek kone mein aata hai. Har shaam thand mein wahan khadi hokar wahi sawaal: "heater hai?", "station se kaise pahunchein?" Neeche alaav ke paas mehmaan intezaar karte hain.

## Dialogue (play order)
1. **NEHA:** पहाड़ों पर नेटवर्क एक ही जगह आता है -- छत के कोने में।
2. **NEHA:** हर शाम, ठंड में वहीं खड़ी -- "हीटर है?", "स्टेशन से कैसे पहुँचें?"
3. **NEHA:** तीस मेसेज, वही सवाल… और नीचे अलाव पर मेहमान इंतज़ार में।
4. **NEHA:** बर्फ़ में… आज भी छत?
5. **BOTZA:** बर्फ़ में छत? नीचे आइए, नेहा जी -- वेबसाइट पर बॉटज़ा बैठा है।
6. **BOTZA:** होमस्टे की गाइड पढ़ ली है -- हीटर, पार्किंग, स्टेशन से रास्ता, सब।
7. **NEHA:** पर दिल्ली वाले अंकल -- "पहले कमरा दिखाओ, फिर आएँगे!"?
8. **BOTZA:** अंकल पूछें "कमरा कैसा है?" -- तो आपका डाला रूम वीडियो, वहीं चैट में।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **NEHA:** अलाव पर मेहमान ने पूछा, "नेटवर्क कहाँ आता है?" -- छत के कोने में, भैया। आप जाइए।

## ElevenLabs: Voice 1 · NEHA
```
पहाड़ों पर नेटवर्क एक ही जगह आता है -- छत के कोने में।

हर शाम, ठंड में वहीं खड़ी -- "हीटर है?", "स्टेशन से कैसे पहुँचें?"

तीस मेसेज, वही सवाल… और नीचे अलाव पर मेहमान इंतज़ार में।

बर्फ़ में… आज भी छत?

पर दिल्ली वाले अंकल -- "पहले कमरा दिखाओ, फिर आएँगे!"?

अलाव पर मेहमान ने पूछा, "नेटवर्क कहाँ आता है?" -- छत के कोने में, भैया। आप जाइए।
```

## ElevenLabs: Voice 2 · BOTZA
```
बर्फ़ में छत? नीचे आइए, नेहा जी -- वेबसाइट पर बॉटज़ा बैठा है।

होमस्टे की गाइड पढ़ ली है -- हीटर, पार्किंग, स्टेशन से रास्ता, सब।

अंकल पूछें "कमरा कैसा है?" -- तो आपका डाला रूम वीडियो, वहीं चैट में।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: network in only one corner of the roof (what happens there?)
  - Intensifier: thirty identical messages in the cold while guests wait downstairs, and tonight it's snowing ("बर्फ़ में… आज भी छत?")
  - Head Fake: "बर्फ़ में… आज भी छत?" — Botza echoes it back and calls her downstairs: the questions now go to the website
  - Re-hook: a person and a pressure, the Delhi uncle: "पहले कमरा दिखाओ, फिर आएँगे!"
  - Loop-back: reversed speaker; now a guest asks Neha the hook's question, and the guest goes up to the roof corner while she stays by the fire
- **On-screen text:**
  - a phone held up on a cold roof: "1 बार · नेटवर्क"
  - website chat: "हीटर है?" → instant answer · "स्टेशन से कैसे पहुँचें?" → route from the guide · "कमरा कैसा है?" → room video plays
  - closing shot (visual callback to the opening): a guest alone on the snowy roof corner, phone held up; Neha by the bonfire
- **Voice settings:** NEHA stability ~40% (tired → warm) · BOTZA ~50% (gentle)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 119 · **~43 s**
