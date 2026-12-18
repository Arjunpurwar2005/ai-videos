# Day 49 · GENERAL · AI explainer (fine-tuning vs RAG)
**Title:** Bot ko training chahiye?
**Voice 1:** KABIR · **Voice 2:** BOTZA · **Emotion:** myth-bust · **Feature:** topic: fine-tuning vs RAG

Ek "expert" ne Kabir ko chatbot banane ka "sabse pakka tareeqa" bataya: fine-tuning. Chhe mahine, data, engineers, intezaar. Botza samjhata hai fine-tuning kya hota hai, aur kyun use course nahi, ek munim chahiye jo aapka bahi-khata khol ke wahin se jawab de.

## Dialogue (play order)
1. **KABIR:** चैटबॉट बनाने का सबसे पक्का तरीक़ा… उसका नाम है फ़ाइन-ट्यूनिंग। एक्सपर्ट बोला।
2. **KABIR:** टाइम? छह महीने?! डेटा, इंजीनियर्स, इंतज़ार… तब तक कस्टमर्स कहाँ जाएँ?
3. **BOTZA:** रुको, कबीर। मैं बॉटज़ा… पहले समझो, फ़ाइन-ट्यूनिंग है क्या।
4. **BOTZA:** किसी को महीनों के कोर्स पर भेजना, ताकि उसका दिमाग़ ही बदल जाए।
5. **BOTZA:** पर आपको कोर्स नहीं, मुनीम चाहिए -- जो पहले दिन बही-खाता खोले, और उसी से हिसाब बताए।
6. **KABIR:** पर नया मुनीम… ग़लत हिसाब बता दे तो?
7. **BOTZA:** बही में नहीं लिखा, तो बताता नहीं। मैं भी बस आपकी वेबसाइट और पीडीएफ़्स से बोलता हूँ।
8. **KABIR:** और मुनीम रखने में… कितने महीने?
9. **BOTZA:** लिंक डालो, पीडीएफ़ अपलोड करो, "क्रिएट बॉट" दबाओ। बस।
10. **BOTZA:** फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
11. **KABIR:** सबसे पक्का तरीक़ा, छह महीने का… मेरा मुनीम आज ही काम पर।

## ElevenLabs: Voice 1 · KABIR
```
चैटबॉट बनाने का सबसे पक्का तरीक़ा… उसका नाम है फ़ाइन-ट्यूनिंग। एक्सपर्ट बोला।

टाइम? छह महीने?! डेटा, इंजीनियर्स, इंतज़ार… तब तक कस्टमर्स कहाँ जाएँ?

पर नया मुनीम… ग़लत हिसाब बता दे तो?

और मुनीम रखने में… कितने महीने?

सबसे पक्का तरीक़ा, छह महीने का… मेरा मुनीम आज ही काम पर।
```

## ElevenLabs: Voice 2 · BOTZA
```
रुको, कबीर। मैं बॉटज़ा… पहले समझो, फ़ाइन-ट्यूनिंग है क्या।

किसी को महीनों के कोर्स पर भेजना, ताकि उसका दिमाग़ ही बदल जाए।

पर आपको कोर्स नहीं, मुनीम चाहिए -- जो पहले दिन बही-खाता खोले, और उसी से हिसाब बताए।

बही में नहीं लिखा, तो बताता नहीं। मैं भी बस आपकी वेबसाइट और पीडीएफ़्स से बोलता हूँ।

लिंक डालो, पीडीएफ़ अपलोड करो, "क्रिएट बॉट" दबाओ। बस।

फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
```

## Notes
- **Loops:**
  - Hook: T1, "सबसे पक्का तरीक़ा… उसका नाम है फ़ाइन-ट्यूनिंग" (what is it, and is it really the best?)
  - Intensifier: six months of data, engineers and waiting; where do the customers go meanwhile?
  - Head Fake: the "best way" the expert named is the slow one; Botza holds the answer until line 5, then flips it: you need a munim with the ledger, not a course
  - Re-hook: "पर नया मुनीम… ग़लत हिसाब बता दे तो?"
  - Loop-back: "सबसे पक्का तरीक़ा, छह महीने का" vs a munim at work today
- **On-screen text:**
  - split screen: "फ़ाइन-ट्यूनिंग = महीनों का कोर्स + एक्सपर्ट्स" vs "बॉटज़ा = आपकी फ़ाइल पढ़ो → जवाब"
  - a munim opening a bahi-khata
  - a button: "क्रिएट बॉट"
- **Voice settings:** KABIR stability ~38% (shocked → relieved) · BOTZA ~50% (calm, confident)
- **Rules used:** H1, T1, R1, R2, R3, E1, X1 · **Words:** 122 · **~44 s**
