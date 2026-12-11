# Attelier MCP & Agent Kit

Connect Codex, Claude Code, or any MCP client to Attelier (`--profile core` uses 17 tools / ~2,782 tokens vs 80 tools / ~13,933 tokens for `full`, or install the 5 curated CLI skills for ~281 tokens idle).

## Quick start (Node.js 22.18+)

```sh
git clone https://github.com/attelierai/attelier_mcp.git
cd attelier_mcp
corepack pnpm@10.33.4 install --frozen-lockfile
corepack pnpm@10.33.4 build

# 1. Create a Workspace key (dir_...) in app.attelier.ai → Account → API Keys
node cli/bin/attelier.mjs login
node cli/bin/attelier.mjs doctor --json

# 2A. Register MCP in Codex or Claude Code (defaults to --profile core)
node mcp/bin/attelier-mcp.js setup codex
# Or: node mcp/bin/attelier-mcp.js setup claude
node mcp/bin/attelier-mcp.js doctor

# 2B. Or install the 5 curated agent skills for ultra-low-token CLI workflows
node cli/bin/attelier.mjs skills install --agent codex
# Or: --agent claude
```

If Corepack is unavailable, replace `corepack pnpm@10.33.4` with `npx --yes pnpm@10.33.4`. Restart your client after `setup` and check `/mcp`. See [MCP Quickstart](docs/MCP_QUICKSTART.md), [Token Budget](docs/TOKEN_BUDGET.md), and the [portable archive guide](mcp/INSTALL.md).

## Profiles

Pass `--profile <name>` or `ATTELIER_MCP_PROFILE=<name>`:
- `core` (default): project inspect/edit/review, generation, AI Influencers overview, `style_guide`, `search_tools`, `call_tool` (17 tools).
- `generate`: models, upload, quote/run/download, batch/jobs, AI Influencers generation + `search_tools`/`call_tool` (17 tools).
- `edit`: full timeline editing, transcripts, coverage, review, delivery packs + `search_tools`/`call_tool` (27 tools).
- `motion`: Remotion `motion_formats`, `motion_render`, `motion_source`, beat/media QC + `search_tools`/`call_tool` (18 tools).
- `influencers`: persistent character sheets, scenes, motion transfer, item swap + `search_tools`/`call_tool` (13 tools).
- `full`: all 80 public + local tools directly expanded.

## Repository layout

- `kit/`: `@atte/kit` — provider-neutral tools, policies, prompt profiles, cinema controls, and Studio craft skills (`kit/craft-skills/` staged during build).
- `mcp/`: `attelier-mcp` — profile-scoped stdio MCP bridge and onboarding (`setup`, `login`, `doctor`).
- `cli/`: `attelier` — deterministic REST + AI Influencers + MCP + skill installer CLI.
- `skills/`: 5 curated external agent skills (`attelier-video`, `attelier-generate`, `attelier-edit`, `attelier-motion`, `attelier-influencers`).
- `plugin/`: Claude Code plugin shipping the 5 curated skills and `--profile core` MCP config.
- `motion/` & `harness/`: `@attelier/motion` Remotion formats and Studio runtime.

```sh
pnpm build
pnpm typecheck
pnpm lint
pnpm test
pnpm generate:mcp-docs -- --check
node scripts/measure-token-budget.mjs
pnpm pack:release
```
