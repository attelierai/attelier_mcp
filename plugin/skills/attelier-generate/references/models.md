# Model Selection Reference

Always read `list_models` (`attelier models --json`) before choosing a model ID. Name models by product name and never estimate credit cost without `quote_inference`:

- **Drafts & fast iteration**: Lowest-cost image/video models or `MiniMax H3` (fast turnaround) for composition tests.
- **Realism & physical motion**: Premium video models (`Seedance 2.5`, `Kling 3`, `Wan 3.0`) after validating the shot.
- **Character/product consistency**: Generate an approved anchor still first, then animate via image-to-video or `attelier-influencers`.
- **Voice & audio**: Use catalogue `voiceId` when listed; check `sfx_library` before generating sound effects.
