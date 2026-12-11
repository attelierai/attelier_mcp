import assert from "node:assert/strict";
import test from "node:test";
import { CREATE_STYLES, compileCreateStyleInput, readCreateStyleSource } from "./create-styles.js";
import { compileCinemaClause, readCinemaControls, supportsCinemaControls } from "./cinema-controls.js";
import { modelPromptProfileFor } from "./model-prompt-profiles.js";
import { buildPromptEnhancementInstructions } from "./prompt-enhancement.js";

test("style compilation preserves the source, model and parameters cleanly without meta headers", () => {
  for (const style of CREATE_STYLES) {
    const source = { id: style.id, version: 1, sourcePrompt: 'Dos gatos azules; texto exacto: "Hola"' };
    const raw = { prompt: source.sourcePrompt, providerId: "chosen-model", width: 512, createStyle: source };
    const compiled = compileCreateStyleInput("text_to_image", raw) as typeof raw;
    assert.ok(compiled.prompt.includes(source.sourcePrompt));
    assert.ok(compiled.prompt.includes(style.recipe));
    assert.ok(!compiled.prompt.includes("Creator's request:"));
    assert.equal(compiled.providerId, raw.providerId);
    assert.equal(compiled.width, 512);
    assert.deepEqual(compiled.createStyle, source);
    assert.deepEqual(compileCreateStyleInput("text_to_image", compiled), compiled);
    assert.equal(raw.prompt, source.sourcePrompt);
  }
});

test("video capabilities accept styles while voice_generation and invalid recipes fail closed", () => {
  const raw = { prompt: "A fox running through misty pines", providerId: "chosen" };
  assert.equal(compileCreateStyleInput("text_to_image", raw), raw);
  const createStyle = { id: "cinematic", version: 1, sourcePrompt: raw.prompt };
  const video = compileCreateStyleInput("text_to_video", { ...raw, createStyle }) as { prompt: string };
  assert.match(video.prompt, /Cinematic live-action/);
  assert.throws(() => compileCreateStyleInput("voice_generation", { ...raw, createStyle }));
  for (const invalid of [null, { ...createStyle, id: "invented" }, { ...createStyle, version: 2 }, { ...createStyle, sourcePrompt: " " }]) {
    assert.equal(readCreateStyleSource(invalid), undefined);
    assert.throws(() => compileCreateStyleInput("text_to_image", { ...raw, createStyle: invalid }));
  }
});

test("restyling and i2v preserve source-image intent", () => {
  const result = compileCreateStyleInput("image_to_image", { imageUploadUrl: "https://example.test/fox.png", createStyle: { id: "anime", version: 1, sourcePrompt: "Keep the same fox" } }) as { prompt: string; imageUploadUrl: string };
  assert.match(result.prompt, /preserving the supplied subjects, identity, and layout/);
  assert.equal(result.imageUploadUrl, "https://example.test/fox.png");
});

test("cinema controls and model prompt profiles adapt syntax cleanly", () => {
  const controls = readCinemaControls({ cameraMove: "push-in", framing: "close-up", lens: "85mm-bokeh", lighting: "golden-hour" });
  assert.ok(controls);
  assert.equal(supportsCinemaControls("image_to_video"), true);
  assert.equal(supportsCinemaControls("voice_generation"), false);
  const minimaxClause = compileCinemaClause(controls, modelPromptProfileFor("minimax-h3"), "text_to_video");
  assert.match(minimaxClause, /^\[Push in\]/);
  const fluxClause = compileCinemaClause(controls, modelPromptProfileFor("flux-2"), "text_to_image");
  assert.ok(!fluxClause.includes("push-in") && fluxClause.includes("shallow depth of field"));

  const instructions = buildPromptEnhancementInstructions({
    prompt: "cat on rooftop",
    family: "video",
    capability: "image_to_video",
    hasReference: true,
    modelId: "atlas-seedance-2-5-image-to-video",
    styleId: "neon-noir",
    cinemaControls: controls,
    referenceImageCount: 1,
  });
  assert.match(instructions, /seedance/);
  assert.match(instructions, /DO NOT re-describe static clothing/);
  assert.match(instructions, /Neon-noir|neon-noir/i);
});
