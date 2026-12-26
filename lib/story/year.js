/* one circle per day, sized by how much happened */
export function initYear(Y) {
  const cv = document.getElementById("days"),
    x = cv.getContext("2d"),
    say = document.getElementById("yearsay"),
    still = matchMedia("(prefers-reduced-motion:reduce)").matches || location.hash === "#still",
    d0 = new Date(Y.from + "T12:00:00Z"),
    MAX = Math.max(...Y.n),
    fmt = (d, o) => d.toLocaleDateString("en-GB", { timeZone: "UTC", ...o });
  const P = Y.n.map((n, i) => {
    const d = new Date(+d0 + i * 864e5);
    return { n, d, i, x: 0, y: 0, r: 0, k: 0 };
  });
  let W,
    H,
    mode = 0,
    sm,
    labels = [],
    unit,
    mx = -999,
    my = -999,
    heard = -1,
    seen = false,
    hold = 0;
  const rad = (n) => (n ? unit * (0.34 + 0.72 * Math.sqrt(n / MAX)) : unit * 0.13);
  function lay() {
    W = cv.clientWidth;
    sm = W < 520;
    const D = Math.min(devicePixelRatio || 1, 2),
      per = sm ? 14 : 0;
    if (!sm) {
      const g = (W - 14) / Math.ceil(P.length / 7);
      unit = g * 0.6;
      H = mode ? 330 : Math.max(210, g * 7 + 48);
    } else {
      unit = (W / 14) * 0.6;
      H = mode ? 360 : Math.ceil(P.length / 14) * (W / 14) * 0.92 + 8;
    }
    cv.style.height = H + "px";
    cv.width = W * D;
    cv.height = H * D;
    x.setTransform(D, 0, 0, D, 0, 0);
    labels = [];
    if (!mode) {
      const g = sm ? W / 14 : (W - 14) / Math.ceil(P.length / 7);
      let lm = -1;
      for (const p of P) {
        if (sm) {
          p.tx = ((p.i % 14) + 0.5) * g;
          p.ty = (((p.i / 14) | 0) + 0.5) * g * 0.92 + 4;
        } else {
          const c = (p.i / 7) | 0,
            m = p.d.getUTCMonth();
          p.tx = (c + 0.5) * g;
          p.ty = ((p.i % 7) + 0.5) * g + 36;
          if (p.i % 7 === 0 && m !== lm) {
            if (c && c < 50) labels.push([p.tx - g / 2, 12, fmt(p.d, { month: "short" }), "left"]);
            lm = m;
          }
        }
        p.tr = rad(p.n);
      }
    } else {
      const key = (p) =>
          mode === 1
            ? fmt(p.d, { month: "short", year: "2-digit" })
            : fmt(p.d, { weekday: "short" }),
        G = new Map();
      for (const p of P) {
        const k = key(p);
        G.has(k) || G.set(k, []);
        G.get(k).push(p);
      }
      if (mode === 2) {
        const e = [...G];
        e.push(e.shift());
        G.clear();
        e.forEach(([a, b]) => G.set(a, b));
      }
      for (const [k, l] of G)
        if (l.length < 15 && !l.some((p) => p.n)) {
          G.delete(k);
          for (const p of l) {
            p.tx = 0;
            p.ty = H - 34;
            p.tr = 0;
          }
        }
      const cw = W / G.size,
        u = sm ? 1.9 : 3.1;
      let c = 0;
      for (const [k, l] of G) {
        const on = l.filter((p) => p.n).sort((a, b) => b.n - a.n),
          cx = (c + 0.5) * cw;
        const put = [];
        for (const p of l) {
          if (!p.n) {
            p.tx = cx;
            p.ty = H - 34;
            p.tr = 0;
          }
        }
        for (const p of on) {
          const r = Math.sqrt(p.n) * u * (mode === 2 ? 0.86 : 1);
          let best = null;
          for (let a = -cw / 2 + r + 1; a <= cw / 2 - r - 1 + 0.01; a += Math.max(1.5, cw / 26)) {
            let y = H - 40 - r;
            for (const q of put) {
              const dx = Math.abs(q.x - a),
                s = q.r + r + 1.2;
              if (dx < s) y = Math.min(y, q.y - Math.sqrt(s * s - dx * dx));
            }
            if (!best || y + Math.abs(a) * -0.12 > best.s)
              best = { x: a, y, s: y - Math.abs(a) * 0.12 };
          }
          best ||= { x: 0, y: (put.at(-1)?.y ?? H - 40) - 2 * r };
          put.push({ x: best.x, y: best.y, r });
          p.tx = cx + best.x;
          p.ty = best.y;
          p.tr = r;
        }
        const sum = l.reduce((a, p) => a + p.n, 0),
          t = mode === 1 ? k.split(" ")[0] : k;
        if (!(sm && mode === 1 && c % 2)) labels.push([cx, H - 14, t, "center"]);
        const top = Math.min(H - 40, ...put.map((q) => q.y - q.r));
        if (!sm || mode === 2) labels.push([cx, top - 13, sum.toLocaleString("en"), "center", 1]);
        c++;
      }
    }
    draw(0);
  }
  const COL = (n) =>
    !n ? "#2f5a70" : n < 4 ? "#5589a2" : n < 12 ? "#6ea3bb" : n < 30 ? "#8cc0d8" : "#edf5f8";
  function draw(dt) {
    x.clearRect(0, 0, W, H);
    x.font = '500 16px "Funnel Display",sans-serif';
    x.textBaseline = "middle";
    for (const [a, b, t, al, big] of labels) {
      x.textAlign = al;
      x.fillStyle = big ? "#edf5f8" : "#b5cdd9";
      x.fillText(t, a, b);
    }
    let near = null,
      nd = 1e9;
    for (const p of P) {
      const e = still || !dt ? 1 : 1 - Math.exp(-dt * (5 + (p.i % 5)));
      p.x += (p.tx - p.x) * e;
      p.y += (p.ty - p.y) * e;
      p.r += (p.tr - p.r) * e;
      const d = Math.hypot(p.x - mx, p.y - my);
      if (d < nd) {
        nd = d;
        near = p;
      }
      const w = mode ? 0 : Math.max(0, 1 - d / (unit * 4.5));
      p.k +=
        ((p.i === heard ? 1 : w * w) - p.k) *
        (still ? 1 : Math.min(1, dt * (p.i === heard ? 40 : 9)));
    }
    for (const p of [...P].sort((a, b) => a.k - b.k)) {
      const r = p.r * (1 + p.k * (p.n ? 0.9 : 1.6));
      if (r < 0.3) continue;
      x.fillStyle = p.i === heard || (near === p && nd < unit * 1.6) ? "#b8432f" : COL(p.n);
      x.beginPath();
      x.arc(p.x, p.y - p.k * unit * 0.5, r, 0, 7);
      x.fill();
    }
    if (heard < 0 && nd < unit * 1.6) tell(near);
  }
  const tell = (p) => {
    const t = `${fmt(p.d, { weekday: "long", day: "numeric", month: "long" })}: ${p.n || "no"} ${p.n === 1 ? "contribution" : "contributions"}`;
    if (say.textContent !== t) say.textContent = t;
  };
  cv.addEventListener("pointermove", (e) => {
    const b = cv.getBoundingClientRect();
    mx = e.clientX - b.left;
    my = e.clientY - b.top;
  });
  cv.addEventListener("pointerdown", (e) => {
    const b = cv.getBoundingClientRect();
    mx = e.clientX - b.left;
    my = e.clientY - b.top;
  });
  cv.addEventListener("pointerleave", () => (mx = my = -999));
  const tabs = [...document.querySelectorAll("[data-y]")];
  tabs.forEach(
    (b) =>
      (b.onclick = () => {
        stop();
        mode = +b.dataset.y;
        tabs.forEach((t) => t.setAttribute("aria-pressed", t === b));
        const old = P.map((p) => [p.x, p.y, p.r]);
        lay();
        P.forEach((p, i) => ([p.x, p.y, p.r] = old[i]));
        if (mode) {
          const k = new Map();
          for (const p of P) {
            const q = fmt(
              p.d,
              mode === 1 ? { month: "long", year: "numeric" } : { weekday: "long" },
            );
            k.set(q, (k.get(q) || 0) + p.n);
          }
          const [a, n] = [...k].sort((a, b) => b[1] - a[1])[0];
          say.textContent =
            mode === 1
              ? `Busiest month: ${a}, with ${n}.`
              : `Busiest day of the week: ${a}, with ${n}.`;
        } else say.textContent = "Point at a day to see its count.";
      }),
  );
  /* a busy day is a higher, longer note. days off are rests */
  let ac, timer;
  const hear = document.getElementById("hear"),
    SC = [0, 3, 5, 7, 10],
    stop = () => {
      clearInterval(timer);
      heard = -1;
      hear.textContent = "Hear it";
    };
  hear.onclick = () => {
    if (heard >= 0) return stop();
    if (mode) tabs[0].click();
    ac ||= new (window.AudioContext || webkitAudioContext)();
    ac.resume();
    heard = 0;
    hear.textContent = "Stop";
    timer = setInterval(() => {
      const p = P[heard];
      if (!p) {
        stop();
        say.textContent = `That was ${Y.n.reduce((a, b) => a + b)} contributions.`;
        return;
      }
      if (p.n) {
        const s = Math.min(14, Math.round(Math.sqrt(p.n) * 1.75)),
          f = 196 * 2 ** ((((s / 5) | 0) * 12 + SC[s % 5]) / 12),
          o = ac.createOscillator(),
          g = ac.createGain(),
          t = ac.currentTime,
          l = 0.16 + Math.min(0.5, p.n / 60);
        o.type = "triangle";
        o.frequency.value = f;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.13, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0008, t + l);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + l + 0.02);
        tell(p);
      }
      heard++;
    }, 62);
  };
  lay();
  P.forEach((p) => {
    p.x = p.tx;
    p.y = p.ty;
    p.r = p.tr;
  });
  let pw = W;
  new ResizeObserver(() => {
    if (cv.clientWidth !== pw) {
      pw = cv.clientWidth;
      lay();
    }
  }).observe(cv);
  document.fonts?.ready.then(() => lay());
  let l = 0;
  (function f(n) {
    requestAnimationFrame(f);
    const b = cv.getBoundingClientRect(),
      dt = Math.min(0.05, (n - l) / 1000 || 0.016);
    l = n;
    if (b.bottom > 0 && b.top < innerHeight) draw(dt);
  })(0);
}
