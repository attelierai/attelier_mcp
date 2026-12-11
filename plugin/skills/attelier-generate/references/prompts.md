# Prompting Reference

Write one clear shot per prompt in English (preserving user names/copy verbatim):

1. **Subject**: Core identity, material, wardrobe, color, brand-free framing.
2. **Action**: Single continuous verb (`drifts`, `pours`, `turns to camera`).
3. **Setting & time**: Location, atmosphere, time of day.
4. **Camera**: Shot size (`wide`, `medium`, `close-up`, `macro`), angle (`low`, `eye level`), movement (`static`, `slow push-in`, `tracking`, `orbit`, `handheld`).
5. **Lens & light**: Focal feel (`24mm wide`, `85mm shallow DOF`) + light (`golden-hour backlight`, `soft window light`, `neon rim light`).
6. **Style**: Single visual treatment (`cinematic`, `photographic`, `3D render`).

Put duration, resolution, and aspect ratio in parameters rather than prompt prose.
For **image-to-video**, describe motion and camera only — the uploaded still already sets style and look.
When negative prompting is supported, pass `negativePrompt` cleanly rather than stuffing negations into positive prose.
