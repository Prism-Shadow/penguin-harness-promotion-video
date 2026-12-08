// node tests/cuts.mjs <lang> [--dir build/<lang>] — are two shots ever on screen at once? Every shot is one
// <section class="scene"> and everything it shows lives inside it, so this steps through every frame of the film and
// reads each scene's opacity: a frame where two scenes are above zero shows two pictures. Such frames are printed and
// fail the check (exit 1). For every cut it also prints the blank stretch between the last frame of the shot going
// out and the first frame of the one coming in.
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const lang = args[0] || "zh";
const dir = path.resolve(opt("--dir", path.join("build", lang)));
const FPS = 30, CHUNK = 120;
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const { openFilm } = await import(pathToFileURL(path.join(root, "third_party/huashu-motion/cli/lib/capture.js")).href);

const film = await openFilm(path.join(dir, "index.html"), { video: "seek", lenient: true });
const frames = Math.round(Number(await film.evaluate("window.NARRATION.duration")) * FPS);
// the scenes on screen at each frame: opacity above zero, not hidden
const shown = [];
for (let f0 = 0; f0 <= frames; f0 += CHUNK) {
  const f1 = Math.min(frames, f0 + CHUNK - 1);
  shown.push(...JSON.parse(await film.evaluate(`(async () => {
    const out = [], scenes = [...document.querySelectorAll('.scene')];
    for (let f = ${f0}; f <= ${f1}; f++) {
      await window.__omEngine.seek(f / ${FPS});
      out.push(scenes.filter((s) => { const c = getComputedStyle(s); return +c.opacity > 0 && c.visibility !== 'hidden' && c.display !== 'none'; }).map((s) => s.id));
    }
    return JSON.stringify(out);
  })()`, { ms: 300_000 })));
}
await film.close();

const ts = (f) => (f / FPS).toFixed(3);
const both = shown.map((ids, f) => [f, ids]).filter(([, ids]) => ids.length > 1);
console.log(`cuts ${lang}: every cut (out: the last frame of the shot going out; in: the first frame of the next), ${shown.length} frames`);
// every cut: the shot going out, its last frame on screen, the first frame of the next, and the blank frames between
let last = null, lastF = -1;
shown.forEach((ids, f) => {
  if (ids.length !== 1) return;
  const id = ids[0];
  if (last && id !== last) {
    const gap = f - lastF - 1;
    console.log(`${(last + " → " + id).padEnd(26)} out ${ts(lastF)}  in ${ts(f)}  blank ${gap} frame${gap === 1 ? "" : "s"}`);
  }
  last = id; lastF = f;
});
for (const [f, ids] of both.slice(0, 40)) console.log(`TWO SHOTS  t=${ts(f)}  ${ids.join(" + ")}`);
if (both.length > 40) console.log(`… and ${both.length - 40} more`);
console.log(both.length ? `cuts ${lang}: ${both.length} frames show two shots` : `cuts ${lang}: no frame shows two shots`);
process.exit(both.length ? 1 : 0);
