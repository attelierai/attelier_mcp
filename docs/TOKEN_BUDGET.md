# Attelier MCP & Skills Token Budget

Reproduce all measurements with `node scripts/measure-token-budget.mjs` (estimates use `Math.ceil(chars / 4)` over minified JSON schemas and YAML skill frontmatter).

## MCP Profiles (`tools/list`)

| Profile | Tools | Schema Bytes | Est. Tokens | Share of `full` | Savings |
|---|---:|---:|---:|---:|---:|
| `influencers` | 13 | 6,876 | 1,719 | 12.3% | -87.7% |
| `generate` | 17 | 9,052 | 2,263 | 16.2% | -83.8% |
| `core` (default) | 17 | 11,130 | 2,782 | 20.0% | -80.0% |
| `motion` | 18 | 13,272 | 3,318 | 23.8% | -76.2% |
| `edit` | 27 | 21,687 | 5,421 | 38.9% | -61.1% |
| `full` | 80 | 55,739 | 13,933 | 100.0% | 0.0% |

All non-`full` profiles include `search_tools` and `call_tool` so any scoped tool in the public catalog can be discovered and called without preloading all 80 schemas into every conversation turn.

## Skills Frontmatter & Guidance

- **Curated top-level `skills/` (5 skills):** 1,121 chars (**~281 est. tokens**) idle across `attelier-video`, `attelier-generate`, `attelier-edit`, `attelier-motion`, and `attelier-influencers`.
- **Internal Studio craft `kit/craft-skills/` (35 skills, staged into `@atte/kit` only):** 9,930 chars (**~2,483 est. tokens**), preserving Studio `skill-loader.ts` without polluting external agent skill directories (`-88.7%` idle skill overhead).
- **CLI + Curated Skills vs `full` MCP:** ~281 vs ~13,933 est. tokens (**-98.0%**).
- **Initialize guidance (`ATTE_EDITING_GUIDANCE`):** 655 bytes (**~164 est. tokens**).

## Media Image Block Suppression

`contact_sheet` and `motion_render` (`stillAtSeconds`) omit inline base64 PNG `image` blocks when an explicit `output` file path is passed unless `includeImage: true` is set explicitly, preventing unintended multi-hundred-kilobyte context spikes during batch inspection.
