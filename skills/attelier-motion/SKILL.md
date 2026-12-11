---
name: attelier-motion
description: Build Remotion videos and animated titles in Attelier using motion_formats or custom single-file TSX compositions, beat-synced music, and frame inspection. Use for motion graphics.
---

# Attelier Motion

Create data-driven, beat-synced Remotion motion graphics locally or on Studio using `attelier-mcp --profile motion` (or `core` + `search_tools` / `call_tool`).

## Workflow

1. **Choose format first**: Call `motion_formats { summaryOnly: true }` to browse formats, then `motion_formats { format: "<id>" }` for the full spec and guide. Write custom TSX (`motion_source` + `motion_render_source`) only when no format fits.
2. **Analyze media & music**: Run `probe_media`, `find_moments`, `contact_sheet { output: "sheet.png" }`, `analyze_music` (beat grid & drop offset), and `sfx_library`. Pass `includeImage: true` on `contact_sheet` / `motion_render` only when inspecting pixels.
3. **Iterate on stills before full render**: Render key beat boundaries with `motion_render` (`stillAtSeconds` + `includeImage: true`) -> verify `review_video` + `contact_sheet` -> render final `web` or `master` MP4 -> `import_media` into the project.

See [references/motion-formats.md](references/motion-formats.md) and [references/custom-tsx.md](references/custom-tsx.md).
