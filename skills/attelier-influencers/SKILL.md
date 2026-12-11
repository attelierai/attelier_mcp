---
name: attelier-influencers
description: Manage persistent Attelier AI Influencer characters, reference sheets, wardrobe/product bindings, and character-consistent photo or video generations. Use for repeatable persona workflows.
---

# Attelier AI Influencers

Create, maintain, and generate consistent character scenes with `attelier` CLI or `attelier-mcp --profile influencers` (also included in `core`).

## Workflow

1. **Discover characters & providers**: Call `list_influencers` (`attelier influencers --json`) and `get_influencer` (`attelier influencers <id> --json`) to get `character.revision` and bound asset IDs, plus `discover_atelier` for available image/video `providerId` values.
2. **Create or update profile**: Call `save_influencer` (requires `mcp:write`). Omit `influencerId` to create (`name`, optional `config`, `identityAssetId`, `referenceAssetId`, `itemAssetIds` up to 3); supply `influencerId` + `expectedRevision` to update.
3. **Price before generating**: Call `quote_influencer` (`attelier influencer-quote <id> --input params.json`) with `{ influencerId, expectedRevision, mode, providerId, prompt?, sceneId?, sourceAssetId?, videoAssetId?, parameters? }`, where `mode` is `sheet | scene | video | motion | swap`.
4. **Confirm & start**: Show the credit quote; once authorized, call `start_influencer_job` (`attelier influencer-run <id> --quote <quoteId> --idempotency-key <key>`) and poll `get_job { kind: "capability", jobId }`.

See [references/characters-and-modes.md](references/characters-and-modes.md).
