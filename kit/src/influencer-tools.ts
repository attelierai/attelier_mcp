export const INFLUENCER_TOOLS = [
  {
    name: "list_influencers",
    description: "List persistent AI Influencer characters saved in this workspace (id, name, revision, reference status).",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_influencer",
    description: "Read one AI Influencer character, its attached reference portraits/items, and recent generation runs.",
    inputSchema: {
      type: "object",
      properties: {
        influencerId: { type: "string", minLength: 1, maxLength: 120 },
      },
      required: ["influencerId"],
      additionalProperties: false,
    },
  },
  {
    name: "save_influencer",
    description: "Create (omit influencerId, supply name) or update (supply influencerId and expectedRevision) an AI Influencer character profile and reference asset bindings. Requires mcp:write.",
    inputSchema: {
      type: "object",
      properties: {
        influencerId: { type: "string", minLength: 1, maxLength: 120 },
        name: { type: "string", minLength: 1, maxLength: 80 },
        config: {
          type: "object",
          description: "Optional character type, visualStyle (photographic|illustrated), selections, brief, seed, and referenceLayout (image|sheet).",
        },
        identityAssetId: { type: "string", minLength: 1, maxLength: 200 },
        referenceAssetId: { type: "string", minLength: 1, maxLength: 200 },
        itemAssetIds: { type: "array", maxItems: 3, items: { type: "string", minLength: 1, maxLength: 200 } },
        expectedRevision: { type: "integer", minimum: 0 },
      },
      additionalProperties: false,
    },
  },
  {
    name: "quote_influencer",
    description: "Price a sheet, scene, video, motion, or swap generation starring a saved AI Influencer character without spending credits. Requires expectedRevision from get_influencer.",
    inputSchema: {
      type: "object",
      properties: {
        influencerId: { type: "string", minLength: 1, maxLength: 120 },
        expectedRevision: { type: "integer", minimum: 0 },
        mode: { type: "string", enum: ["sheet", "scene", "video", "motion", "swap"] },
        providerId: { type: "string", minLength: 1, maxLength: 200 },
        prompt: { type: "string", maxLength: 4000 },
        sceneId: { type: "string", maxLength: 120 },
        sourceAssetId: { type: "string", minLength: 1, maxLength: 200 },
        videoAssetId: { type: "string", minLength: 1, maxLength: 200 },
        parameters: {
          type: "object",
          description: "Optional aspectRatio, durationSeconds, resolution, seed, generateAudio, or bitrateMode.",
        },
      },
      required: ["influencerId", "expectedRevision", "mode", "providerId"],
      additionalProperties: false,
    },
  },
  {
    name: "start_influencer_job",
    description: "Start a quoted AI Influencer generation idempotently; this is the spend point and requires mcp:spend.",
    inputSchema: {
      type: "object",
      properties: {
        influencerId: { type: "string", minLength: 1, maxLength: 120 },
        quoteId: { type: "string", minLength: 1, maxLength: 200 },
        reservationId: { type: "string", minLength: 1, maxLength: 200 },
        idempotencyKey: { type: "string", minLength: 8, maxLength: 200 },
      },
      required: ["influencerId", "quoteId", "idempotencyKey"],
      additionalProperties: false,
    },
  },
] as const;
