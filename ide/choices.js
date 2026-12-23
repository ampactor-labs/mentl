/* choices.js — a person chooses between the answers to a `??` by what the
   program does with each. The page runs the program once for each answer
   (ide/index.html, runAnswers) and gives each run a lane here. The lanes of a
   sound play together and one is heard, so switching is a comparison at the
   same moment of the piece. The measuring is plain functions, which node tests;
   `Panel` is the lanes on the page. */
(function (root, make) {
  if (typeof module === "object" && module.exports) module.exports = make(require("./output.js"));
  else root.MentlChoices = make(root.MentlOutput);
})(typeof self !== "undefined" ? self : globalThis, function (Out) {
  "use strict";
  const { esc } = Out;
  const dB = (power) => 10 * Math.log10(Math.max(power, 1e-12));

  /* ── loudness, as ITU-R BS.1770 measures it ── */

  // The two filters that weigh a sound as an ear does, at any sample rate: a
  // shelf that lifts what stands above 1.7 kHz, then a cut below 38 Hz.
  function weighting(rate) {
    const k = (f) => Math.tan(Math.PI * f / rate);
    const ks = k(1681.974450955533), qs = 0.7071752369554196, vh = Math.pow(10, 3.999843853973347 / 20), vb = Math.pow(vh, 0.4996667741545416);
    const s = 1 + ks / qs + ks * ks;
    const kh = k(38.13547087602444), qh = 0.5003270373238773, h = 1 + kh / qh + kh * kh;
    return [
      { b: [(vh + vb * ks / qs + ks * ks) / s, 2 * (ks * ks - vh) / s, (vh - vb * ks / qs + ks * ks) / s], a: [2 * (ks * ks - 1) / s, (1 - ks / qs + ks * ks) / s] },
      { b: [1, -2, 1], a: [2 * (kh * kh - 1) / h, (1 - kh / qh + kh * kh) / h] },
    ];
  }
  function through({ b, a }, x) {
    const y = new Float64Array(x.length);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < x.length; i++) {
      const v = x[i], o = b[0] * v + b[1] * x1 + b[2] * x2 - a[0] * y1 - a[1] * y2;
      x2 = x1; x1 = v; y2 = y1; y1 = o; y[i] = o;
    }
    return y;
  }
  // The loudness of a whole sound, in LUFS: the mean power of its 400 ms
  // stretches, each starting 100 ms after the last, without the ones that are
  // silent or stand 10 dB under the rest. Silence is -Infinity.
  function loudness(s) {
    const power = new Float64Array(s.frames), filters = weighting(s.rate);
    for (let c = 0; c < s.channels; c++) {
      let x = Float64Array.from({ length: s.frames }, (_, f) => s.pcm[f * s.channels + c] / 32768);
      for (const f of filters) x = through(f, x);
      for (let i = 0; i < x.length; i++) power[i] += x[i] * x[i];
    }
    const long = Math.min(s.frames, Math.round(0.4 * s.rate)), hop = Math.round(0.1 * s.rate), parts = [];
    const mean = (v) => v.reduce((a, b) => a + b, 0) / (v.length || 1), lufs = (p) => -0.691 + 10 * Math.log10(p);
    for (let i = 0; long > 0 && i + long <= s.frames; i += hop) parts.push(mean(power.subarray(i, i + long)));
    const heard = parts.filter((p) => lufs(p) > -70);
    if (!heard.length) return -Infinity;
    const floor = lufs(mean(heard)) - 10;
    return lufs(mean(heard.filter((p) => lufs(p) > floor)));
  }

  // What a sound's loudness and highest peak are, measured once for each sound.
  const HEARD = new WeakMap();
  function heard(s) {
    if (!HEARD.has(s)) HEARD.set(s, { loud: loudness(s), peak: s.pcm.reduce((m, v) => Math.max(m, Math.abs(v)), 0) / 32768 });
    return HEARD.get(s);
  }

  // The gain that makes each sound as loud as the quietest one, or as 12 dB
  // under the loudest where the quietest stands lower than that. None is
  // raised so far that its peak would clip.
  function levels(sounds) {
    const loud = sounds.map((s) => heard(s).loud).filter(Number.isFinite), target = Math.max(Math.min(...loud), Math.max(...loud) - 12);
    return sounds.map((s) => (Number.isFinite(heard(s).loud) ? Math.min(Math.pow(10, (target - heard(s).loud) / 20), Math.max(1, 0.98 / heard(s).peak)) : 1));
  }

  // How strong the difference of two sounds is once `b` is as loud as `a`, in
  // each stretch of `seconds`, in decibels against the power of `a`.
  function apart(a, b, seconds) {
    const n = Math.max(a.frames, b.frames), block = Math.max(1, Math.round(seconds * a.rate)), out = [];
    const turn = heard(a).loud - heard(b).loud, gain = Number.isFinite(turn) ? Math.pow(10, turn / 20) : 1;
    const at = (s, f, c) => (f < s.frames ? s.pcm[f * s.channels + c % s.channels] / 32768 : 0);
    let own = 0;
    for (let f = 0; f < n; f += block) {
      const end = Math.min(n, f + block);
      let diff = 0;
      for (let i = f; i < end; i++) for (let c = 0; c < a.channels; c++) { const v = at(a, i, c), d = v - gain * at(b, i, c); own += v * v; diff += d * d; }
      out.push(diff / (end - f));
    }
    return out.map((d) => dB(d) - dB(own / n));
  }
  // Whether an ear could not tell two sounds apart: both silent, or their
  // difference 60 dB under the sound in every 50 ms.
  const sameSound = (a, b) => a.rate === b.rate && ([a, b].some((s) => heard(s).loud === -Infinity) ? heard(a).loud === heard(b).loud : apart(a, b, 0.05).every((d) => d < -60));

  // What goes round while a person listens, in seconds: the whole sound up to
  // ten of them, or eight from just before the first difference anyone could hear.
  function round(sounds) {
    const long = Math.max(...sounds.map((s) => s.frames / s.rate));
    if (long <= 10) return { from: 0, to: long };
    const first = Math.min(long, ...sounds.slice(1).map((s) => apart(sounds[0], s, 0.01).findIndex((d) => d > -40)).filter((i) => i >= 0).map((i) => i * 0.01));
    const from = first >= long ? 0 : Math.max(0, Math.min(first - 0.25, long - 8));
    return { from, to: from + 8 };
  }

  /* ── the lanes on the page ── */

  const count = (n, one) => `${n} ${one}${n === 1 ? "" : "s"}`;
  const NUMBERS = "1234567890";

  // `on` is what the page does: keep(lane), leave(), try(text), more(), and
  // context(), the audio context of the click or the key that asked for sound.
  // `line` is the hole's.
  class Panel {
    constructor(line, on) {
      this.line = line; this.on = on; this.lanes = []; this.left = []; this.lit = 0; this.matched = true;
      this.player = null; this.place = 0; this.waiting = 0;
      this.el = document.createElement("div");
      this.el.className = "choices"; this.el.tabIndex = -1;
      this.el.innerHTML = `<p class="ask" role="status"></p>`
        + `<div class="controls" hidden><button class="action" data-do="play"></button><button class="action" data-do="match" title="played at the same loudness, a louder answer does not win by being louder"></button></div>`
        + `<div class="lanes" role="radiogroup" aria-label="the answers to the ??"></div>`
        + `<button class="action" data-do="more" hidden></button>`
        + `<form><input spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="an answer of your own" placeholder="or write an answer of your own"><button class="action">run it</button></form>`
        + `<div class="left"></div><p class="keys"></p>`;
      this.part = (q) => this.el.querySelector(q);
      this.el.addEventListener("click", (e) => this.click(e));
      this.el.addEventListener("keydown", (e) => this.key(e));
      this.part("form").addEventListener("submit", (e) => { e.preventDefault(); const text = this.part("input").value.trim(); if (text) this.on.try(text); });
      Out.follow(this.part(".lanes"), (chart) => { const lane = chart.closest(".lane"); return lane && this.lanes[+lane.dataset.i].out; });
    }

    say(text) { this.part(".ask").textContent = text; }

    // Runs that ended, each in a lane; one that did what another did, byte for
    // byte, joins that one's. Answers the lane of the last. What plays goes on.
    add(runs) {
      let at = -1;
      for (const run of runs) {
        at = this.lanes.findIndex((l) => l.key === run.key);
        if (at >= 0) this.lanes[at].also.push(run); else at = this.lanes.push(Object.assign({ also: [] }, run)) - 1;
      }
      const lanes = this.sounds();
      if (lanes.length) {
        const gains = levels(lanes.map((l) => l.out));
        lanes.forEach((l, i) => {
          l.gain = gains[i];
          if (l.alike === undefined) l.alike = (lanes.slice(0, i).find((k) => sameSound(k.out, l.out)) || { source: null }).source;
        });
        this.round = round(lanes.map((l) => l.out));
        if (this.player) { lanes.slice(this.player.voices.length).forEach((l) => this.player.add(l.out)); this.level(); }
      }
      this.draw();
      return at;
    }
    // An answer with no lane, `what` became of it, and the compiler's own words.
    leaveOut(source, what, words) { this.left.push({ source, what, words }); this.draw(); }

    sounds() { return this.lanes.filter((l) => l.out.kind === "sound" && l.out.frames); }

    /* ── hearing ── */
    play() {
      const ctx = this.on.context(), lanes = this.sounds();
      if (!ctx || !lanes.length) return;
      this.pause();
      if (this.place < this.round.from || this.place >= this.round.to) this.place = this.round.from;
      this.player = new Out.Player(ctx, { from: this.round.from, to: this.round.to, place: this.place });
      for (const l of lanes) this.player.add(l.out);
      this.level(); this.bar(); this.tick();
    }
    // The lit lane heard, at the loudness that stands now.
    level() {
      const lanes = this.sounds();
      this.player.voices.forEach((v, i) => { v.level = this.matched ? lanes[i].gain : 1; });
      this.player.hear(lanes.indexOf(this.lanes[this.lit]));
    }
    pause() {
      if (!this.player) return;
      this.place = this.player.place(); this.player.stop(); this.player = null; this.bar();
    }
    tick() {
      if (!this.player) return;
      const at = this.player.place();
      this.el.querySelectorAll(".wave").forEach((w) => { const s = this.lanes[+w.closest(".lane").dataset.i].out, x = at / (s.frames / s.rate) * 600, head = w.querySelector(".head"); head.setAttribute("x1", x); head.setAttribute("x2", x); });
      requestAnimationFrame(() => this.tick());
    }
    match() { this.matched = !this.matched; if (this.player) this.level(); this.bar(); }

    // Lane `i` is the lit one: the one that is heard, and the one Enter writes.
    light(i) {
      const held = this.el.contains(document.activeElement) && document.activeElement.closest(".lane");
      this.lit = i;
      this.el.querySelectorAll(".lane").forEach((l, k) => { l.classList.toggle("on", k === i); l.setAttribute("aria-checked", k === i); l.tabIndex = k === i ? 0 : -1; });
      if (this.player) this.level();
      if (held) this.focus();
    }
    focus() { const l = this.part(".lane.on"); (l || this.el).focus(); }

    click(e) {
      const what = e.target.closest("[data-do]"), lane = e.target.closest(".lane");
      if (what && what.dataset.do === "play") this.player ? this.pause() : this.play();
      else if (what && what.dataset.do === "match") this.match();
      else if (what && what.dataset.do === "more") this.on.more();
      else if (what && what.dataset.do === "keep") this.on.keep(this.lanes[+lane.dataset.i]);
      else if (lane) { this.light(+lane.dataset.i); if (!this.player) this.play(); }
    }
    key(e) {
      if (e.key === "Escape") { e.preventDefault(); this.on.leave(); return; }
      if (e.target.tagName === "INPUT" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest("button") && (e.key === "Enter" || e.key === " ")) return;
      const n = this.lanes.length, digit = NUMBERS.indexOf(e.key);
      if (!n) return;
      if (e.key.length === 1 && digit >= 0) { if (digit < n) this.light(digit); }
      else if (e.key === "ArrowDown" || e.key === "ArrowRight") this.light((this.lit + 1) % n);
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") this.light((this.lit + n - 1) % n);
      else if (e.key === " ") this.player ? this.pause() : this.play();
      else if (e.key === "Enter" && !this.lanes[this.lit].without) this.on.keep(this.lanes[this.lit]);
      else return;
      e.preventDefault();
    }

    /* ── drawing ── */
    out(lane) {
      const { out } = lane, beside = this.lanes.filter((l) => l !== lane && l.out.kind === out.kind).map((l) => l.out);
      if (out.kind === "sound") return Out.wave(out);
      if (out.kind === "picture") return Out.picture(out);
      if (out.kind === "text") return out.text ? Out.words(out, beside) : "";
      const like = beside.filter((t) => t.names.join() === out.names.join());
      const columns = out.names.map((_, c) => c).slice(1), differ = columns.filter((c) => like.some((t) => t.rows.length !== out.rows.length || t.rows.some((r, i) => r[c] !== out.rows[i][c])));
      return (differ.length ? differ : columns).map((c) => Out.chart(out, c, like)).join("");
    }
    laneHtml(lane, i) {
      const named = [lane, ...lane.also].map((l) => (l.without ? "without it" : `<code>${esc(l.source)}</code>`)).join(" and ");
      const exit = lane.exit || lane.out.text === "" ? `<span class="exit">exit ${lane.exit}</span>` : "";
      const down = lane.gain && lane.gain < 0.98 ? `<span class="down" title="turned down by this much so that all of them are as loud as each other">−${(-20 * Math.log10(lane.gain)).toFixed(1)} dB</span>` : "";
      return `<div class="lane${i === this.lit ? " on" : ""}" role="radio" aria-checked="${i === this.lit}" tabindex="${i === this.lit ? 0 : -1}" data-i="${i}"><span class="n">${NUMBERS[i] || ""}</span>`
        + `<div class="who">${named}${lane.also.length ? " did the same" : ""} <span class="about">${esc(lane.about || "")}${lane.alike ? ` An ear cannot tell it from ${esc(lane.alike)}.` : ""}</span></div>`
        + `<div class="end">${exit}${down}${lane.without ? "" : `<button class="action" data-do="keep" title="write it where the ?? stands">keep</button>`}</div>`
        + `<div class="shown">${this.out(lane)}${lane.err ? `<pre>${esc(lane.err)}</pre>` : ""}</div></div>`;
    }
    draw() {
      const held = this.el.contains(document.activeElement) && document.activeElement.closest(".lane");
      const box = this.part(".lanes");
      box.classList.toggle("pictures", this.lanes.length > 0 && this.lanes.every((l) => l.out.kind === "picture"));
      box.innerHTML = this.lanes.map((l, i) => this.laneHtml(l, i)).join("");
      this.part(".left").innerHTML = this.left.map((l) => `<details><summary>${l.source === null ? "" : `<code>${esc(l.source)}</code> `}${esc(l.what)}</summary><pre>${esc(l.words)}</pre></details>`).join("");
      const more = this.part('[data-do="more"]');
      more.hidden = !this.waiting; more.textContent = `run ${count(this.waiting, "more answer")}`;
      const n = this.lanes.length, sound = this.sounds().length > 0, runs = this.lanes.flatMap((l) => [l, ...l.also]), answers = runs.filter((l) => !l.without).length;
      if (n) this.say(`This is what the program does with ${answers === 1 ? "one answer" : `each of ${answers} answers`} for the ?? on line ${this.line}${answers < runs.length ? ", and without one" : ""}.${sound ? " They play together, and you hear the lit one." : ""}`);
      this.part(".keys").textContent = n ? `1 to ${Math.min(n, 10)} or the arrows choose${sound ? " · space pauses" : ""} · enter keeps · escape goes back to the text` : "";
      this.bar();
      if (held) this.focus();
    }
    bar() {
      const bar = this.part(".controls");
      bar.hidden = this.sounds().length === 0;
      bar.querySelector('[data-do="play"]').textContent = this.player ? "pause" : "play";
      const m = bar.querySelector('[data-do="match"]');
      m.textContent = this.matched ? "matched in loudness" : "each at its own loudness"; m.setAttribute("aria-pressed", this.matched);
    }
  }

  return { loudness, levels, sameSound, round, Panel };
});
