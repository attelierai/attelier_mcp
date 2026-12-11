# Deterministic Cutting Reference

- All `compile_edit.calls[].arguments` use **camelCase** and **seconds**.
- `inspect_project` with `include: ["transcripts", "coverage"]` shows word-level timecodes and `notShot` script gaps.
- Cut on clean word boundaries (`split_clip`, `trim_clip`, `ripple_trim_clip { offsetSeconds }`, `move_clip`, `add_air { atCutSeconds, seconds }`).
- Fonts (`.ttf`, `.otf`, `.woff2`) imported via `import_media` enter Project Media (`mediaType: "font"`) and are referenced by `style.fontAssetId`.
- Raw transactions (`addAsset`, `replaceElement`) require `simulate_transaction` before `commit_transaction`.
