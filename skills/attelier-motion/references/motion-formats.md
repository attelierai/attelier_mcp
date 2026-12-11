# Motion Formats & Local QC Reference

- `motion_formats` returns tested Remotion templates (`shootout`, comparisons, newscast, etc.). Always read the chosen format's full `example` before authoring JSON specs.
- `analyze_music` gives BPM, beat timestamps, and `suggestedOffsetBeats` so drops align with transitions.
- Pass explicit `output` paths to `motion_render` and `contact_sheet`; by default this omits inline base64 image payloads to keep agent context lean. Set `includeImage: true` when you need visual inspection of that output.
- Always run `review_video` on the final MP4 before `import_media` to catch black spans, flash cuts, judder, or audio clipping.
