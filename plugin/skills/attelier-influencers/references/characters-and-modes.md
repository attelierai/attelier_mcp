# AI Influencers Contract Reference

## Generation Modes (`mode`)
- `sheet`: Generate or refine a two-view character reference sheet (`image_to_image` if references exist, else `text_to_image`).
- `scene`: Generate a studio/editorial portrait or scene interacting with up to 3 bound `itemAssetIds` (`image_to_image`).
- `video`: Animate an approved portrait or `sourceAssetId` (`image_to_video` or `reference_to_video`).
- `motion`: Transfer movement/camera from `videoAssetId` onto the character (`reference_to_video` with `videoUploadUrls`).
- `swap`: Replace wardrobe/product objects inside `videoAssetId` using bound `itemAssetIds`.

## Guardrails
- `save_influencer` requires `expectedRevision` on updates (returns 409 if stale).
- `quote_influencer` requires current `expectedRevision`, valid `mode`, and an available `providerId` from `discover_atelier`.
- `start_influencer_job` requires `mcp:spend` (REST: `api:spend`) and an explicit unique `idempotencyKey`.
