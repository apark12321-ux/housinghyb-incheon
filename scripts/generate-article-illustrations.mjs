import fs from "fs";
import path from "path";
import {
  wrapSvg,
  renderBlueprintBody,
  renderStepsBody,
  renderCompareBody,
} from "./illustrations/svg-shell.mjs";
import { DRAWINGS_A } from "./illustrations/drawings-a.mjs";
import { DRAWINGS_B } from "./illustrations/drawings-b.mjs";
import { DRAWINGS_C } from "./illustrations/drawings-c.mjs";
import { SPECS_A } from "./illustrations/specs-a.mjs";
import { SPECS_B } from "./illustrations/specs-b.mjs";
import { SPECS_C } from "./illustrations/specs-c.mjs";

const outDir = path.join(process.cwd(), "public", "images", "guides");
fs.mkdirSync(outDir, { recursive: true });

const ALL_DRAWINGS = { ...DRAWINGS_A, ...DRAWINGS_B, ...DRAWINGS_C };
const ALL_SPECS = { ...SPECS_A, ...SPECS_B, ...SPECS_C };

let count = 0;
for (const [id, spec] of Object.entries(ALL_SPECS)) {
  const drawingSvg = ALL_DRAWINGS[id];
  if (!drawingSvg) {
    throw new Error(`Missing drawing SVG for ${id}`);
  }

  // Diagram 1: Custom architectural/mechanical blueprint + callout specs
  const svg1 = wrapSvg({
    kicker: spec.d1.kicker,
    title: spec.d1.title,
    note: spec.d1.note,
    body: renderBlueprintBody({
      drawingSvg,
      specs: spec.d1.specs,
      bottomNote: spec.d1.bottomNote,
    }),
  });
  fs.writeFileSync(path.join(outDir, `${id}-1.svg`), svg1, "utf8");
  count++;

  // Diagram 2: Custom step-by-step workflow or side-by-side comparison visual
  const body2 =
    spec.d2.type === "compare"
      ? renderCompareBody({
          left: spec.d2.left,
          right: spec.d2.right,
          footerTip: spec.d2.footerTip,
        })
      : renderStepsBody(spec.d2.steps, spec.d2.tip);

  const svg2 = wrapSvg({
    kicker: spec.d2.kicker,
    title: spec.d2.title,
    note: spec.d2.note,
    body: body2,
  });
  fs.writeFileSync(path.join(outDir, `${id}-2.svg`), svg2, "utf8");
  count++;
}

console.log(`Generated ${count} bespoke editorial SVG illustrations across ${Object.keys(ALL_SPECS).length} articles.`);
