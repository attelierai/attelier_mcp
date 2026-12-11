---
name: attelier-edit
description: Inspect transcripts and coverage, compile camelCase timeline edits (cut, trim, transitions, graphics, audio level), review gates, and export Attelier projects. Use for editing existing projects.
---

# Attelier Edit

Edit existing Studio projects deterministically using `attelier-mcp --profile edit` (or `core` + `search_tools` / `call_tool`).

## Deterministic Loop

1. **Inspect & checkpoint**: Call `inspect_project` (`include: ["transcripts", "coverage"]`) to get `revision` and `plan.version`. Run `checkpoint_project` (`action: "create"`) before structural edits.
2. **Import / prepare**: Use `prepare_project` (or `import_media` + `analyze_asset` with `shots` / `transcription`). Keep brief updates pinned via `set_brief` (`expectedRevision` + `expectedPlanVersion`).
3. **Compile -> verify -> commit**: Build edits with `compile_edit` (camelCase args, seconds everywhere; supports `snap: "shot"` on `apply_transition`, `punch_in`, `add_graphic`, plus `add_air`). Inspect `simulation`, then call `commit_transaction` with `transactionRef` (within 10 minutes).
4. **Review & export**: Inspect pixels with `render_frame` / `render_range`, run `review_project` (`cut`, `rhythm`, `story`, `gates`), then `quote_job` (`kind: "render"`) -> confirm -> `start_job` -> `get_job`.

See [references/cutting.md](references/cutting.md) and [references/transitions-and-audio.md](references/transitions-and-audio.md).
