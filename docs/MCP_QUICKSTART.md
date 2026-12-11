# Attelier MCP & CLI Quickstart

Connect Codex, Claude Code, or any MCP client to Attelier using a Workspace key (`dir_…`).

## 1. Create a Workspace key

Open **app.attelier.ai → Account → API Keys** and create a Workspace key (`dir_…`) with:
- `mcp` enabled for MCP tools (`mcp:read`, add `mcp:write` for editing/influencers, add `mcp:spend` for quoted jobs/renders).
- Optional REST scopes (`api:read`, `api:write`, `api:spend`) if using the `attelier` CLI directly.
- Set a credit spend limit and expiration (1 hour to 90 days, 30 days default).

## 2. Authenticate once

```sh
git clone https://github.com/attelierai/attelier_mcp.git
cd attelier_mcp
corepack pnpm@10.33.4 install --frozen-lockfile
corepack pnpm@10.33.4 build

node cli/bin/attelier.mjs login
node cli/bin/attelier.mjs doctor --json
```

`login` saves the Workspace key in `~/.config/attelier/mcp-token` with `0600` permissions without printing or copying it into project configs.

## 3. Choose your integration mode

### Option A: Curated Skills + Unified CLI (Lowest context overhead: ~281 tokens idle)

```sh
node cli/bin/attelier.mjs skills install --agent codex
# or: --agent claude
```

This installs the 5 curated skills (`attelier-video`, `attelier-generate`, `attelier-edit`, `attelier-motion`, `attelier-influencers`) and calls the REST endpoints via `attelier`.

### Option B: Profile-Scoped Stdio MCP (`--profile core` default: ~2,782 schema tokens)

```sh
node mcp/bin/attelier-mcp.js setup codex
# or: node mcp/bin/attelier-mcp.js setup claude
node mcp/bin/attelier-mcp.js doctor
```

By default, `setup` registers `attelier-mcp --profile core` (17 focused tools plus `search_tools` and `call_tool` to reach any remaining authenticated tool on demand). Pass `--profile generate`, `--profile edit`, `--profile motion`, `--profile influencers`, or `--profile full` if you want a dedicated surface preloaded.
