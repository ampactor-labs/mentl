/* output.js — what a run wrote, known from its own bytes, drawn and played.
   A plain run and a lane of ide/choices.js both use it, and node tests it.

   `read` answers one of four kinds: a sound (a WAV file of 16-bit samples), a
   picture (an SVG document), a table (a line of names with commas between
   them, then lines of as many numbers), or text, which is everything else. It
   looks at what the program wrote, never at what the compiler printed. */
(function (root, make) {
  if (typeof module === "object" && module.exports) module.exports = make();
  else root.MentlOutput = make();
})(typeof self !== "undefined" ? self : globalThis, function () {
  "use strict";
  const td = new TextDecoder();
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

  function readWav(bytes) {
    if (bytes.length < 12) return null;
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const tag = (o) => String.fromCharCode(bytes[o], bytes[o + 1], bytes[o + 2], bytes[o + 3]);
    if (tag(0) !== "RIFF" || tag(8) !== "WAVE") return null;
    let fmt = null, data = null;
    for (let o = 12; o + 8 <= bytes.length && !(fmt && data);) {
      const id = tag(o), size = dv.getUint32(o + 4, true), body = o + 8;
      if (id === "fmt " && size >= 16 && body + 16 <= bytes.length)
        fmt = { format: dv.getUint16(body, true), channels: dv.getUint16(body + 2, true), rate: dv.getUint32(body + 4, true), bits: dv.getUint16(body + 14, true) };
      else if (id === "data") data = { at: body, size: Math.min(size, bytes.length - body) };
      o = body + size + (size & 1);   // a chunk of odd size is followed by one byte of padding
    }
    if (!fmt || !data || fmt.format !== 1 || fmt.bits !== 16 || !fmt.channels || !fmt.rate) return null;
    const frames = Math.floor(data.size / (2 * fmt.channels));
    const pcm = new Int16Array(frames * fmt.channels);   // frame f, channel c stands at f * channels + c
    for (let i = 0; i < pcm.length; i++) pcm[i] = dv.getInt16(data.at + 2 * i, true);
    return { kind: "sound", rate: fmt.rate, channels: fmt.channels, frames, pcm, bytes };
  }

  function readTable(text) {
    const lines = text.trimEnd().split("\n"), names = lines[0].split(",").map((n) => n.trim());
    if (names.length < 2 || lines.length < 3 || names.some((n) => n === "" || !isNaN(n))) return null;
    const rows = lines.slice(1).map((l) => l.split(",").map((v) => (v.trim() === "" ? NaN : Number(v))));
    return rows.every((r) => r.length === names.length && r.every(Number.isFinite)) ? { kind: "table", names, rows, text } : null;
  }

  function read(bytes) {
    const sound = readWav(bytes);
    if (sound) return sound;
    const text = td.decode(bytes);
    if (/^\s*<svg[\s>]/.test(text) && /<\/svg>\s*$/.test(text)) return { kind: "picture", text };
    return readTable(text) || { kind: "text", text };
  }

  /* ── drawing ── */

  // The left channel as the band between its lowest and highest sample in each
  // of 600 columns, with the line that follows the ear.
  function wave(s) {
    if (!s.frames) return "";
    const W = 600, H = 80, cols = Math.min(W, s.frames), per = s.frames / cols, top = [], bottom = [];
    for (let c = 0; c < cols; c++) {
      let lo = 1, hi = -1;
      for (let f = Math.floor(c * per), end = Math.max(f + 1, Math.floor((c + 1) * per)); f < end; f++) {
        const v = s.pcm[f * s.channels] / 32768;
        if (v < lo) lo = v;
        if (v > hi) hi = v;
      }
      const x = ((c + 0.5) * W / cols).toFixed(1);
      top.push(`${x},${(H / 2 - hi * H / 2).toFixed(1)}`); bottom.push(`${x},${(H / 2 - lo * H / 2).toFixed(1)}`);
    }
    return `<svg class="wave" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="the left channel's wave over the whole sound"><line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}"/><polygon points="${top.join(" ")} ${bottom.reverse().join(" ")}"/><line class="head" x1="-9" y1="0" x2="-9" y2="${H}"/></svg>`;
  }

  const picture = (p) => `<img class="picture" alt="the picture the program wrote" src="data:image/svg+xml,${encodeURIComponent(p.text)}">`;

  const short = (v, digits = 4) => String(+v.toPrecision(digits));

  // One column of a table against its first column, as a line. `others` are
  // other runs' tables of the same shape: their lines stand behind it in grey,
  // and all share one scale, so two charts can be compared by eye.
  function chart(t, column, others = []) {
    const W = 600, H = 90, all = [t, ...others].flatMap((o) => o.rows);
    const span = (c) => all.reduce(([lo, hi], r) => [Math.min(lo, r[c]), Math.max(hi, r[c])], [Infinity, -Infinity]);
    const [x0, x1] = span(0), [lo, hi] = span(column);
    const x = (v) => ((v - x0) / (x1 - x0 || 1) * W).toFixed(1), y = (v) => (H - 3 - (v - lo) / (hi - lo || 1) * (H - 6)).toFixed(1);
    const line = (o, cls) => `<polyline class="${cls}" points="${o.rows.map((r) => `${x(r[0])},${y(r[column])}`).join(" ")}"/>`;
    return `<figure class="chart" data-column="${column}"><figcaption>${esc(t.names[column])}<output></output></figcaption>`
      + `<div class="plot"><span>${short(hi, 3)}</span><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(t.names[column])}, from ${short(lo)} to ${short(hi)}, against ${esc(t.names[0])}">${others.map((o) => line(o, "other")).join("")}${line(t, "own")}<line class="head" x1="-9" y1="0" x2="-9" y2="${H}"/></svg><span class="low">${short(lo, 3)}</span>`
      + `<div class="ends"><span>${esc(t.names[0])} ${short(x0)}</span><span>${short(x1)}</span></div></div></figure>`;
  }

  // Under a pointer over any chart in `el`, every chart there shows its own
  // value at that place. `tables` answers the table a chart was drawn from.
  function follow(el, tableOf) {
    const at = (e) => {
      const svg = e.target.closest && e.target.closest(".chart svg");
      const charts = [...el.querySelectorAll(".chart")];
      if (!svg) { charts.forEach((c) => { c.querySelector("output").textContent = ""; c.querySelector(".head").setAttribute("x1", -9); c.querySelector(".head").setAttribute("x2", -9); }); return; }
      const box = svg.getBoundingClientRect(), part = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
      for (const c of charts) {
        const t = tableOf(c); if (!t) continue;
        const r = t.rows[Math.round(part * (t.rows.length - 1))], x = part * 600;
        c.querySelector("output").textContent = `${short(r[+c.dataset.column])} at ${t.names[0]} ${short(r[0])}`;
        c.querySelector(".head").setAttribute("x1", x); c.querySelector(".head").setAttribute("x2", x);
      }
    };
    el.addEventListener("pointermove", at); el.addEventListener("pointerleave", at);
  }

  // Text, at most twelve lines of it where `others`, other runs' texts, stand
  // beside it: from the line before the first that differs, each line that
  // differs marked. Where every line differs nothing is marked.
  function words(t, others) {
    const linesOf = (o) => o.text.replace(/\n$/, "").split("\n"), lines = linesOf(t);
    if (!others) return `<pre>${esc(t.text)}</pre>`;
    const rest = others.map(linesOf), differs = lines.map((l, i) => rest.some((o) => o[i] !== l)), marked = !differs.every(Boolean);
    const SHOWN = 12, from = lines.length > SHOWN ? Math.min(Math.max(0, differs.indexOf(true) - 1), lines.length - SHOWN) : 0;
    const part = lines.slice(from, from + SHOWN).map((l, i) => (marked && differs[from + i] ? `<mark>${esc(l)}</mark>` : esc(l)));
    return `<pre>${part.join("\n")}</pre>` + (lines.length > SHOWN ? `<div class="subtle">lines ${from + 1} to ${from + SHOWN} of ${lines.length}</div>` : "");
  }

  // The sentence over a sound: how long it is and how it was sampled.
  function soundSaid(s) {
    if (!s.frames) return "The program wrote a WAV file with no frames, so there is no sound to play.";
    const ch = s.channels === 1 ? "1 channel" : `${s.channels} channels`;
    return `The program wrote ${(s.frames / s.rate).toFixed(2)} seconds of sound: ${s.frames.toLocaleString()} frames at ${s.rate.toLocaleString()} frames a second, in ${ch}.`;
  }

  // What a run wrote, whole.
  function draw(out) {
    switch (out.kind) {
      case "sound": return `<div class="sound">${soundSaid(out)}${wave(out)}</div>`;
      case "picture": return picture(out);
      case "table": return out.names.slice(1).map((_, i) => chart(out, i + 1)).join("") + `<details><summary class="subtle">the numbers</summary>${words(out)}</details>`;
      default: return out.text ? words(out) : "";
    }
  }

  /* ── playing ── */

  const FADE = 0.005, LEAD = 0.05;   // seconds: a switch fades one sound out, then the next one in
  const BUFFERS = new WeakMap();
  function bufferOf(ctx, s) {
    if (!BUFFERS.has(s)) {
      const b = ctx.createBuffer(s.channels, s.frames, s.rate);
      for (let c = 0; c < s.channels; c++) {
        const ch = b.getChannelData(c);
        for (let f = 0; f < s.frames; f++) ch[f] = s.pcm[f * s.channels + c] / 32768;
      }
      BUFFERS.set(s, b);
    }
    return BUFFERS.get(s);
  }

  // Sounds that play together, of which one is heard. All of them are always at
  // the same place, so a switch goes on from where the ear is. With `to`, in
  // seconds, they go round from `from` to `to`; without it they play once.
  class Player {
    constructor(ctx, { from = 0, to = 0, place = from } = {}) {
      this.ctx = ctx; this.from = from; this.to = to; this.voices = []; this.lit = -1;
      this.t0 = ctx.currentTime + LEAD - (place - from);
    }
    // the place in the sound at the context's time `t`, in seconds
    place(t = this.ctx.currentTime) {
      const run = Math.max(0, t - this.t0);
      return this.to ? this.from + run % (this.to - this.from) : run;
    }
    add(sound, level = 1) {
      const src = this.ctx.createBufferSource(), gain = this.ctx.createGain(), at = Math.max(this.t0, this.ctx.currentTime + LEAD);
      src.buffer = bufferOf(this.ctx, sound); gain.gain.value = 0;
      src.connect(gain); gain.connect(this.ctx.destination);
      if (this.to) { src.loop = true; src.loopStart = this.from; src.loopEnd = this.to; }
      src.start(at, this.place(at));
      this.voices.push({ src, gain: gain.gain, level, at: 0 });
      return src;
    }
    // Hear sound `i`, at its level: the one heard until now fades out, and then
    // `i` fades in. A voice's `at` is the gain it was last sent to, since not
    // every browser answers a gain's value while it moves.
    hear(i) {
      const t = this.ctx.currentTime, turn = i !== this.lit && this.lit >= 0 ? FADE : 0;
      this.voices.forEach((v, k) => {
        const to = k === i ? v.level : 0, from = t + (k === i ? turn : 0);
        if (v.at === to) return;
        v.gain.cancelScheduledValues(t);
        v.gain.setValueAtTime(v.at, t);
        v.gain.setValueAtTime(v.at, from);
        v.gain.linearRampToValueAtTime(to, from + FADE);
        v.at = to;
      });
      this.lit = i;
    }
    stop() { for (const v of this.voices) { v.src.onended = null; try { v.src.stop(); } catch (e) {} } this.voices = []; }
  }

  return { read, wave, picture, chart, follow, words, draw, soundSaid, Player, esc };
});
