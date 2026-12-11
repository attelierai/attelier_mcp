/** Model-family prompting profiles shared by Create, Atte, and API callers. */
export type ModelPromptFamily =
  | "kling"
  | "seedance"
  | "wan"
  | "minimax"
  | "veo"
  | "flux"
  | "nano-banana"
  | "seedream"
  | "ideogram"
  | "recraft"
  | "generic";

export type ModelPromptProfile = {
  family: ModelPromptFamily;
  maxChars: number;
  supportsNativeNegativePrompt: boolean;
  cameraSyntax: "brackets" | "natural";
  guidance: string;
};

const PROFILES: Readonly<Record<ModelPromptFamily, ModelPromptProfile>> = {
  kling: {
    family: "kling",
    maxChars: 2_500,
    supportsNativeNegativePrompt: true,
    cameraSyntax: "natural",
    guidance: "Use chronological cause-and-effect motion with one clear camera move, concrete textures, quoted speech if spoken, and synchronized ambient sound when audio is enabled.",
  },
  seedance: {
    family: "seedance",
    maxChars: 5_000,
    supportsNativeNegativePrompt: false,
    cameraSyntax: "natural",
    guidance: "Structure subject, setting, action, camera, lighting, and atmosphere cleanly; reference multi-subject assets with @Image1, @Image2 when supplied, and use clean multi-shot beat transitions on longer durations.",
  },
  wan: {
    family: "wan",
    maxChars: 5_000,
    supportsNativeNegativePrompt: true,
    cameraSyntax: "natural",
    guidance: "Follow Subject -> Setting -> Physical Action -> Camera Movement -> Lighting/Style order with natural textures and coherent physical motion.",
  },
  minimax: {
    family: "minimax",
    maxChars: 5_000,
    supportsNativeNegativePrompt: false,
    cameraSyntax: "brackets",
    guidance: "Lead with kinetic physical verbs and place any explicit camera movement command in square brackets (e.g. [Push in], [Pan left], [Tracking shot], [Static shot]).",
  },
  veo: {
    family: "veo",
    maxChars: 5_000,
    supportsNativeNegativePrompt: false,
    cameraSyntax: "natural",
    guidance: "Emphasize atmosphere, natural real-world physics, continuous single-take camera motion, and acoustic ambiance; avoid abrupt jump cuts.",
  },
  flux: {
    family: "flux",
    maxChars: 5_000,
    supportsNativeNegativePrompt: true,
    cameraSyntax: "natural",
    guidance: "Write crisp photographic natural language describing foreground/background composition, tactile surfaces, lens depth, and motivated lighting; avoid keyword tag-spam.",
  },
  "nano-banana": {
    family: "nano-banana",
    maxChars: 4_000,
    supportsNativeNegativePrompt: false,
    cameraSyntax: "natural",
    guidance: "Keep layout explicit and direct: subject, background/setting, palette/materials, and exact quoted typography when text appears.",
  },
  seedream: {
    family: "seedream",
    maxChars: 4_000,
    supportsNativeNegativePrompt: false,
    cameraSyntax: "natural",
    guidance: "Focus on cohesive editorial composition, surface micro-texture, tonal hierarchy, and stillness without temporal motion verbs.",
  },
  ideogram: {
    family: "ideogram",
    maxChars: 2_048,
    supportsNativeNegativePrompt: false,
    cameraSyntax: "natural",
    guidance: "Keep instructions under 2,048 characters with explicit typography in quotes, clear layout zones, and clean graphic/photographic finish without camera-movement verbs.",
  },
  recraft: {
    family: "recraft",
    maxChars: 2_048,
    supportsNativeNegativePrompt: false,
    cameraSyntax: "natural",
    guidance: "Describe clean visual geometry, cohesive palette, material finish, and static composition concisely.",
  },
  generic: {
    family: "generic",
    maxChars: 5_000,
    supportsNativeNegativePrompt: false,
    cameraSyntax: "natural",
    guidance: "Describe concrete visual details, optical depth, motivated lighting, and coherent action without filler buzzwords.",
  },
};

export const modelPromptProfileFor = (
  modelId?: string,
  canonicalModelId?: string,
): ModelPromptProfile => {
  const key = `${modelId ?? ""} ${canonicalModelId ?? ""}`.toLowerCase();
  if (/kling/.test(key)) return PROFILES.kling;
  if (/seedance/.test(key)) return PROFILES.seedance;
  if (/wan/.test(key)) return PROFILES.wan;
  if (/minimax|hailuo|\bh3\b/.test(key)) return PROFILES.minimax;
  if (/veo/.test(key)) return PROFILES.veo;
  if (/nano-banana/.test(key)) return PROFILES["nano-banana"];
  if (/seedream/.test(key)) return PROFILES.seedream;
  if (/ideogram/.test(key)) return PROFILES.ideogram;
  if (/recraft/.test(key)) return PROFILES.recraft;
  if (/flux/.test(key)) return PROFILES.flux;
  return PROFILES.generic;
};
