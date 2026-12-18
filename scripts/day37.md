# Day 37 · STORY · Wedding planner
**Title:** Package mein kya-kya?
**Voice 1:** PRIYA · **Voice 2:** BOTZA · **Emotion:** chaos → pride · **Feature:** public chatbot + video answer

Priya wedding planner hai. Dulhan ko mehendi lag rahi hai, aur Priya ka phone phir baj raha hai: "package mein kya-kya hai?" Chalees parivaar, ek hi sawaal, aur dulhan ki mummy ko decor abhi dekhna hai. Par shaadi ke sawaal… ek bot se? Parivaar bura toh nahi maanenge?

## Dialogue (play order)
1. **PRIYA:** दुल्हन के हाथों पर मेहंदी… और मेरे फ़ोन पर फिर -- "पैकेज में क्या-क्या है?"
2. **PRIYA:** इस सीज़न चालीस परिवार, और सबका पहला सवाल यही।
3. **PRIYA:** फिर "डेकोर कैसा दिखेगा?" -- और मैं चालीसवीं बार वही फ़ोटो भेजती हूँ।
4. **PRIYA:** पर शादी के सवाल… बॉट से? परिवार बुरा मान जाएँगे।
5. **BOTZA:** बुरा तब मानेंगे, जब जवाब देर से आए, प्रिया जी। मैं बॉटज़ा।
6. **BOTZA:** पैकेज की पीडीएफ़ अपलोड, "क्रिएट बॉट" -- हल्दी से विदाई तक, क्या शामिल है, सब बताऊँगा।
7. **PRIYA:** और दुल्हन की मम्मी -- "डेकोर दिखाओ, अभी!"?
8. **BOTZA:** अपना डेकोर वीडियो जोड़ दो। मम्मी पूछें, और मैं वही दिखाऊँ।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **PRIYA:** अगली मेहंदी पर फ़ोन फिर बजा… दुल्हन की मम्मी -- "वीडियो देख लिया, बस यही डेकोर चाहिए!"

## ElevenLabs: Voice 1 · PRIYA
```
दुल्हन के हाथों पर मेहंदी… और मेरे फ़ोन पर फिर -- "पैकेज में क्या-क्या है?"

इस सीज़न चालीस परिवार, और सबका पहला सवाल यही।

फिर "डेकोर कैसा दिखेगा?" -- और मैं चालीसवीं बार वही फ़ोटो भेजती हूँ।

पर शादी के सवाल… बॉट से? परिवार बुरा मान जाएँगे।

और दुल्हन की मम्मी -- "डेकोर दिखाओ, अभी!"?

अगली मेहंदी पर फ़ोन फिर बजा… दुल्हन की मम्मी -- "वीडियो देख लिया, बस यही डेकोर चाहिए!"
```

## ElevenLabs: Voice 2 · BOTZA
```
बुरा तब मानेंगे, जब जवाब देर से आए, प्रिया जी। मैं बॉटज़ा।

पैकेज की पीडीएफ़ अपलोड, "क्रिएट बॉट" -- हल्दी से विदाई तक, क्या शामिल है, सब बताऊँगा।

अपना डेकोर वीडियो जोड़ दो। मम्मी पूछें, और मैं वही दिखाऊँ।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: a visual mid-moment: mehendi on the bride's hands, and the phone rings again with "पैकेज में क्या-क्या है?"
  - Intensifier: 40 families, and the same photos sent for the 40th time
  - Head Fake: "शादी के सवाल बॉट से? बुरा मान जाएँगे". Botza flips it: they'd mind a late answer, not a bot. And the bride's mother ends up choosing the decor from the video.
  - Re-hook: the bride's mother: "डेकोर दिखाओ, अभी!" (a person and a pressure)
  - Loop-back: visual callback to the mehendi and the ringing phone; this time the bride's mother calls to say yes to the decor
- **On-screen text:**
  - mehendi close-up, phone lighting up: "पैकेज में क्या-क्या है?" · "इस सीज़न: 40 परिवार"
  - website chat: "डेकोर कैसा दिखेगा?" → the team's decor video plays
  - "हल्दी से विदाई तक"
- **Voice settings:** PRIYA stability ~38% (frazzled → proud) · BOTZA ~50% (warm)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 123 · **~45 s**
