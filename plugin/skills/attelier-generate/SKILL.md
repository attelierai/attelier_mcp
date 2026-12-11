---
name: attelier-generate
description: Select models, craft camera/lighting prompts, quote, run idempotently, and upscale or compress images, video, audio, or voice on Attelier. Use for standalone media generation.
---

# Attelier Generate

Generate images, video clips, voice, or music on Attelier via `attelier` CLI or `attelier-mcp --profile generate`.

## CLI vs MCP

- **Lightweight shell workflow (zero MCP schema overhead)**:
  1. `attelier models --json`
  2. `attelier upload reference.png --mime image/png --json` (optional image/video input)
  3. `attelier quote --model MODEL_ID --input params.json --json`
  4. Show credit price; once approved: `attelier run --quote QUOTE_ID --idempotency-key my-key-1 --wait --json`
  5. `attelier download REQUEST_ID --output generated/out.mp4 --json`
- **MCP workflow (`--profile generate` or `core`)**: `list_models` -> `upload_inference` -> `quote_inference` -> confirm credits -> `start_inference` -> poll `get_inference` -> `download_inference` (`downloadTo`).

## Rules

- Always quote first; never invoke `start_inference` or `attelier run` without explicit confirmation and a unique `idempotencyKey`.
- On local wait timeout (CLI exit code `2`), never re-quote or generate a new key — poll `attelier jobs REQUEST_ID` or `get_inference`.
- See [references/prompts.md](references/prompts.md) for camera/lighting prompt formula, [references/models.md](references/models.md) for model tiers, and [references/vidaio.md](references/vidaio.md) for video upscale/compression.
