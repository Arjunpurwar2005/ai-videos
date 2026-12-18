# Day 35 · GENERAL · AI honesty
**Title:** AI chatbot kya kar sakta hai, kya nahi
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** honesty · **Feature:** topic: limits

Rohan ko laga tha AI chatbot jaadu hai. Paanch farmaishein ki, aur do pe seedha "na" mila, aur kal boss ko yahi chatbot dikhana hai. Gussa? Ya pehli baar bharosa? Botza imaandaari se batata hai: kaunse do "na", aur kyun.

## Dialogue (play order)
1. **ROHAN:** ए-आई चैटबॉट से पाँच फ़रमाइशें कीं… दो पर सीधा मना कर दिया!
2. **ROHAN:** सब कहते हैं ए-आई सब कर सकता है… और कल बॉस को यही दिखाना है!
3. **BOTZA:** तो पहले सुन लो, रोहन -- मैं भी "ना" बोलता हूँ। नाम है बॉटज़ा।
4. **BOTZA:** तीन "हाँ" तो सब बताते हैं -- वेबसाइट से जवाब, फ़ॉलो-अप, हिंदी। असली बात, वो दो "ना"।
5. **ROHAN:** और बॉस ने वही दो पूछ लिए तो?!
6. **BOTZA:** पहला, लाइव जानकारी -- "आज स्टॉक में है?" नहीं बताता। दूसरा, गेस -- जो डॉक्यूमेंट्स में नहीं, वो बनाता नहीं।
7. **BOTZA:** अच्छा डॉक्टर भी कहता है, "ये मेरी फ़ील्ड नहीं" -- झूठा इलाज नहीं।
8. **ROHAN:** अच्छा… तो बॉस को सबसे पहले यही "ना" दिखाऊँगा!
9. **BOTZA:** फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
10. **ROHAN:** पाँच फ़रमाइशें, दो पर ना… और बॉस बोले, "यही रखो, झूठ नहीं बोलेगा।"

## ElevenLabs: Voice 1 · ROHAN
```
ए-आई चैटबॉट से पाँच फ़रमाइशें कीं… दो पर सीधा मना कर दिया!

सब कहते हैं ए-आई सब कर सकता है… और कल बॉस को यही दिखाना है!

और बॉस ने वही दो पूछ लिए तो?!

अच्छा… तो बॉस को सबसे पहले यही "ना" दिखाऊँगा!

पाँच फ़रमाइशें, दो पर ना… और बॉस बोले, "यही रखो, झूठ नहीं बोलेगा।"
```

## ElevenLabs: Voice 2 · BOTZA
```
तो पहले सुन लो, रोहन -- मैं भी "ना" बोलता हूँ। नाम है बॉटज़ा।

तीन "हाँ" तो सब बताते हैं -- वेबसाइट से जवाब, फ़ॉलो-अप, हिंदी। असली बात, वो दो "ना"।

पहला, लाइव जानकारी -- "आज स्टॉक में है?" नहीं बताता। दूसरा, गेस -- जो डॉक्यूमेंट्स में नहीं, वो बनाता नहीं।

अच्छा डॉक्टर भी कहता है, "ये मेरी फ़ील्ड नहीं" -- झूठा इलाज नहीं।

फ़ॉलो करो, ए-आई की ऐसी बातें, आसान भाषा में।
```

## Notes
- **Loops:**
  - Hook: "दो पर सीधा मना कर दिया!" (which two, and why?)
  - Intensifier: "सब कहते हैं ए-आई सब कर सकता है", and tomorrow he has to show this chatbot to his boss. Botza enters with a confession ("मैं भी 'ना' बोलता हूँ"), so the hook stays open past line 3.
  - Head Fake: "ना" sounds like a weakness, then turns out to be the reason to trust it
  - Re-hook: "और बॉस ने वही दो पूछ लिए तो?!"
  - Loop-back: the same five wishes and two no's; the boss keeps it because of them
- **On-screen text:**
  - "✓ 3 काम पक्के" list: डॉक्यूमेंट्स से जवाब 24/7 · फ़ॉलो-अप · हिंदी/हिंग्लिश/इंग्लिश
  - "✗ 2 ना" list: लाइव जानकारी · गेस
  - "अच्छा डॉक्टर: 'ये मेरी फ़ील्ड नहीं'"
- **Voice settings:** ROHAN stability ~40% (miffed → convinced) · BOTZA ~50% (frank, calm)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 125 · **~45 s**
