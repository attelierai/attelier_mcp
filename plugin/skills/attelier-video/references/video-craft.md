# Attelier Video Craft Reference

- **One workspace project from start**: Use `list_projects` or `create_project` and keep source clips, renders, and checkpoints together (`https://app.attelier.ai/project/<id>`).
- **Show quote before spending**: Quote every generation or render job first (`quote_inference`, `quote_job`); 1 credit = $0.01. Never retry spend automatically on timeout.
- **Frame rates & judder**: Match sequence fps to generated clips (often 24 fps). If delivering 30/60 fps, conform clips first (`ffmpeg -vf minterpolate`) rather than repeating frames.
- **Dialogue & music**: Level dialogue evenly, cut on word boundaries from `get_asset_evidence` transcripts, and duck music cleanly under speech.
- **Verification before delivery**:
  - Run `review_project` (`level: "cut"`, `"rhythm"`, and `"gates"`) for Studio edits.
  - Run `review_video` + `contact_sheet` (`output: "sheet.png"`, pass `includeImage: true` only when inspecting pixels) on local/Motion renders.
