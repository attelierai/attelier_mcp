# Transitions, Lower Thirds & Audio Reference

- **Transitions**: Use `apply_transition { fit: "speech", maxHandleSeconds }` and pass `snap: "shot"` when shot analysis exists; inspect `prepared.clampedBy` before committing.
- **Audio & dialogue**: Level clips within ~1 dB (`level_dialogue`), apply 0.08 s fades at speech cuts, and ensure music ducks cleanly under narration.
- **Lower thirds**: Use preset `documentary-box`, place only where the speaker is clearly framed (never across internal shot changes), and render a frame inside each graphic (`render_frame`) to verify positioning.
- **Review levels**:
  - `cut`: boundary integrity and technical checks (free).
  - `rhythm`: deterministic pacing + ready-to-compile `add_air` suggestions (free).
  - `story`: script coverage check (free).
  - `frames`: bounded frame inspection (`checks: ["eyeline", "jump"]`, spends).
  - `gates`: final pre-export validation.
