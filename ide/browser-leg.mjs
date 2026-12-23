// ide/browser-leg.mjs — the page checked in headless Chrome, driven over the
// browser's own debugging pipe.
//
//   node ide/browser-leg.mjs <chrome> <base-url> [shot-dir]
//
// It opens the served site at ?check, where the page runs ide/checks.js, and
// prints each check as it ends. It opens the link SYNTAX gives for lesson 3's
// share and compares what the page says there. It opens the sound example at a
// phone's size and taps run. It keeps a picture of each of the three in
// shot-dir. It exits with 1 where a check failed, a page threw an error, or a
// page did not answer in time.
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [chrome, base, shotDir = ".build"] = process.argv.slice(2);
if (!chrome || !base) { console.error("usage: node ide/browser-leg.mjs <chrome> <base-url> [shot-dir]"); process.exit(2); }
mkdirSync(shotDir, { recursive: true });
const prof = mkdtempSync(join(tmpdir(), "space-gate-"));
const child = spawn(chrome, [
  "--headless=new", "--disable-gpu", "--no-sandbox", `--user-data-dir=${prof}`,
  "--remote-debugging-pipe", "--window-size=1600,1000", "--hide-scrollbars", "about:blank",
], { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });
const toChrome = child.stdio[3], fromChrome = child.stdio[4];

let failed = 0;
const say = (name, ok, said) => { if (!ok) failed++; console.log(`  ${ok ? "PASS" : "FAIL"} ${name}: ${said}`); };

let nextId = 1;
const pending = new Map(), listeners = new Set();
function send(method, params = {}, sessionId) {
  const id = nextId++;
  toChrome.write(JSON.stringify(Object.assign({ id, method, params }, sessionId ? { sessionId } : {})) + "\0");
  return new Promise((res, rej) => pending.set(id, { res, rej }));
}
let buf = "";
fromChrome.on("data", (d) => {
  buf += d.toString();
  let i;
  while ((i = buf.indexOf("\0")) >= 0) {
    const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1);
    if (m.id !== undefined && pending.has(m.id)) {
      const p = pending.get(m.id); pending.delete(m.id);
      m.error ? p.rej(new Error(`${m.error.message} (${JSON.stringify(m.error)})`)) : p.res(m.result);
    } else if (m.method) for (const l of listeners) l(m);
  }
});

// A page opened at `query`. `line(want)` answers the first of its console lines
// that starts with `want`, `ask(code)` the value of an expression in it,
// `tap(selector)` puts a finger on an element, and `shot(name)` keeps a picture.
async function open(query, phone) {
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const to = (method, params) => send(method, params, sessionId), lines = [], waiting = new Set();
  listeners.add((m) => {
    if (m.sessionId !== sessionId) return;
    if (m.method === "Runtime.consoleAPICalled") {
      const text = (m.params.args || []).map((a) => (a.value !== undefined ? String(a.value) : a.description || "")).join(" ");
      if (text.startsWith("CHECK {")) { const c = JSON.parse(text.slice(6)); say(c.name, c.ok, c.said); }
      lines.push(text); for (const w of waiting) w();
    } else if (m.method === "Runtime.exceptionThrown") {
      const e = m.params.exceptionDetails;
      say("the page's own code", false, `${(e.exception && e.exception.description) || e.text} at ${e.url || ""}:${e.lineNumber + 1}`);
    }
  });
  await to("Runtime.enable"); await to("Page.enable");
  if (phone) { await to("Emulation.setDeviceMetricsOverride", { width: 412, height: 915, deviceScaleFactor: 2, mobile: true }); await to("Emulation.setTouchEmulationEnabled", { enabled: true }); }
  await to("Page.navigate", { url: base + (base.includes("?") ? "&" : "?") + query });
  return {
    line: (want, ms) => new Promise((done) => {
      const end = (l) => { clearTimeout(timer); waiting.delete(look); done(l); };
      const look = () => { const l = lines.find((x) => x.startsWith(want) || x.startsWith("SPACE-FAILED")); if (l) end(l); };
      const timer = setTimeout(() => end(`nothing in ${ms / 1000} seconds; the last line was: ${lines[lines.length - 1]}`), ms);
      waiting.add(look); look();
    }),
    ask: async (code) => (await to("Runtime.evaluate", { expression: `(async () => ${code})()`, awaitPromise: true, returnByValue: true })).result.value,
    async tap(what) {
      const { x, y } = await this.ask(`{ const b = document.querySelector(${JSON.stringify(what)}).getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }`);
      await to("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] }); await to("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    },
    shot: async (name) => writeFileSync(join(shotDir, name), Buffer.from((await to("Page.captureScreenshot", { format: "png" })).data, "base64")),
  };
}
const ready = (line) => (line.startsWith("SPACE-READY ") ? JSON.parse(line.slice(12)) : {});

try {
  const page = await open("check&theme=obsidian");
  const first = ready(await page.line("SPACE-READY", 60000)), last = await page.line("CHECKED", 240000);
  if (last !== "CHECKED") say("the checks", false, last);
  await page.shot("space.png");

  // the page names the compiler it loaded as boot/PROVENANCE.md does, or as a candidate (PLAN §4㉓)
  const manifest = await (await fetch(new URL("space.manifest", base))).text(), boot = new Uint8Array(await (await fetch(new URL("boot/mentl.wasm", base))).arrayBuffer());
  const hash = createHash("sha256").update(boot).digest("hex"), [, pin, sha] = manifest.match(/^pin (\S+) (\S+)$/m) || [];
  const want = `${sha === hash && pin !== "-" ? pin : "candidate"}:${hash.slice(0, 12)}`;
  say("the pin", first.pin === want, first.pin === want ? `the page names the compiler it loaded, ${want}` : `the page says ${first.pin}, and the site serves ${want}`);

  // a visit with no link opens lesson 1, and a link opens its program at its caret, where the ring says what `mentl` says there
  const at = "examples/pulse/course/03-bus.mn:49:30", linked = await open(`theme=parchment&at=${at}`), there = ready(await linked.line("SPACE-READY", 60000));
  const good = first.program === "examples/pulse/course/01-tone.mn" && there.at === at && there.topology === "the <| shares `dry` with 2 branches, borrowed, so they cannot race";
  say("a link", good, good ? `lesson 1 opens first, and a link opens lesson 3 at 49:30, where the ring says "${there.topology}"` : JSON.stringify([first.program, there]));
  await linked.shot("space-parchment.png");

  const phone = await open("theme=obsidian&at=examples/choices/sound.mn:54:77", true);
  await phone.line("SPACE-READY", 60000);
  await phone.tap("#run");
  const said = await phone.ask(`{ for (let i = 0; i < 300 && !(RUN.panel && RUN.panel.player && !EXECUTING); i++) await new Promise(r => setTimeout(r, 100));
    const past = [...document.querySelectorAll("header > *, .tabs > *, .lane, .lane *")].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.left < 0 || b.right > 412); });
    const hole = document.querySelector("#hl .tk-hole").getBoundingClientRect();
    return { lanes: RUN.panel ? RUN.panel.lanes.length : 0, plays: !!(RUN.panel && RUN.panel.player) && AUDIO.state, wide: document.documentElement.scrollWidth, past: past.map(e => e.className.baseVal ?? e.className), seen: hole.left >= 0 && hole.right <= 412 }; }`);
  const fits = !!said && said.lanes >= 4 && said.plays === "running" && said.wide <= 412 && !said.past.length && said.seen;
  say("a phone", fits, fits ? `at 412 pixels wide a link shows its ??, a tap on run plays ${said.lanes} lanes, and nothing stands past the edge` : JSON.stringify(said));
  await phone.shot("space-phone.png");
} catch (e) {
  say("the browser", false, String(e.message || e));
} finally {
  try { await send("Browser.close"); } catch (e) { child.kill("SIGKILL"); }
  await new Promise((r) => { child.on("exit", r); setTimeout(() => { child.kill("SIGKILL"); r(); }, 5000); });
  rmSync(prof, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
