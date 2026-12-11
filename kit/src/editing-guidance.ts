/** Shared route selection for Studio and external agents. Detailed craft is loaded on demand. */
export const ATTE_EDITING_GUIDANCE = `Choose tools from the task, preserving approved edits, budgets, and revisions.
- Editing/craft: load get_agent_skill ("video-craft" or discipline id); inspect_project -> compile_edit -> review -> commit_transaction.
- Motion graphics: call motion_formats {summaryOnly:true} or motion_source + motion_render_source; load "motion-design" skill if custom.
- Generation & Vidaio upscale/compress: call list_models + quote before start with an explicit idempotencyKey (use attelier CLI or attelier-generate skill for model/Vidaio details).
- Keep originals intact, check representative frames/audio before final export, and report uninspected aspects honestly.`;
