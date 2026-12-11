/** Small, authored visual recipes shared by Create, the API and future Atte callers. */
export const CREATE_STYLE_VERSION = 1;
export const CREATE_STYLE_CAPABILITIES = [
  "text_to_image",
  "image_to_image",
  "product_shot",
  "text_to_video",
  "image_to_video",
  "reference_to_video",
] as const;

export const CREATE_STYLES = [
  { id: "anime", name: "Anime", description: "Clean lines, painted worlds", hasPreviewAsset: true, accent: "#e85d75", recipe: "Polished 2D anime visual style with controlled line weight, clean cel shading, coherent proportions, and a painted atmospheric backdrop." },
  { id: "watercolor", name: "Watercolor", description: "Soft washes, paper texture", hasPreviewAsset: true, accent: "#4d8fd6", recipe: "Traditional watercolor on textured cold-press paper with translucent pigment washes, varied soft and crisp edges, and selective focal detail." },
  { id: "pixel-art", name: "Pixel art", description: "Crisp pixels, deliberate detail", hasPreviewAsset: true, accent: "#8b5cf6", recipe: "Cohesive pixel art on a consistent coarse grid with crisp unblurred pixels, readable clusters, a limited harmonious palette, and subtle dithering." },
  { id: "3d-render", name: "3D render", description: "Tactile shapes, soft light", hasPreviewAsset: true, accent: "#f59e0b", recipe: "Stylized tactile 3D render with sculpted forms, physically plausible contact shadows, soft global illumination, and clean material separation." },
  { id: "cinematic", name: "Cinematic", description: "Natural texture, film depth", hasPreviewAsset: true, accent: "#d97706", recipe: "Cinematic live-action film look with motivated directional lighting, organic texture, natural highlight rolloff, coherent optics, and atmospheric depth." },
  { id: "product-photo", name: "Product photo", description: "Precise detail, studio polish", hasPreviewAsset: true, accent: "#0d9488", recipe: "Commercial studio product photography with accurate geometry, crisp labels and logos, controlled specular reflections, and a clean visual hierarchy." },
  { id: "documentary-handheld", name: "Documentary", description: "Natural motion, candid grain", hasPreviewAsset: false, accent: "#52525b", recipe: "Observational 35mm documentary look with subtle natural grain, authentic ambient daylight, organic framing, and unvarnished realism." },
  { id: "neon-noir", name: "Neon noir", description: "Deep shadows, rain & neon", hasPreviewAsset: false, accent: "#db2777", recipe: "Moody neon-noir cinematography with deep velvet shadows, wet reflective surfaces, cyan-magenta practical glow, and sharp subject separation." },
] as const;

export type CreateStyleId = typeof CREATE_STYLES[number]["id"];
export type CreateStyle = typeof CREATE_STYLES[number];
export type CreateStyleSource = { id: CreateStyleId; version: number; sourcePrompt: string };
export const createStyleById = (id: unknown): CreateStyle | undefined => CREATE_STYLES.find((style) => style.id === id);
export const supportsCreateStyle = (capability: string): boolean =>
  (CREATE_STYLE_CAPABILITIES as readonly string[]).includes(capability);

/** Recover a reusable source from persisted job input or asset provenance. */
export const readCreateStyleSource = (value: unknown): CreateStyleSource | undefined => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return;
  const source = value as Record<string, unknown>;
  const style = createStyleById(source.id);
  if (!style || source.version !== CREATE_STYLE_VERSION || typeof source.sourcePrompt !== "string" || !source.sourcePrompt.trim() || source.sourcePrompt.length > 6_000) return;
  return { id: style.id, version: CREATE_STYLE_VERSION, sourcePrompt: source.sourcePrompt };
};

const REFERENCE_CAPABILITIES = new Set(["image_to_image", "product_shot", "image_to_video", "reference_to_video"]);

/** Pure and idempotent: the original text is authoritative, never an already expanded prompt. */
export const compileCreateStyleInput = (capability: string, input: unknown): unknown => {
  if (!input || typeof input !== "object" || Array.isArray(input) || !("createStyle" in input)) return input;
  const source = readCreateStyleSource(input.createStyle);
  if (!source) throw new Error("This style is unavailable or out of date. Choose a style again.");
  if (!supportsCreateStyle(capability)) throw new Error("Styles are available for image and video creation only.");
  const style = createStyleById(source.id)!;
  const cleanSource = source.sourcePrompt.trim();
  const base = REFERENCE_CAPABILITIES.has(capability)
    ? `${cleanSource} (while preserving the supplied subjects, identity, and layout).`
    : cleanSource;
  const prompt = base.includes(style.recipe) ? base : `${base} ${style.recipe}`;
  return {
    ...input,
    prompt,
    createStyle: source,
  };
};
