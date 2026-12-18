# ai-videos

Botza reel system: viral-reel rulebook, two-voice Hindi scripts, ElevenLabs audio pipeline and 3D character builder.

- `reel-rules/`: `RULEBOOK.md` (learned by `/learn-reel`)
- `scripts/`: day01–day50 reel scripts + story bank (`/script`)
- `.claude/skills/`: `learn-reel`, `script`, `voice` (paste sheet → split → Whisper check → day folder)
- `3d-models/`: `CAST.md` + `_build/` (code that generates the character and Botza .glb models; run `npm install` there)
- `reels/dayNN/`: `script.md` + `SCENE.md` per day (audio and models are not in git)

Secrets live in `.env` (not committed).
