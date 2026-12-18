# Day 07 · GENERAL · AI explainer (hallucination)
**Title:** AI jhooth kyun bolta hai?
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** surprise · **Feature:** topic: hallucination

Rohan ke purane chatbot ne customer ko pure confidence se galat time bata diya. Customer pahuncha, shutter down. Kya AI jaan-boojhkar jhooth bolta hai? Botza ek gali wale uncle ki misaal se samjhata hai.

## Dialogue (play order)
1. **ROHAN:** मेरे चैटबॉट ने कस्टमर से झूठ बोला… वो भी पूरे कॉन्फ़िडेंस से!
2. **ROHAN:** बोला, "रविवार को भी खुले हैं!" कस्टमर पहुँचा… शटर डाउन।
3. **BOTZA:** झूठ? वजह उससे भी अजीब है, रोहन। मैं बॉटज़ा।
4. **BOTZA:** गली वाले अंकल याद हैं? रास्ता पता न हो, फिर भी -- "सीधा जाके लेफ़्ट!"
5. **ROHAN:** हाहा, शर्मा अंकल! पर उनका मेरे बॉट से क्या लेना?
6. **BOTZA:** आम ए-आई भी वही करता है -- पता हो या नहीं, अंदाज़े से बोलता है। इसे कहते हैं हैलुसिनेशन।
7. **ROHAN:** अगला बॉट भी?!
8. **BOTZA:** नहीं, अगर अंकल के हाथ में नक़्शा हो। मेरा नक़्शा -- आपकी वेबसाइट और डॉक्यूमेंट्स।
9. **BOTZA:** जो वहाँ नहीं लिखा, उस पर साफ़ -- "मुझे नहीं पता।"
10. **BOTZA:** फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
11. **ROHAN:** मेरे चैटबॉट ने झूठ नहीं बोला था… वो "सीधा जाके लेफ़्ट" वाले अंकल थे!

## ElevenLabs: Voice 1 · ROHAN
```
मेरे चैटबॉट ने कस्टमर से झूठ बोला… वो भी पूरे कॉन्फ़िडेंस से!

बोला, "रविवार को भी खुले हैं!" कस्टमर पहुँचा… शटर डाउन।

हाहा, शर्मा अंकल! पर उनका मेरे बॉट से क्या लेना?

अगला बॉट भी?!

मेरे चैटबॉट ने झूठ नहीं बोला था… वो "सीधा जाके लेफ़्ट" वाले अंकल थे!
```

## ElevenLabs: Voice 2 · BOTZA
```
झूठ? वजह उससे भी अजीब है, रोहन। मैं बॉटज़ा।

गली वाले अंकल याद हैं? रास्ता पता न हो, फिर भी -- "सीधा जाके लेफ़्ट!"

आम ए-आई भी वही करता है -- पता हो या नहीं, अंदाज़े से बोलता है। इसे कहते हैं हैलुसिनेशन।

नहीं, अगर अंकल के हाथ में नक़्शा हो। मेरा नक़्शा -- आपकी वेबसाइट और डॉक्यूमेंट्स।

जो वहाँ नहीं लिखा, उस पर साफ़ -- "मुझे नहीं पता।"

फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
```

## Notes
- **Loops:**
  - Hook: "झूठ बोला… पूरे कॉन्फ़िडेंस से" (why would a bot lie?)
  - Intensifier: the customer actually showed up to a closed shutter
  - Head Fake: "lying?" Botza says the reason is stranger, then holds it: the street uncle first, the name (hallucination) only at line 6
  - Re-hook: "अगला बॉट भी?!" (will his next bot do it too?)
  - Loop-back: the opening accusation, flipped into the uncle joke
- **On-screen text:**
  - chat bubble: "रविवार खुले हैं?" → "हाँ जी!" ❌ + a shutter-down photo
  - "Hallucination = कॉन्फ़िडेंट गेस"
  - "सिर्फ़ आपके डॉक्यूमेंट्स से · नहीं पता तो 'नहीं पता'"
- **Voice settings:** ROHAN stability ~38% (shocked → amused) · BOTZA ~50%
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 123 · **~45 s**
