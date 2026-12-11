import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ATTE_PUBLIC_TOOLS } from "../kit/dist/public-tools.js";
import { ATTE_EDITING_GUIDANCE } from "../kit/dist/editing-guidance.js";
import { LOCAL_TOOLS } from "../mcp/dist/local-tools.js";
import {
  CALL_TOOL_DECLARATION,
  MCP_PROFILES,
  PROFILE_TOOLS,
  SEARCH_TOOLS_DECLARATION,
} from "../mcp/dist/profiles.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tokensOf = (text) => Math.ceil(text.length / 4);

const frontmatterTokens = (skillsDir) => {
  const entries = readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));
  let chars = 0;
  for (const entry of entries) {
    const file = path.join(skillsDir, entry.name, "SKILL.md");
    const raw = readFileSync(file, "utf8");
    const match = /^---\n[\s\S]*?\n---/.exec(raw);
    chars += match ? match[0].length : raw.length;
  }
  return { count: entries.length, chars, estTokens: tokensOf("x".repeat(chars)) };
};

const allRemote = ATTE_PUBLIC_TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema }));
const allLocal = LOCAL_TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema }));
const fullTools = [...allRemote, ...allLocal];

const profileStats = MCP_PROFILES.map((profile) => {
  if (profile === "full") {
    const json = JSON.stringify(fullTools);
    return { profile, tools: fullTools.length, bytes: Buffer.byteLength(json), estTokens: tokensOf(json) };
  }
  const spec = PROFILE_TOOLS[profile];
  const remoteSet = new Set(spec.remote);
  const localSet = new Set(spec.local);
  const tools = [
    ...allRemote.filter(({ name }) => remoteSet.has(name)),
    ...allLocal.filter(({ name }) => localSet.has(name)),
    ...(spec.includeDiscoveryMeta ? [SEARCH_TOOLS_DECLARATION, CALL_TOOL_DECLARATION] : []),
  ];
  const json = JSON.stringify(tools);
  return { profile, tools: tools.length, bytes: Buffer.byteLength(json), estTokens: tokensOf(json) };
});

const curatedSkills = frontmatterTokens(path.join(root, "skills"));
const studioCraftSkills = frontmatterTokens(path.join(root, "kit", "craft-skills"));
const fullStats = profileStats.find((s) => s.profile === "full");
const coreStats = profileStats.find((s) => s.profile === "core");

const report = {
  mcpProfiles: profileStats.map((entry) => ({
    ...entry,
    vsFullPct: Number(((entry.estTokens / fullStats.estTokens) * 100).toFixed(1)),
  })),
  skillsFrontmatter: {
    curatedTopLevel: curatedSkills,
    studioCraftInternal: studioCraftSkills,
    skillsReductionPct: Number((((studioCraftSkills.estTokens - curatedSkills.estTokens) / studioCraftSkills.estTokens) * 100).toFixed(1)),
  },
  editingGuidance: {
    bytes: Buffer.byteLength(ATTE_EDITING_GUIDANCE),
    estTokens: tokensOf(ATTE_EDITING_GUIDANCE),
  },
  coreReductionPct: Number((((fullStats.estTokens - coreStats.estTokens) / fullStats.estTokens) * 100).toFixed(1)),
  skillsPlusCliEstTokens: curatedSkills.estTokens,
  cliVsFullMcpReductionPct: Number((((fullStats.estTokens - curatedSkills.estTokens) / fullStats.estTokens) * 100).toFixed(1)),
};

console.log(JSON.stringify(report, null, 2));
