---
name: attelier-video
description: Plan, generate, assemble, review, and deliver finished Attelier videos via CLI or MCP, applying house and personal style guides. Use when making an end-to-end video.
---

# Attelier Video

Create, assemble, and deliver finished videos in Attelier without bloated tool schemas.

## Workflow

1. **Authenticate & taste**: Ensure credentials exist (`attelier doctor` or MCP `style_guide`). Follow the user's saved taste rules first, then house taste.
2. **Project & brief**: Call `list_projects` / `create_project`, `inspect_project` (track `revision` and `plan.version`), and save the brief (`set_brief` or `prepare_project`).
3. **Source & generate**: Generate missing clips via `list_models` -> `quote_inference` -> explicit confirmation -> `start_inference` (unique `idempotencyKey`) -> `get_inference` -> `download_inference` (`attelier` CLI equivalents: `models`, `quote`, `run`, `download`). See [references/prompts.md](references/prompts.md) and [references/models.md](references/models.md).
4. **Assemble & verify**: Prefer `motion_formats` + `motion_render` when a format fits, or `compile_edit` -> inspect `simulation` -> `commit_transaction`. Check stems/renders with `review_project`, `review_video`, and `contact_sheet` (`output` path avoids returning unneeded base64 images).
5. **Deliver**: Import final MP4 (`import_media`), create a named checkpoint (`checkpoint_project`), and report real job credits and render duration from receipts.

Read [references/video-craft.md](references/video-craft.md) for craft standards and [references/vidaio.md](references/vidaio.md) for whole-video upscaling or compression.
