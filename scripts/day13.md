# Day 13 · STORY · Photographer
**Title:** Next month pakka
**Voice 1:** ROHAN · **Voice 2:** BOTZA · **Emotion:** comedy · **Feature:** setup (no developer, no coding) + updates

Rohan wedding photographer hai. Shoot ke beech phone pe "album package mein hai?" ki barsaat, aur chatbot ka plan? "Agle mahine pakka." Ye line saal bhar se chal rahi hai. Phir Mummy wahi sawaal poochti hain…

## Dialogue (play order)
1. **ROHAN:** "अगले महीने पक्का" -- ये लाइन मैं पूरे बारह महीने से बोल रहा हूँ।
2. **ROHAN:** शादी का शूट चालू, और फ़ोन पर -- "एल्बम पैकेज में है?", "प्री-वेडिंग अलग?"
3. **ROHAN:** सोचता हूँ, वेबसाइट पर चैटबॉट लगाऊँगा… अगले महीने।
4. **ROHAN:** आज मम्मी ने भी पूछा, "बेटा, वो चैटबॉट?" मैंने कहा -- "अगले महीने!"
5. **BOTZA:** अगला महीना क्यों, रोहन? मैं बॉटज़ा -- आज ही करते हैं।
6. **BOTZA:** बस वेबसाइट का लिंक दो, पैकेज की पीडीएफ़ जोड़ो, और "क्रिएट बॉट"।
7. **ROHAN:** रुको… पर शादी के सीज़न में पैकेज तो रोज़ बदलते हैं!
8. **BOTZA:** तो अंदर ही अपडेट कर दो, जवाब उसी पल बदलेगा -- ना डेवलपर, ना कोडिंग।
9. **BOTZA:** कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
10. **ROHAN:** मम्मी ने फिर पूछा, "अगले महीने?"… मैंने कहा, "नहीं मम्मी -- हो गया!"

## ElevenLabs: Voice 1 · ROHAN
```
"अगले महीने पक्का" -- ये लाइन मैं पूरे बारह महीने से बोल रहा हूँ।

शादी का शूट चालू, और फ़ोन पर -- "एल्बम पैकेज में है?", "प्री-वेडिंग अलग?"

सोचता हूँ, वेबसाइट पर चैटबॉट लगाऊँगा… अगले महीने।

आज मम्मी ने भी पूछा, "बेटा, वो चैटबॉट?" मैंने कहा -- "अगले महीने!"

रुको… पर शादी के सीज़न में पैकेज तो रोज़ बदलते हैं!

मम्मी ने फिर पूछा, "अगले महीने?"… मैंने कहा, "नहीं मम्मी -- हो गया!"
```

## ElevenLabs: Voice 2 · BOTZA
```
अगला महीना क्यों, रोहन? मैं बॉटज़ा -- आज ही करते हैं।

बस वेबसाइट का लिंक दो, पैकेज की पीडीएफ़ जोड़ो, और "क्रिएट बॉट"।

तो अंदर ही अपडेट कर दो, जवाब उसी पल बदलेगा -- ना डेवलपर, ना कोडिंग।

कमेंट करो बॉट, और ये कैसे काम करता है, सारी डिटेल्स मैं आपको डी-एम में भेज दूँगा।
```

## Notes
- **Loops:**
  - Hook: "अगले महीने पक्का… बारह महीने से" (everyone has a line like this)
  - Intensifier: client questions mid-shoot, and even Mummy is asking
  - Head Fake: Mummy's "अगले महीने?" sets up the same excuse; this time the answer is "हो गया"
  - Re-hook: "सीज़न में पैकेज तो रोज़ बदलते हैं!" (the photographer's own pain, not the stock "developer?" doubt)
  - Loop-back: the excuse line returns, finally broken
- **On-screen text:**
  - a calendar flipping 12 months, each stamped "अगले महीने"
  - setup card: "लिंक + पीडीएफ़ → क्रिएट बॉट · नो कोडिंग"
  - Mummy's chat: "अगले महीने?" → "हो गया! ✅"
- **Voice settings:** ROHAN stability ~35% (sheepish, comic) · BOTZA ~50% (playful nudge)
- **Rules used:** H1, R1, R2, R3, E1, X1 · **Words:** 122 · **~44 s**
