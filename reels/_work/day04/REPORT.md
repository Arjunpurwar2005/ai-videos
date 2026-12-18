# Day 04 voice · FINAL

- Length: 50.6 s · model `eleven_v3`
- Credits spent on this day: **783** (all runs, redos included)
- Credits left in the account: 4636
- Delivered: `reels/day04/audio/full.mp3` (play order) + `KABIR.mp3`, `BOTZA.mp3` (one per speaker). Working files: `lines/` (one per line), `timing.json`

## Line check (Whisper heard it back)
| # | Speaker | Check | Match | Sent to ElevenLabs | Whisper heard |
|---|---|---|---|---|---|
| 1 | KABIR | ok | 0.75 | [bitter] तीन महीने, एक फ़्रीलांसर, एक चैटबॉट… आख़िर में, मैंने ख़ुद उसका प्लग खींचा। | तीन महीने, एक फ्रील आँसर, एक चैट पोट आखिर में में लिए खुद उसका प्लक कीचा ख्लाएन पुचता |
| 2 | KABIR | ok | 0.73 | [frustrated] क्लाइंट पूछता "पैकेज में क्या है?" — वो बताता मौसम का हाल! | पाकेज में क्या है? वो बताता एक वोसम का हाल |
| 3 | KABIR | ok | 0.9 | [sarcastic] अब टीम फिर बोली, "सर, चैटबॉट लगाते हैं"… फिर वही तमाशा? | अप तीम फिर बोली, सर चैट बोट लगाते हैं फिर बही तमाशा |
| 4 | BOTZA | ok | 0.8 | [warmly] तीन महीने क्यों, कबीर? मैं बॉटज़ा — मुझे बस एक लिंक चाहिए। | तीन महीने क्यु कभीर? मैं बोद्जा मुझे बसे एक लिंक चाही है |
| 5 | BOTZA | bad | 0.47 | वेबसाइट का लिंक डालो, पीडीएफ़ अपलोड करो, "क्रिएट बॉट" दबाओ। | वेप्साइट के लिंग डालो, Pdf Upload करो, Create Board दबाओ |
| 6 | KABIR | ok | 0.9 | [doubtful] बस? पिछला भी यही बोलता था… | बस पिच्छला भी यही बोलताता |
| 7 | BOTZA | ok | 0.87 | [confident] तो टेस्ट कर लो। | तो तेस्ट कर लो! |
| 8 | KABIR | ok | 0.85 | [mischievously] चलो, टेस्ट — "क्या आप चाँद पर भी मार्केटिंग करते हो?" | चलो, टेस्ट, खाए आप चान पर भी माकेटिं करते हो? |
| 9 | BOTZA | ok | 0.91 | [calm] ये आपकी जानकारी में नहीं है। मैं सिर्फ़ आपके डॉक्यूमेंट्स से जवाब देता हूँ, गेस नहीं। | यह आपकी जानकारी में नहीं है, मैं सर्फ आपके डोक्यमेंट से जबाब देता हूं, गेस नहीं. |
| 10 | BOTZA | ok | 0.86 | [excited] कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी एम में भेज दूँगा। | कमेंट करो बोट, और ये कैसे काम करता है, सारी दितेल्स में आपको दीम में पेज दुगा. |
| 11 | KABIR | ok | 0.83 | [thoughtful] तीन महीने, एक फ़्रीलांसर, एक चैटबॉट… [relieved] इस बार प्लग खींचने का मन ही नहीं हुआ। | तीन महीने एक फ्रीलान्सर एक चाट बोट इस भार प्लक खीचने का मनी नहीं हूँँ |

Line 5's end (क्रिएट बॉट दबाओ) was cut into line 7; moved back by hand at the 1.0-1.8 s pause. Line 5 reads 'bad' only because Whisper wrote PDF Upload / Create in Latin; all words are there.
