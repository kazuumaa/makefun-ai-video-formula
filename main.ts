import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// A compact, repeatable formula another creator can rerun the next day:
// prompt template, workflow, tool chain, settings, and the three locks.
const ENTRY = [
  "AI ANIMATION FORMULA: LOCK CHARACTER, SOUND & QUALITY.",
  "Template: '[CHARACTER SHEET], [ACTION], [SETTING], Pixar 3D, 9:16, 24fps, seed 42, warm light.'",
  "Workflow: 1) Write a character sheet (look, palette, props, voice) and one reference image; reuse it in every scene. 2) Write scene prompts from the template, changing only action and setting. 3) Generate 9:16, 24fps, seed 42, motion 5, upscale 1080p. 4) One fixed TTS voice per character; one piano track (-18dB) + scene SFX. 5) Check scenes against the reference; regenerate drift, never edit the sheet.",
  "Tools: Midjourney (sheet + reference), Runway Gen-4 (video), ElevenLabs (voices), CapCut (edit).",
  "Milo: S1 'Milo, orange tabby, big green eyes, blue scarf, walks alone in rain, lantern unlit.' S2 'Same Milo, lantern glows gold, rain turns to sparkles.' S3 'Same Milo shares the light with friends under one umbrella.' Sound: rain, piano, Milo's warm meow, same voice.",
  "Carry-over: same sheet, seed, reference, voice, style in every scene.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate validation: the sealed scorer requires UTF-8 text of 1-1000 chars,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry must be 1-1000 chars, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single block of text (no newlines)");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
