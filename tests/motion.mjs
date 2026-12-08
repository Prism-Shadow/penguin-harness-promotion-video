// node tests/motion.mjs <lang> [--dir build/<lang>] [--only a,b] [--workers 6] [--keep dir] [--json file] — does text move smoothly while the
// camera moves? For every shot, every frame of its camera move (the entrance, then the slow push, from 0.5 s after
// the shot starts to appear, when it has nearly faded in, to the end of the push) is captured losslessly the way om
// render draws it, one page per shot, and handed to tests/motion.py, which tracks text across the frames and reports
// how far it strays from a smooth path. Each frame goes with the boxes of whatever the timeline is moving then, which the
// analysis leaves out. The film grain is hidden while measuring: it is a fixed overlay, not part of the camera, and
// it would pull the tracking towards standing still. Fails (exit 1) when a shot's residual is over the limits.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const lang = args[0] || "zh";
const dir = path.resolve(opt("--dir", path.join("build", lang)));
const only = opt("--only", "") ? new Set(opt("--only").split(",")) : null;
const workers = Number(opt("--workers", 6));
const keep = opt("--keep", "") && path.resolve(opt("--keep"));   // also write the frames there, one folder per shot
const json = opt("--json", "") && path.resolve(opt("--json"));   // also write every result there
const FPS = 30, REST = 1.2;
// px; see tests/motion.py for what each one measures. With the camera's layers composited (v9), every measured shot of
// both cuts is at 0.02–0.08 local and 0.10–0.33 global. Before that, with text redrawn and snapped to the pixel grid at
// every new scale and the entrance's y rounded to whole pixels, the same shots measured 0.06–0.43 local and 0.12–3.6
// global, and every one of them was over at least one limit (those under 0.1 local were over 1.0 global).
const LIMIT = { local: 0.1, global: 0.4 };
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PY = process.env.MOTION_PY || (existsSync(path.join(root, ".venv/bin/python")) ? path.join(root, ".venv/bin/python") : "python3");
const { openFilm } = await import(pathToFileURL(path.join(root, "third_party/huashu-motion/cli/lib/capture.js")).href);

// The boxes of everything the page moves apart from the camera at the current frame; tiles over them say nothing
// about the camera, so motion.py leaves them out. Two kinds: what a tween is moving, scaling or reshaping now (an
// opacity tween is left in: the tracking does not mind brightness), and what changed by other means, such as a
// per-frame driver typing or scrolling: an element whose box inside the camera, or whose text, differs from the
// frame before. __motionReset() starts a new run of frames.
const MASK = `(() => {
  const MOVE = /^(x|y|xPercent|yPercent|scale|scaleX|scaleY|rotation|rotationX|rotationY|skewX|skewY|left|top|width|height|strokeDashoffset|backgroundPosition|filter)$/;
  const box = (r) => [r.left, r.top, r.right, r.bottom].map(Math.round);
  let last = null;
  window.__motionReset = () => { last = null; };
  window.__motionMask = () => {
    const out = [];
    for (const tw of gsap.globalTimeline.getChildren(true, true, false)) {
      const now = tw.parent ? tw.parent.time() : 0, a = tw.startTime(), b = a + tw.totalDuration();
      if (now < a - 0.05 || now > b + 0.05 || !Object.keys(tw.vars).some((k) => MOVE.test(k))) continue;
      for (const el of tw.targets()) {
        if (!(el instanceof Element) || el.matches(".scene, .cam, .push, .key")) continue;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) out.push(box(r));
      }
    }
    const seen = new Map();
    for (const push of document.querySelectorAll(".push")) {
      const scene = push.closest(".scene");
      if (!scene || +getComputedStyle(scene).opacity < 0.01) continue;
      const P = push.getBoundingClientRect(), k = P.width / push.offsetWidth;
      for (const el of push.querySelectorAll("*")) {
        const r = el.getBoundingClientRect();
        if (!r.width && !r.height) continue;
        const now = [(r.left - P.left) / k, (r.top - P.top) / k, r.width / k, r.height / k, el.childElementCount ? "" : el.textContent];
        seen.set(el, now);
        if (!last) continue;
        const was = last.get(el);
        if (!was || was[4] !== now[4] || was.slice(0, 4).some((v, i) => Math.abs(v - now[i]) > 0.05)) out.push(box(r));
      }
    }
    last = seen;
    return JSON.stringify(out);
  };
})();`;
const open = async () => {
  const film = await openFilm(path.join(dir, "index.html"), { video: "seek", lenient: true });
  await film.evaluate(`document.getElementById("grain") && (document.getElementById("grain").style.display = "none"); ${MASK}`);
  return film;
};
const first = await open();
const shots = JSON.parse(await first.evaluate("JSON.stringify(window.SHOTS)")).filter((s) => !only || only.has(s.name)).map((s) => {
  // the camera move: s.move when the film lists it, else the same rule push() and enterScene() follow
  const len = s.end - s.start, d = Math.min(len * 0.75, len - REST), cam = Math.min(1.3, Math.max(0.6, Math.min(1.6, len - REST)));
  const begin = s.move ? s.move[0] : s.start, end = s.move ? s.move[1] : s.start + Math.max(d, cam);
  return { name: s.name, f0: Math.ceil((begin + 0.5) * FPS), f1: Math.floor(end * FPS) };
}).filter((s) => s.f1 - s.f0 >= 10);

const measure = async (film, s) => {
  const py = spawn(PY, [path.join(root, "tests/motion.py"), s.name, String(FPS)], { stdio: ["pipe", "pipe", "inherit"] });
  let text = "";
  py.stdout.on("data", (b) => { text += b; });
  let gone = false;
  const done = new Promise((ok) => py.on("close", () => { gone = true; ok(); }));
  py.stdin.on("error", () => { gone = true; });   // the analyser stopped early; its message says why
  const send = (buf) => (gone || py.stdin.write(buf) ? Promise.resolve() : Promise.race([new Promise((ok) => py.stdin.once("drain", ok)), done]));
  const clip = { x: 0, y: 0, width: 1920, height: 930 };
  if (keep) mkdirSync(path.join(keep, s.name), { recursive: true });
  // three painted frames before the first one measured: a page's first paints after a jump are not yet settled
  await film.evaluate("window.__motionReset()");
  for (let i = s.f0 - 3; i < s.f0; i++) { await film.seek(i / FPS); await film.shot({ format: "png", clip }); await film.evaluate("window.__motionMask()"); }
  for (let i = s.f0; i <= s.f1 && !gone; i++) {
    await film.seek(i / FPS);
    const png = await film.shot({ format: "png", clip });
    if (keep) writeFileSync(path.join(keep, s.name, `f${i}.png`), png);
    const mask = Buffer.from(await film.evaluate("window.__motionMask()"));
    for (const b of [mask, png]) { const head = Buffer.alloc(4); head.writeUInt32BE(b.length); await send(head); await send(b); }
  }
  await send(Buffer.alloc(4)); py.stdin.end();
  await done;
  try { return JSON.parse(text.trim().split("\n").pop()); } catch { return { shot: s.name, error: text.trim() || "no result" }; }
};

const queue = [...shots], results = [];
const films = [first, ...(await Promise.all(Array.from({ length: Math.max(0, Math.min(workers, shots.length) - 1) }, open)))];
await Promise.all(films.map(async (film) => {
  for (let s; (s = queue.shift()); ) results.push({ ...s, ...(await measure(film, s)) });
}));
await Promise.all(films.map((f) => f.close()));

let bad = 0;
console.log(`motion ${lang}: text against a smooth camera path, px (limits: local ${LIMIT.local}, global ${LIMIT.global})`);
for (const s of shots.map((x) => results.find((r) => r.name === x.name))) {
  const at = `${s.name.padEnd(14)} t=${(s.f0 / FPS).toFixed(2)}..${(s.f1 / FPS).toFixed(2)}`;
  if (s.error) { bad++; console.log(`${at}  ERROR ${s.error}`); continue; }
  if (s.skipped) { console.log(`${at}  not measured: ${s.skipped}`); continue; }
  const over = !(s.local_px <= LIMIT.local) || !(s.global_px <= LIMIT.global);
  bad += over;
  console.log(`${at}  ${String(s.steps_measured).padStart(3)}/${s.steps} steps  ${String(s.tiles_kept).padStart(3)} tiles`
    + `  local ${s.local_px.toFixed(3)} (median ${s.local_median_px.toFixed(3)}, p90 ${s.local_p90_px.toFixed(3)})  global ${s.global_px.toFixed(3)} (rms ${s.global_rms_px.toFixed(3)})  ${over ? "OVER" : "ok"}`);
}
if (json) writeFileSync(json, JSON.stringify(results, null, 1));
console.log(bad ? `motion ${lang}: ${bad} of ${shots.length} shots over the limits` : `motion ${lang}: all ${shots.length} shots within the limits`);
process.exit(bad ? 1 : 0);
