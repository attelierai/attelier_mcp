import type { ModelPromptProfile } from "./model-prompt-profiles.js";

/** Structured camera, framing, optics, and lighting controls for Create & Atte. */
export const CINEMA_CAMERA_MOVES = [
  { id: "static", label: "Static", natural: "locked-off static camera", bracket: "[Static shot]" },
  { id: "push-in", label: "Push in", natural: "smooth slow dolly push-in", bracket: "[Push in]" },
  { id: "pull-out", label: "Pull out", natural: "smooth slow dolly pull-out", bracket: "[Pull out]" },
  { id: "pan-left", label: "Pan left", natural: "steady horizontal pan left", bracket: "[Pan left]" },
  { id: "pan-right", label: "Pan right", natural: "steady horizontal pan right", bracket: "[Pan right]" },
  { id: "orbit", label: "Orbit", natural: "curved orbit arc around the subject", bracket: "[Orbit]" },
  { id: "tracking", label: "Tracking", natural: "smooth lateral tracking movement alongside subject", bracket: "[Tracking shot]" },
  { id: "handheld", label: "Handheld", natural: "subtle organic handheld documentary drift", bracket: "[Handheld]" },
  { id: "crane-drone", label: "Crane / Aerial", natural: "sweeping rising crane shot", bracket: "[Crane up]" },
] as const;

export const CINEMA_FRAMINGS = [
  { id: "close-up", label: "Close-up", clause: "tight close-up framing" },
  { id: "medium", label: "Medium", clause: "balanced medium shot framing" },
  { id: "wide", label: "Wide", clause: "expansive wide-angle environmental framing" },
  { id: "macro", label: "Macro", clause: "extreme macro detail framing" },
] as const;

export const CINEMA_LENSES = [
  { id: "24mm-wide", label: "24mm Wide", clause: "crisp 24mm wide perspective with deep environmental context" },
  { id: "50mm-natural", label: "50mm Natural", clause: "natural 50mm field of view with balanced depth" },
  { id: "85mm-bokeh", label: "85mm f/1.4", clause: "shallow depth of field with creamy out-of-focus background separation" },
  { id: "anamorphic", label: "Anamorphic", clause: "widescreen anamorphic optics with oval bokeh and subtle horizontal flare" },
] as const;

export const CINEMA_LIGHTINGS = [
  { id: "natural-daylight", label: "Daylight", clause: "balanced natural daylight with soft atmospheric fill" },
  { id: "golden-hour", label: "Golden hour", clause: "warm low-angle golden hour sunlight with gentle rim glow" },
  { id: "soft-window", label: "Soft window", clause: "directional soft window key light with smooth shadow falloff" },
  { id: "studio-key", label: "Studio key", clause: "sculpted commercial studio key light and crisp specular control" },
  { id: "neon-night", label: "Neon night", clause: "practical neon night lighting reflecting across damp surfaces" },
  { id: "high-contrast-noir", label: "Noir", clause: "high-contrast chiaroscuro lighting with deep dramatic shadows" },
] as const;

export type CinemaCameraMove = typeof CINEMA_CAMERA_MOVES[number]["id"];
export type CinemaFraming = typeof CINEMA_FRAMINGS[number]["id"];
export type CinemaLens = typeof CINEMA_LENSES[number]["id"];
export type CinemaLighting = typeof CINEMA_LIGHTINGS[number]["id"];

export type CinemaControls = {
  cameraMove?: CinemaCameraMove | undefined;
  framing?: CinemaFraming | undefined;
  lens?: CinemaLens | undefined;
  lighting?: CinemaLighting | undefined;
};

const CINEMA_CAPABILITIES = new Set([
  "text_to_image", "image_to_image", "product_shot",
  "text_to_video", "image_to_video", "reference_to_video",
]);

export const supportsCinemaControls = (capability: string): boolean => CINEMA_CAPABILITIES.has(capability);

export const readCinemaControls = (value: unknown): CinemaControls | undefined => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const raw = value as Record<string, unknown>;
  const cameraMove = CINEMA_CAMERA_MOVES.find((item) => item.id === raw.cameraMove)?.id;
  const framing = CINEMA_FRAMINGS.find((item) => item.id === raw.framing)?.id;
  const lens = CINEMA_LENSES.find((item) => item.id === raw.lens)?.id;
  const lighting = CINEMA_LIGHTINGS.find((item) => item.id === raw.lighting)?.id;
  if (!cameraMove && !framing && !lens && !lighting) return undefined;
  return {
    ...(cameraMove ? { cameraMove } : {}),
    ...(framing ? { framing } : {}),
    ...(lens ? { lens } : {}),
    ...(lighting ? { lighting } : {}),
  };
};

export const compileCinemaClause = (
  controls: CinemaControls,
  profile: ModelPromptProfile,
  capability: string,
): string => {
  const video = capability.endsWith("_video");
  const move = video ? CINEMA_CAMERA_MOVES.find((item) => item.id === controls.cameraMove) : undefined;
  const framing = CINEMA_FRAMINGS.find((item) => item.id === controls.framing);
  const lens = CINEMA_LENSES.find((item) => item.id === controls.lens);
  const lighting = CINEMA_LIGHTINGS.find((item) => item.id === controls.lighting);
  const naturalParts = [
    framing?.clause,
    lens?.clause,
    lighting?.clause,
    ...(move && profile.cameraSyntax !== "brackets" ? [move.natural] : []),
  ].filter(Boolean) as string[];
  const prefix = move && profile.cameraSyntax === "brackets" ? `${move.bracket} ` : "";
  if (!prefix && naturalParts.length === 0) return "";
  return naturalParts.length > 0 ? `${prefix}Shot in ${naturalParts.join(", ")}.` : prefix.trim();
};
