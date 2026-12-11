export const MCP_PROFILES = ["core", "generate", "edit", "motion", "influencers", "full"] as const;
export type McpProfile = typeof MCP_PROFILES[number];

export const parseMcpProfile = (raw: string | undefined): McpProfile => {
  const value = raw?.trim().toLowerCase();
  if (!value) return "core";
  if ((MCP_PROFILES as readonly string[]).includes(value)) return value as McpProfile;
  throw new Error(`Unknown MCP profile "${raw}". Expected one of: ${MCP_PROFILES.join(", ")}.`);
};

export const PROFILE_TOOLS: Readonly<Record<Exclude<McpProfile, "full">, {
  remote: readonly string[];
  local: readonly string[];
  includeDiscoveryMeta?: boolean;
}>> = {
  core: {
    remote: [
      "discover_atelier",
      "list_projects",
      "inspect_project",
      "prepare_project",
      "compile_edit",
      "commit_transaction",
      "review_project",
      "list_models",
      "quote_inference",
      "start_inference",
      "get_inference",
      "download_inference",
      "list_influencers",
    ],
    local: ["style_guide", "record_preference"],
    includeDiscoveryMeta: true,
  },
  generate: {
    remote: [
      "discover_atelier",
      "list_models",
      "get_model",
      "upload_inference",
      "quote_inference",
      "start_inference",
      "get_inference",
      "cancel_inference",
      "download_inference",
      "list_influencers",
      "quote_influencer",
      "start_influencer_job",
      "quote_job",
      "start_job",
      "get_job",
    ],
    local: [],
    includeDiscoveryMeta: true,
  },
  edit: {
    remote: [
      "list_agent_skills",
      "get_agent_skill",
      "list_projects",
      "create_project",
      "inspect_project",
      "prepare_project",
      "set_brief",
      "get_brief",
      "import_media",
      "search_media",
      "get_asset_evidence",
      "analyze_asset",
      "compile_edit",
      "simulate_transaction",
      "commit_transaction",
      "checkpoint_project",
      "render_frame",
      "render_range",
      "review_project",
      "delivery_pack",
      "quote_job",
      "start_job",
      "get_job",
    ],
    local: ["style_guide", "record_preference"],
    includeDiscoveryMeta: true,
  },
  motion: {
    remote: ["list_projects", "inspect_project", "import_media", "motion_source", "motion_render_source", "get_job"],
    local: [
      "style_guide",
      "record_preference",
      "motion_formats",
      "motion_render",
      "analyze_music",
      "probe_media",
      "find_moments",
      "contact_sheet",
      "review_video",
      "sfx_library",
    ],
    includeDiscoveryMeta: true,
  },
  influencers: {
    remote: [
      "discover_atelier",
      "list_models",
      "upload_inference",
      "list_influencers",
      "get_influencer",
      "save_influencer",
      "quote_influencer",
      "start_influencer_job",
      "get_inference",
      "download_inference",
      "get_job",
    ],
    local: [],
    includeDiscoveryMeta: true,
  },
};

export const SEARCH_TOOLS_DECLARATION = {
  name: "search_tools",
  description: "Search all public Attelier MCP tools beyond the active profile (pipelines, series, batch, delivery, localization, extra local tools) and return their exact schemas.",
  inputSchema: {
    type: "object",
    properties: {
      query: { type: "string", description: "Optional keyword filter across tool names and descriptions (omit to list categories/summaries)." },
      category: { type: "string", enum: ["discover", "read", "edit", "review", "render", "generate", "admin", "local"] },
      limit: { type: "integer", minimum: 1, maximum: 80 },
    },
    additionalProperties: false,
  },
} as const;

export const CALL_TOOL_DECLARATION = {
  name: "call_tool",
  description: "Invoke any authenticated public Attelier tool discovered via search_tools, enforcing the same scope and allowlist checks.",
  inputSchema: {
    type: "object",
    properties: {
      name: { type: "string", minLength: 1, maxLength: 64 },
      arguments: { type: "object", description: "Arguments object for the target tool." },
    },
    required: ["name"],
    additionalProperties: false,
  },
} as const;
