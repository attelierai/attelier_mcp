# attelier CLI

Deterministic Node 22 CLI for Attelier's App API, Inference API, AI Influencers, MCP bridge, and agent skills.

## Authenticate once

Create a **Workspace key** (`dir_…`) in **app.attelier.ai → Account → API Keys**, then save it locally (`0600` in `~/.config/attelier/mcp-token`):

```sh
attelier login
attelier doctor --json
```

Alternatively, set `ATTELIER_API_TOKEN` in the environment (and `ATTELIER_API_TOKEN_FILE` for staging or multi-account testing).

## Install curated skills (~400 tokens idle vs ~15,000+ for full MCP)

```sh
attelier skills list
attelier skills install --agent codex
attelier skills install --agent claude
```

## Generate media and videos

```sh
attelier models --json
attelier upload reference.png --mime image/png --json
attelier quote --model minimax/h3 --input params.json --json
# Explicit spend step with your own idempotency key:
attelier run --quote QUOTE_ID --idempotency-key req-001 --wait --timeout 600 --json
attelier jobs REQUEST_ID --json
attelier download REQUEST_ID --output result.mp4 --json
```

## AI Influencers

```sh
attelier influencers --json
attelier influencers CHARACTER_ID --json
attelier influencer-quote CHARACTER_ID --input scene.json --json
attelier influencer-run CHARACTER_ID --quote QUOTE_ID --idempotency-key inf-001 --json
```

## Workspace projects and MCP bridge

```sh
attelier usage --json
attelier projects --json
attelier mcp list --json
attelier mcp call inspect_project --args '{"projectId":"PROJECT_ID"}' --json
```

Exit codes: `0` success, `1` API/job/cancelled error (structured JSON on `stderr`), `2` local `--wait` timeout (never auto-retries spend; poll `jobs ID`).
