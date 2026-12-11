# Whole-Video Upscale & Compression (Vidaio)

1. Verify availability via `list_models` / `get_model`: look for `vidaio/upscale/standard|premium` (`upscaleFactor: 2|4`) or `vidaio/compress/standard|premium` (`compressionLevel: "Low"|"Medium"|"High"`).
2. For local files: call `upload_inference` (CLI: `attelier upload file.mp4 --mime video/mp4 --json`), take `{ id }`, and set `videoUploadUrl: "/v1/uploads/<id>/content"`. Never pass local file paths or `upload://` URIs.
3. For assets already in Studio Library: prefer `discover_atelier` -> `quote_job` (`capability: "video_upscale"` or `"video_compress"`) with the asset's `source.url`, `providerId`, and `routingTier: "manual"`.
4. Quote first, confirm credits, start once with explicit `idempotencyKey`, poll to completion, download to a new path, and import separately (`import_media`) keeping the original intact.
