import Lenis from "lenis";

/* one request, from the button to the end of the page */
export function initStory(TOY, tools) {
  const $ = (i) => document.getElementById(i),
    root = document.documentElement,
    calm = matchMedia("(prefers-reduced-motion:reduce)").matches || location.hash === "#still";
  if (calm) root.classList.add("calm");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    ss = (a, b, v) => {
      v = clamp((v - a) / (b - a));
      return v * v * (3 - 2 * v);
    },
    mix = (a, b, t) => a + (b - a) * t,
    rnd = Math.random;
  const cv = $("cv");
  let c = cv.getContext("2d");
  const STEP = 6;
  /* paper above and below, blue in the middle. "hot" is always yours */
  const DAY = {
      ch: "#21485d",
      sv: "#2d5a72",
      d: ["#8cc0d8", "#edf5f8", "#6ea3bb"],
      port: "#8cc0d8",
      pt: "#fff",
    },
    NIGHT = {
      ch: "#83b7ce",
      sv: "#6ea6bf",
      d: ["#10293a", "#2b6280", "#10293a"],
      port: "#17384a",
      pt: "#edf5f8",
    },
    HOT = "#b8432f",
    POOL = "#9ccbdf",
    PAPER = "#17384a";
  let toyB = null,
    toyKick = 0,
    W,
    H,
    small,
    w,
    E = null,
    spine = [],
    SY,
    SL,
    poolA,
    poolB,
    cards = [],
    rows = [],
    geo = "";

  /* a path: cubic curves resampled to even steps, so anything can travel along it at a steady pace */
  function path(p0, cs, wf) {
    const px = [p0[0]],
      py = [p0[1]];
    let a = p0;
    for (const [b, d, e] of cs) {
      for (let i = 1; i <= 60; i++) {
        const t = i / 60,
          u = 1 - t;
        px.push(u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * d[0] + t * t * t * e[0]);
        py.push(u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * d[1] + t * t * t * e[1]);
      }
      a = e;
    }
    const x = [],
      y = [];
    let len = 0,
      next = 0;
    for (let i = 1; i < px.length; i++) {
      const l = Math.hypot(px[i] - px[i - 1], py[i] - py[i - 1]);
      while (next <= len + l) {
        const t = l ? (next - len) / l : 0;
        x.push(mix(px[i - 1], px[i], t));
        y.push(mix(py[i - 1], py[i], t));
        next += STEP;
      }
      len += l;
    }
    x.push(px.at(-1));
    y.push(py.at(-1));
    const n = x.length,
      nx = [],
      ny = [];
    for (let i = 0; i < n; i++) {
      const j = Math.max(0, i - 1),
        k = Math.min(n - 1, i + 1),
        dx = x[k] - x[j],
        dy = y[k] - y[j],
        l = Math.hypot(dx, dy) || 1;
      nx.push(-dy / l);
      ny.push(dx / l);
    }
    return {
      x,
      y,
      nx,
      ny,
      n,
      len: (n - 1) * STEP,
      wf,
      top: Math.min(...y) - 120,
      bot: Math.max(...y) + 120,
    };
  }
  const at = (e, s) => {
    const f = clamp(s / STEP, 0, e.n - 1.001),
      i = f | 0,
      t = f - i;
    return [mix(e.x[i], e.x[i + 1], t), mix(e.y[i], e.y[i + 1], t), e.nx[i], e.ny[i]];
  };
  const down = (p, q, k = 0.55) => {
    const d = (q[1] - p[1]) * k;
    return [[p[0], p[1] + d], [q[0], q[1] - d], q];
  };

  /* what the channel is doing right now */
  const open = [0, 0, 1, 0, 0],
    openTo = [0, 0, 1, 0, 0],
    ORDER = [2, 1, 3, 0, 4],
    shut = [0, 0, 0],
    shutTo = [0, 0, 0],
    lw = [1, 0, 0];
  let oldWay = false,
    sayT = 0,
    bulge = 0,
    qlen = 0,
    Q = [],
    relT = 0,
    scaleT = 0,
    shutT = 0,
    route = 0,
    active = -1,
    said = "";

  function layout() {
    W = root.clientWidth;
    H = innerHeight;
    small = W < 760;
    w = small ? 24 : Math.min(58, W * 0.04);
    const d = Math.min(devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) {
      cv.width = Math.round(W * d);
      cv.height = Math.round(H * d);
    }
    c.setTransform(d, 0, 0, d, 0, 0);
    const R = (n) => {
      const b = n.getBoundingClientRect();
      return {
        l: b.left,
        r: b.right,
        t: b.top + scrollY,
        b: b.bottom + scrollY,
        h: b.height,
        w: b.width,
      };
    };
    const g = small ? W - 32 : W - Math.min(56, W * 0.036),
      p = R($("press")),
      a = R($("again")),
      s = ["j1s", "j2s", "j3s"].map((i) => R($(i))),
      wk = R($("work")),
      J1 = R($("j1"));
    cards = ["j1", "j2", "j3", "j4"].map((i, k) => ({ ...R($(i)), el: $(i), k: cards[k]?.k || 0 }));
    toyB = { ...R($("toy")), k: toyB?.k || 0 };
    poolA = J1.t;
    poolB = cards[2].b;
    const wide = !small && cards[2].l > cards[1].r;
    const cx = (b) => (b.l + b.r) / 2,
      P0 = [(p.l + p.r) / 2, (p.t + p.b) / 2];
    const h = s.map((b) => ({
      x: cx(b),
      t: b.t,
      b: b.b,
      a: b.t + b.h * (b === s[0] ? (small ? 0.52 : 0.5) : b === s[2] ? 0.16 : 0.2),
      z: b.b - b.h * 0.06,
      sp: b.w / 2 - (small ? 38 : 34),
    }));
    if (!small && W < 1240) {
      const m = s[0].w * 0.13;
      h[0].x += m;
      h[0].sp -= m;
    }
    /* 1: out of the button, round, down the side, into the queue */
    const [n1, n2] = [...document.querySelectorAll("h1 .ln")].map((n) => {
      const b = n.getBoundingClientRect(),
        z = n.lastElementChild;
      return {
        l: b.left,
        r: b.left + z.offsetLeft + z.offsetWidth - n.firstElementChild.offsetLeft,
        y: b.top + scrollY + b.height * 0.6,
        h: b.height,
      };
    });
    const y1 = n1.y,
      y2 = n2.y,
      wv = n1.h * 0.2,
      xl = n1.l + n1.h * 0.42,
      m1 = (n1.r + xl) / 2,
      m2 = (xl + n2.r) / 2,
      E0 = path(
        P0,
        [
          ...(small
            ? [
                [
                  [P0[0] + W * 0.02, P0[1] + (y1 - P0[1]) * 0.8],
                  [n1.r - W * 0.02, y1 + wv * 0.8],
                  [n1.r - W * 0.2, y1 + wv * 0.2],
                ],
                [
                  [n1.r - W * 0.32, y1 - wv * 0.2],
                  [m1 + W * 0.07, y1 - wv * 0.6],
                  [m1, y1],
                ],
              ]
            : [
                [
                  [P0[0] - W * 0.01, P0[1] + (y1 - P0[1]) * 0.95],
                  [n1.r + W * 0.06, y1 + wv],
                  [n1.r - W * 0.02, y1 + wv * 0.3],
                ],
                [
                  [n1.r - W * 0.09, y1 - wv * 0.7],
                  [m1 + W * 0.07, y1 - wv * 0.9],
                  [m1, y1],
                ],
              ]),
          [
            [m1 - W * 0.07, y1 + wv * 0.9],
            [xl + W * 0.07, y1 + wv * 0.5],
            [xl, y1],
          ],
          [
            [n1.l - n1.h * 0.72, y1 - wv * 0.6],
            [n1.l - n1.h * 0.72, y2 + wv * 0.6],
            [xl, y2],
          ],
          [
            [xl + W * 0.08, y2 - wv * 0.7],
            [m2 - W * 0.08, y2 - wv * 0.9],
            [m2, y2],
          ],
          [
            [m2 + W * 0.1, y2 + wv],
            [n2.r - W * 0.07, y2 + wv * 0.9],
            [n2.r, y2],
          ],
          [
            [mix(n2.r, g, 0.7), y2 - wv * 0.8],
            [g, y2 - wv * 0.5],
            [g, y2 + n2.h * 0.45],
          ],
          down([g, y2 + n2.h * 0.45], [g, J1.t - H * (small ? 0.16 : 0.2)]),
          ...(small
            ? [
                down([g, J1.t - H * 0.16], [g, h[0].t + 30], 0.4),
                down([g, h[0].t + 30], [h[0].x, h[0].t + 150], 0.6),
              ]
            : [
                [
                  [g, J1.t - H * 0.02],
                  [h[0].x, J1.t - H * 0.13],
                  [h[0].x, h[0].t + 30],
                ],
              ]),
          down([h[0].x, h[0].t + (small ? 150 : 30)], [h[0].x, h[0].a]),
        ],
        (q, e) => {
          const L = Math.min(
              small ? 210 : 420,
              Math.max(small ? 120 : 190, qlen * 1.35 + (small ? 70 : 110)),
            ),
            t = clamp((q - (e.len - L)) / L);
          return (
            (e.fat
              ? w * (small ? 1.3 : 1.5) +
                (w - w * (small ? 1.3 : 1.5)) * ss(e.fat - 260, e.fat + 60, q)
              : w) *
              (1 - 0.35 * ss(0.86, 1, t)) +
            bulge * Math.pow(Math.sin(Math.PI * Math.pow(t, 2.4)), 0.75)
          );
        },
      );
    const fan = (k, off, bump, wf) =>
      off.map((o, i) => {
        const b = h[k],
          m = (b.a + b.z) / 2,
          x = b.x + o * b.sp;
        return path(
          [b.x, b.a],
          [
            [
              [b.x, b.a + (m - b.a) * 0.5],
              [x, b.a + (m - b.a) * 0.25],
              [x, m],
            ],
            [
              [x, m + (b.z - m) * 0.75],
              [b.x, b.z - (b.z - m) * 0.5],
              [b.x, b.z],
            ],
          ],
          (q, e) => wf(i, q, e),
        );
      });
    const L1 = fan(0, [-1, -0.52, 0, 0.52, 1], 1, (i, q, e) =>
      open[i] < 0.12
        ? 0
        : open[i] * w * (0.55 + 0.75 * Math.exp(-Math.pow((q - e.len / 2) / (small ? 26 : 44), 2))),
    );
    const B = h[1],
      yy = (f) => mix(B.a, B.z, f),
      X = (o) => B.x + o * B.sp,
      cut = (i, q, e) =>
        w *
        0.86 *
        Math.sqrt(
          Math.max(
            0,
            1 -
              shut[i] *
                (1 - clamp((Math.abs(q - e.len * 0.5) - (small ? 26 : 46)) / (small ? 13 : 28))),
          ),
        );
    const ye = Math.min(mix(B.t, B.b, 0.72), wide ? h[2].a - 70 : 1e9),
      xe = B.x + B.sp * 0.8;
    const L2 = [0, 1, 2].map(() =>
      path(
        [B.x, B.a],
        [
          wide
            ? [
                [B.x, mix(B.a, B.z, 0.5)],
                [B.x, ye],
                [xe, ye],
              ]
            : down([B.x, B.a], [B.x, B.z]),
        ],
        () => w,
      ),
    );
    const L3 = fan(2, [-0.96, -0.32, 0.32, 0.96], 0, (i, q, e) => w * 0.8);
    const link = (p, q, ys) =>
      path(
        p,
        small
          ? [down(p, [g, p[1] + 70]), down([g, p[1] + 70], [g, q[1] - 70]), down([g, q[1] - 70], q)]
          : [
              down(p, [mix(p[0], q[0], 0.5), mix(p[1], q[1], 0.5)], 0.6).map((v, i) =>
                i === 1 ? [mix(p[0], q[0], 0.12), mix(p[1], q[1], 0.5)] : v,
              ),
              [[mix(p[0], q[0], 0.88), mix(p[1], q[1], 0.5)], [q[0], mix(p[1], q[1], 0.45)], q],
            ],
        () => w,
      );
    const T1 = link([h[0].x, h[0].z], [B.x, B.a]),
      T2 = wide
        ? path(
            [xe, ye],
            [
              [
                [mix(xe, h[2].x, 0.62), ye],
                [h[2].x, mix(ye, h[2].a, 0.1)],
                [h[2].x, h[2].a],
              ],
            ],
            () => w,
          )
        : link([B.x, B.z], [h[2].x, h[2].a]),
      end = [(a.l + a.r) / 2, (a.t + a.b) / 2],
      T3 = path(
        [h[2].x, h[2].z],
        [
          [
            [h[2].x, h[2].z + (small ? 45 : 70)],
            [g, h[2].z - (small ? 5 : 20)],
            [g, h[2].z + (small ? 80 : 150)],
          ],
          down([g, h[2].z + (small ? 80 : 150)], [g, wk.t + 50]),
          down([g, wk.t + 50], [g, end[1] - H * (small ? 0.3 : 0.42)]),
          down([g, end[1] - H * (small ? 0.3 : 0.42)], end, 0.6),
        ],
        () => w,
      );
    /* 4: a branch for every project you can see */
    rows = [];
    {
      let i = E0.n - 1;
      while (i > 0 && E0.y[i] > J1.t - 10) i--;
      E0.fat = i * STEP;
    }
    letters();
    E = { E0, L1, T1, L2, T2, L3, T3 };
    spine = [E0, L1[2], T1, L2[0], T2, L3[1], T3];
    SY = [];
    let m = -1e9;
    for (const e of spine)
      for (let i = 0; i < e.n - 1; i++) {
        m = Math.max(m, e.y[i]);
        SY.push(m);
      }
    SL = SY.length * STEP;
    for (const [i, b] of [0, 1, 2, 3].entries())
      lab[i] = { x: L3[i].x[L3[i].n >> 1], y: (h[2].a + h[2].z) / 2 };
    mark();
  }
  const lab = [];
  const onSpine = (S) => {
    for (let i = 0; i < spine.length; i++) {
      const l = (spine[i].n - 1) * STEP;
      if (S < l || i === spine.length - 1) return [i, Math.min(S, l)];
      S -= l;
    }
  };
  const spineAt = (y) => {
    let a = 0,
      b = SY.length - 1;
    while (a < b) {
      const m = (a + b) >> 1;
      SY[m] < y ? (a = m + 1) : (b = m);
    }
    return a * STEP;
  };

  /* requests */
  const D = [];
  let pend = [],
    sent = 0,
    home = 0;
  const pickLane = () => {
      const o = [0, 1, 2, 3, 4].filter((i) => open[i] > 0.6);
      return o[(rnd() * o.length) | 0] ?? 2;
    },
    pickRoute = () => {
      const o = [0, 1, 2].filter((i) => !shutTo[i]);
      return o[(rnd() * o.length) | 0];
    };
  const pickRow = () => {
    const o = rows.filter((r) => r.on);
    return rnd() < 0.55 ? rows.indexOf(o[(rnd() * o.length) | 0]) : -1;
  };
  function spawn(S, mine, at0) {
    if (D.length > 850) return;
    let [i, s] = onSpine(S),
      l = 0;
    if (i === 1) l = pickLane();
    if (i === 3) l = pickRoute();
    const k = (rnd() * 4) | 0;
    if (i === 5) l = k;
    D.push({
      st: i,
      l,
      s: s + (at0 ? rnd() * 30 : 0),
      lat: rnd() * 2 - 1,
      ll: 0,
      k,
      v: 0.8 + rnd() * 0.5,
      mine,
      g: 0,
      t: pickRow(),
      q: 0,
      b: 0,
      tone: (rnd() * 3) | 0,
    });
  }
  const edge = (d) =>
    d.b ? rows[d.t]?.e : [E.E0, E.L1[d.l], E.T1, E.L2[d.l], E.T2, E.L3[d.l], E.T3][d.st];
  function send(n, mine = true, S, rate = 70) {
    if (calm) return;
    if (mine) sent += n;
    pend.push({
      n,
      mine,
      rate,
      S: S ?? (scrollY < H * 0.45 ? 0 : Math.max(0, spineAt(scrollY - 40))),
    });
  }

  function step(dt) {
    for (const p of pend) {
      const m = Math.min(p.n, 1 + (p.acc = (((p.acc || 0) % 1) + dt * p.rate) | 0));
      for (let i = 0; i < m; i++) spawn(p.S, p.mine, 1);
      p.n -= m;
    }
    pend = pend.filter((p) => p.n > 0);
    let amb = 0;
    for (const d of D) if (!d.mine) amb++;
    const want = small ? 34 : 62;
    if (amb < want && rnd() < dt * 40) {
      const a = spineAt(scrollY - H * 0.5),
        b = spineAt(scrollY + H * 1.1);
      spawn(mix(a, b, rnd()), false);
    }
    /* the crowd: people wait in rows, the channel swells, and more lanes open */
    Q = D.filter((d) => d.st === 0 && !d.b && d.q).sort((a, b) => a.q - b.q);
    const per = Math.max(2, ((w + bulge * 0.7) / (small ? 14 : 22)) | 0);
    qlen = (Q.length / per) * (small ? 15 : 24);
    Q.forEach((d, i) => {
      d.goal = E.E0.len - (small ? 14 : 26) - ((i / per) | 0) * (small ? 15 : 24);
    });
    bulge +=
      (Math.min(small ? 96 : 158, Q.length * (small ? 1 : 1.7)) - bulge) * Math.min(1, dt * 3.2);
    const n = openTo.reduce((a, b) => a + b);
    scaleT += dt;
    if (Q.length > 14 && n < (oldWay ? 1 : 5) && scaleT > 0.75) {
      openTo[ORDER[n]] = 1;
      scaleT = 0;
    } else if (Q.length > 3) scaleT = Math.min(scaleT, 0.76);
    else if (n > 1 && scaleT > 3.2) {
      openTo[ORDER[n - 1]] = 0;
      scaleT = 1.6;
    }
    for (let i = 0; i < 5; i++) open[i] += (openTo[i] - open[i]) * Math.min(1, dt * 4);
    relT += dt * (5 + open.reduce((a, b) => a + (b > 0.6 ? 1 : 0), 0) * 8.5);
    relT = Math.min(relT, 3);
    while (relT >= 1 && Q.length && Q[0].s > E.E0.len - (small ? 40 : 60)) {
      const d = Q.shift();
      d.st = 1;
      d.l = pickLane();
      d.s = 0;
      d.q = 0;
      relT--;
    }
    {
      const wt = Q.length,
        o = open.reduce((a, b) => a + (b > 0.6 ? 1 : 0), 0);
      if ((sayT += dt) > 0.3) {
        sayT = 0;
        say(
          "j1t",
          wt > 6
            ? `${wt} students waiting, ${o} ${o === 1 ? "server" : "servers"} on.`
            : "Everyone gets in.",
        );
      }
    }
    /* paths that keep changing */
    for (let i = 0; i < 3; i++) shut[i] += (shutTo[i] - shut[i]) * Math.min(1, dt * 6);
    if (shutTo[route]) route = [0, 1, 2].find((i) => !shutTo[i]);
    for (let i = 0; i < 3; i++) lw[i] += ((i === route) - lw[i]) * Math.min(1, dt * 5);
    for (const r of rows) {
      r.k += ((rows[active] === r) - r.k) * Math.min(1, dt * 7);
      if (r.full && performance.now() > r.full) {
        r.full = 0;
        r.n = 0;
      }
    }
    const sp = small ? 150 : 250;
    for (let i = D.length - 1; i >= 0; i--) {
      const d = D[i],
        e = edge(d);
      if (!e || (d.b && !rows[d.t].on)) {
        d.b = 0;
        d.t = -1;
        continue;
      }
      d.g = Math.min(1, d.g + dt * 5);
      let v = sp * d.v;
      if (d.st === 0) {
        if (!d.q && d.s > e.len - 30 - qlen) d.q = performance.now() + rnd();
        if (d.q) {
          d.s += clamp((d.goal ?? d.s) - d.s, -v * dt, v * 1.3 * dt);
          d.s = Math.min(d.s, e.len - 5);
          if (!d.mine && off(d, e)) D.splice(i, 1);
          continue;
        }
      }
      if (d.st === 3) {
        const m = e.len * 0.5,
          gp = small ? 36 : 62;
        if (shutTo[d.l] && d.s < m - gp + 10) v *= -1.5;
        else if (shut[d.l] > 0.3 && d.s < m + gp) v *= 2.4;
        if (d.s < 0) {
          d.l = pickRoute();
          d.s = 0;
          v = Math.abs(v);
        }
      }
      if (d.st === 0 && d.s < E.E0.fat - 200) v *= small ? 1.7 : 2.3;
      d.s += v * dt;
      if (d.st === 6 && !d.b) {
        if (active >= 0 && rows[active].on && d.s < rows[active].br - 8) d.t = active;
        const r = rows[d.t];
        if (r && r.on && d.s >= r.br && d.s < r.br + 40 && !d.no) {
          d.b = 1;
          d.s = 0;
          continue;
        }
      }
      if (d.b) {
        const r = rows[d.t];
        if (d.s >= e.len) {
          if (r.lim && r.n >= r.lim) {
            r.full ||= performance.now() + 60000;
            d.b = 0;
            d.no = 1;
            d.s = r.br + 6;
            continue;
          }
          r.n++;
          r.pop = 1;
          if (d.mine) home++;
          D.splice(i, 1);
          continue;
        }
      } else if (d.s >= e.len) {
        d.s = 0;
        d.st++;
        if (d.st === 1) d.l = pickLane();
        if (d.st === 3) d.l = pickRoute();
        if (d.st === 5) d.l = d.k;
        if (d.st > 6) {
          if (d.mine) home++;
          D.splice(i, 1);
          continue;
        }
      }
      if (!d.mine && off(d, e)) D.splice(i, 1);
    }
  }
  const off = (d, e) => {
    const y = e.y[clamp((d.s / STEP) | 0, 0, e.n - 1)];
    return y < scrollY - H * 0.9 || y > scrollY + H * 1.7;
  };
  const say = (i, t) => {
    const n = $(i);
    if (n.textContent !== t) n.textContent = t;
  };

  /* your request, the big one. it goes where you scroll */
  let LS = 0,
    trail = [];
  function lead(dt) {
    const max = Math.max(1, root.scrollHeight - H),
      p = clamp(scrollY / max),
      ty = mix(E.E0.y[0], scrollY + H * (0.52 + 0.46 * p * p * p * p), ss(0, H * 0.35, scrollY));
    let T = scrollY < 4 ? 0 : spineAt(ty);
    if (p > 0.995) T = SL;
    const far = Math.abs(T - LS);
    LS += (T - LS) * (calm || far > H * 3 ? 1 : Math.min(1, dt * 6));
    const [i, s] = onSpine(LS);
    let x, y;
    if (i === 3) {
      x = y = 0;
      const f = s / spine[3].len;
      for (let r = 0; r < 3; r++) {
        const q = at(E.L2[r], f * E.L2[r].len);
        x += q[0] * lw[r];
        y += q[1] * lw[r];
      }
    } else [x, y] = at(spine[i], s);
    const l = trail[0];
    if (!l || Math.hypot(l[0] - x, l[1] - y) > H * 1.5) trail = [[x, y]];
    trail.unshift([x, y]);
    trail.length = Math.min(trail.length, 16);
  }

  function ribbon(e) {
    const a = scrollY - 90,
      b = scrollY + H + 90;
    if (e.bot < a || e.top > b) return;
    let run = [];
    const flush = () => {
      if (run.length > 1) {
        c.beginPath();
        run.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
        for (let i = run.length - 1; i >= 0; i--) c.lineTo(run[i][2], run[i][3]);
        c.fill();
        for (const p of [run[0], run.at(-1)]) {
          c.beginPath();
          c.arc((p[0] + p[2]) / 2, (p[1] + p[3]) / 2, p[4], 0, 7);
          c.fill();
        }
      }
      run = [];
    };
    for (let i = 0; i < e.n; i += i + 2 < e.n ? 2 : 1) {
      if (e.y[i] < a || e.y[i] > b) {
        flush();
        continue;
      }
      const r = e.wf(i * STEP, e) / 2;
      if (r < 2.2) {
        flush();
        continue;
      }
      run.push([
        e.x[i] + e.nx[i] * r,
        e.y[i] + e.ny[i] * r,
        e.x[i] - e.nx[i] * r,
        e.y[i] - e.ny[i] * r,
        r,
      ]);
    }
    flush();
  }
  const BLUE = "#8cc0d8",
    INK = "#edf5f8",
    PALE = "#5d92ab",
    WHITE = "#24506a",
    MID = "#6ea3bb";
  function thing(d, x, y, r, q) {
    const k = (d.th ??= (rnd() * 6) | 0),
      A = d.mine ? HOT : [BLUE, MID, INK][d.tone],
      B = A === HOT ? INK : WHITE;
    c.save();
    c.translate(x, y);
    c.rotate(d.lat * 0.5 + Math.sin(d.s * 0.012 + d.lat * 5) * 0.25);
    const box = (w, h, q) => {
      c.beginPath();
      c.roundRect(-w, -h, w * 2, h * 2, q);
      c.fill();
    };
    c.fillStyle = A;
    c.strokeStyle = B;
    c.lineWidth = r * 0.17;
    if (k === 0) {
      c.fillStyle = INK;
      box(r * 0.92, r * 1.08, r * 0.3);
      c.fillStyle = A === INK ? BLUE : A;
      c.beginPath();
      c.roundRect(-r * 0.7, -r * 0.86, r * 1.4, r * 1.3, r * 0.2);
      c.fill();
      c.fillStyle = A === HOT ? INK : WHITE;
      c.beginPath();
      c.arc(0, -r * 0.32, r * 0.26, 0, 7);
      c.fill();
      c.beginPath();
      c.arc(0, r * 0.44, r * 0.46, Math.PI, 0);
      c.fill();
    } else if (k === 1) {
      box(r * 0.9, r * 0.9, [r * 0.35, r * 0.35, r * 0.35, r * 0.08]);
      c.beginPath();
      for (const [a, b] of [
        [-0.38, 0.5],
        [0, 0.5],
        [0.38, 0.1],
      ]) {
        c.moveTo(-r * 0.5, r * a);
        c.lineTo(r * b, r * a);
      }
      c.stroke();
    } else if (k === 2) {
      box(r * 1.1, r * 0.78, r * 0.3);
      c.beginPath();
      c.moveTo(-r * 0.66, -r * 0.3);
      c.lineTo(0, r * 0.18);
      c.lineTo(r * 0.66, -r * 0.3);
      c.stroke();
    } else if (k === 3) {
      c.beginPath();
      c.arc(0, 0, r * 0.95, 0, 7);
      c.fill();
      c.fillStyle = B;
      c.font = `600 ${r * 1.25}px "Funnel Display",sans-serif`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("₹", 0, r * 0.08);
    } else if (k === 4) {
      box(r * 0.88, r * 0.88, r * 0.28);
      c.beginPath();
      c.moveTo(-r * 0.88, -r * 0.25);
      c.lineTo(r * 0.88, -r * 0.25);
      c.moveTo(0, -r * 0.88);
      c.lineTo(0, -r * 0.25);
      c.stroke();
    } else {
      c.beginPath();
      c.moveTo(-r * 0.7, -r * 0.95);
      c.lineTo(r * 0.9, r * 0.12);
      c.lineTo(r * 0.02, r * 0.28);
      c.lineTo(-r * 0.3, r);
      c.closePath();
      c.strokeStyle = A;
      c.fill();
      c.stroke();
    }
    c.restore();
  }
  /* the name: the stream runs behind most letters and over a few, and every letter feels it go by */
  const LT = [...document.querySelectorAll("h1 i")].map((el, i) => ({
      el,
      i,
      y: 0,
      v: 0,
      a: 0,
      av: 0,
      f: 0,
      ft: 0,
      s: 0,
      over: false,
    })),
    ov = $("over"),
    oc = ov.getContext("2d");
  function letters() {
    const d = Math.min(devicePixelRatio || 1, 2),
      h1 = document.querySelector("h1").getBoundingClientRect();
    ov.width = ov.clientWidth * d;
    ov.height = ov.clientHeight * d;
    oc.setTransform(d, 0, 0, d, 0, 0);
    for (const l of LT) {
      let x = 0,
        y = 0,
        n = l.el;
      while (n && n !== document.body) {
        x += n.offsetLeft;
        y += n.offsetTop;
        n = n.offsetParent;
      }
      const hh = l.el.offsetHeight;
      l.h = hh * 0.68;
      l.x = x;
      l.t = y + hh * 0.16;
      l.w = l.el.offsetWidth;
    }
  }
  let mX = -999,
    mY = -999,
    mV = 0;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch") {
      mV = Math.min(1, mV + Math.hypot(e.movementX, e.movementY) / 140);
      mX = e.clientX;
      mY = e.clientY + scrollY;
    }
  });
  function name(dt) {
    if (scrollY > H || calm) return;
    const pts = [];
    for (const d of D)
      if (d.st === 0 && !d.q && d.s < E.E0.fat) {
        const q = at(E.E0, d.s);
        pts.push([q[0], q[1], d.mine ? 1 : 0.3, d]);
      }
    pts.push([trail[0]?.[0] ?? -99, trail[0]?.[1] ?? -99, 1.5]);
    for (const l of LT) {
      let f = 0,
        s = 0;
      const cx = l.x + l.w / 2;
      for (const [x, y, m, d] of pts)
        if (y > l.t && y < l.t + l.h && Math.abs(x - cx) < l.w * 0.6) {
          f += m;
          if (d?.mine && d.lt !== l.i && !full) {
            d.lt = l.i;
            l.ft = Math.min(1, l.ft + 0.012);
          }
          s += ((cx - x) / l.w) * m;
        }
      if (mX > l.x && mX < l.x + l.w && mY > l.t + l.h * 0.15 && mY < l.t + l.h) {
        f += mV * 3;
        s += ((cx - mX) / l.w) * mV * 3;
      }
      f = Math.min(5, f);
      const u = l.h / 250;
      l.v += (-f * 8 * u - l.y) * 170 * dt - l.v * 11 * dt;
      l.y += l.v * dt;
      l.av += (clamp(s, -2, 2) * 4 - l.a) * 150 * dt - l.av * 10 * dt;
      l.a += l.av * dt;
      l.el.style.transform = `translateY(${l.y.toFixed(2)}px) rotate(${l.a.toFixed(2)}deg)`;
      l.f += (l.ft - l.f) * Math.min(1, dt * 3);
      l.s += (clamp(-l.a * 1.8 - l.av * 0.25, -24, 24) - l.s) * Math.min(1, dt * 6);
      const F = l.f < 0.004 ? 0 : 17 + l.f * 66;
      if (F !== l.F || (l.f > 0.004 && l.f < 0.996)) {
        l.F = F;
        l.el.style.setProperty("--f", F.toFixed(1) + "%");
        l.el.style.setProperty("--s", l.s.toFixed(1));
      }
    }
    goal();
    mV *= Math.exp(-dt * 5);
  }
  /* every request you send tops up the letters it passes. fill them all and the name has a small party */
  let full = 0;
  const goal = () => {
    const n = LT.filter((l) => l.ft >= 0.99).length;
    if (!full && n === LT.length) {
      full = performance.now();
      LT.forEach((l, i) =>
        setTimeout(() => {
          l.v -= 900;
        }, i * 70),
      );
      setTimeout(
        () =>
          LT.forEach((l, i) =>
            setTimeout(() => {
              l.v -= 700;
            }, i * 70),
          ),
        1000,
      );
      send(60);
      say("goal", "You filled it. It drains in a moment.");
    } else if (full && performance.now() - full > 5200) {
      LT.forEach((l, i) => setTimeout(() => (l.ft = 0), i * 90));
      if (performance.now() - full > 7000) {
        full = 0;
        say("goal", "Go again?");
      }
    } else if (!full) {
      const p = ((LT.reduce((a, l) => a + l.ft, 0) / LT.length) * 100) | 0;
      if (p > 0) say("goal", `My name is ${p}% full.`);
    }
  };
  LT.forEach((l) =>
    l.el.addEventListener("pointerdown", () => {
      if (calm) return;
      l.v -= 620;
      let best = 0,
        bd = 1e9;
      for (let i = 0; i < E.E0.fat / STEP; i += 3) {
        const q = Math.hypot(E.E0.x[i] - l.x - l.w / 2, E.E0.y[i] - l.t - l.h * 0.55);
        if (q < bd) {
          bd = q;
          best = i;
        }
      }
      send(7, true, Math.max(0, best * STEP - 60), 60);
    }),
  );
  /* loose things around the name. drag them about, or open them */
  const STK = [...document.querySelectorAll(".stk")].map((el, i) => {
    const s = { el, x: 0, y: 0, vx: 0, vy: 0, r: [-7, 2, -2, 3, 5, 2][i], i, d: null };
    let moved = 0;
    el.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      el.setPointerCapture(e.pointerId);
      s.d = [e.clientX - s.x, e.clientY - s.y];
      moved = 0;
    });
    el.addEventListener("pointermove", (e) => {
      if (!s.d) return;
      const x = e.clientX - s.d[0],
        y = e.clientY - s.d[1];
      moved += Math.abs(x - s.x) + Math.abs(y - s.y);
      s.vx = (x - s.x) * 30;
      s.vy = (y - s.y) * 30;
      s.x = x;
      s.y = y;
    });
    for (const n of ["pointerup", "pointercancel"]) el.addEventListener(n, () => (s.d = null));
    el.addEventListener("click", (e) => {
      if (e.detail && moved > 6) return;
      if (el.dataset.pick) {
        const b = document.querySelector(`[data-t=${el.dataset.pick}]`);
        if (b.closest(".fold:not(.open)")) document.querySelector("[data-f=f1]").click();
        b.click();
      }
      go(el.dataset.go);
    });
    return s;
  });
  const nudge = () => {
    const p = $("press").getBoundingClientRect(),
      x = (p.left + p.right) / 2,
      y = (p.top + p.bottom) / 2;
    for (const s of STK) {
      const b = s.el.getBoundingClientRect(),
        dx = (b.left + b.right) / 2 - x,
        dy = (b.top + b.bottom) / 2 - y,
        l = Math.hypot(dx, dy) || 1,
        f = Math.min(900, 17e4 / l);
      s.vx += (dx / l) * f;
      s.vy += (dy / l) * f;
    }
  };
  function float(dt) {
    if (scrollY > H || calm) return;
    for (const s of STK) {
      if (!s.d) {
        s.vx += (-s.x * 60 - s.vx * 7) * dt;
        s.vy += (-s.y * 60 - s.vy * 7) * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }
      s.el.style.transform = `translate(${s.x.toFixed(1)}px,${(s.y + Math.sin(tm * 1.1 + s.i * 2) * 6).toFixed(1)}px) rotate(${(s.r + Math.sin(tm * 0.8 + s.i) * 2 + clamp(s.vx * 0.012, -14, 14)).toFixed(2)}deg)`;
    }
  }
  function overlay() {
    return;
    oc.clearRect(0, 0, W, H);
    oc.save();
    oc.beginPath();
    for (const l of LT)
      if (l.over) oc.rect(l.x + l.w * 0.12, l.t - l.h * 0.1, l.w * 0.7, l.h * 1.2);
    oc.clip();
    const keep = c;
    c = oc;
    c.fillStyle = DAY.ch;
    ribbon(E.E0);
    dots(DAY);
    leadDot();
    c = keep;
    oc.restore();
  }
  const KIND = ["#17384a", "#5d92ab", "#4d8099", "#edf5f8"],
    AMT = ["240", "90", "1,200", "65", "499", "310", "750"];
  function dots(th) {
    const R = small ? 7.5 : 10.5;
    c.lineJoin = c.lineCap = "round";
    for (const d of D) {
      const e = edge(d);
      if (!e) continue;
      const q = at(e, d.s);
      if (q[1] < scrollY - 30 || q[1] > scrollY + H + 30) continue;
      const half = Math.max(0, e.wf(d.s, e) / 2 - R - 1);
      d.ll += ((d.st >= 4 && d.st <= 5 ? 0 : d.lat * half) - d.ll) * 0.16;
      const X = q[0] + q[2] * d.ll,
        Y = q[1] + q[3] * d.ll,
        ax = X - mX,
        ay = Y - mY,
        al = Math.hypot(ax, ay) || 1,
        push = al < 110 ? (1 - al / 110) * 46 : 0;
      d.px = (d.px || 0) + ((ax / al) * push - (d.px || 0)) * 0.14;
      d.py = (d.py || 0) + ((ay / al) * push - (d.py || 0)) * 0.14;
      const x = X + d.px,
        y = Y + d.py,
        r = R * d.g,
        col = d.mine ? HOT : th.d[d.tone];
      c.fillStyle = col;
      if (d.st === 0 && d.s < e.fat) {
        thing(d, x, y, (small ? 9.5 : 17) * d.g, q);
        continue;
      }
      if (d.st <= 2) {
        c.beginPath();
        c.arc(x, y - r * 0.52, r * 0.46, 0, 7);
        c.moveTo(x + r * 0.8, y + r * 0.9);
        c.arc(x, y + r * 0.9, r * 0.8, 0, Math.PI, true);
        c.closePath();
        c.fill();
      } else if (d.st === 3) {
        c.beginPath();
        c.moveTo(x - r * 0.6, y - r * 0.9);
        c.lineTo(x + r * 0.8, y + r * 0.1);
        c.lineTo(x, y + r * 0.25);
        c.lineTo(x - r * 0.25, y + r);
        c.closePath();
        c.fill();
      } else if (d.st <= 5) {
        const t = "₹" + AMT[(d.id ??= (rnd() * 7) | 0)];
        c.font = "500 " + (small ? 14 : 16) + 'px "Funnel Display",sans-serif';
        const m = (c.measureText(t).width / 2 + 9) * d.g,
          h = (small ? 11 : 13) * d.g;
        c.fillStyle = d.mine ? HOT : KIND[d.k];
        c.beginPath();
        c.roundRect(x - m, y - h, m * 2, h * 2, h);
        c.fill();
        if (d.g > 0.9) {
          c.fillStyle = !d.mine && d.k === 3 ? "#24506a" : "#edf5f8";
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText(t, x, y + 1);
        }
      } else {
        c.beginPath();
        c.roundRect(x - r, y - r * 0.7, r * 2, r * 1.4, r * 0.4);
        c.fill();
        c.strokeStyle = th.ch;
        c.lineWidth = r * 0.22;
        c.beginPath();
        c.moveTo(x - r * 0.55, y - r * 0.25);
        c.lineTo(x, y + r * 0.2);
        c.lineTo(x + r * 0.55, y - r * 0.25);
        c.stroke();
      }
    }
  }
  function world(th) {
    c.fillStyle = th.ch;
    const all = [E.E0, ...E.L1, E.T1, ...E.L2, E.T2, ...E.L3, E.T3];
    all.forEach(ribbon);
    for (const r of rows) if (r.on) ribbon(r.e);
    for (const r of rows)
      if (r.on) {
        const R = (small ? 17 : 21) + r.k * (small ? 4 : 7) + (r.pop = (r.pop || 0) * 0.86) * 3;
        c.fillStyle = r.k > 0.5 ? HOT : th.port;
        c.beginPath();
        c.arc(r.px, r.y, R, 0, 7);
        c.fill();
        c.fillStyle = r.k > 0.5 ? "#edf5f8" : th.pt;
        c.font = `500 ${small ? 14 : 16}px "Funnel Display",sans-serif`;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(r.full ? "full" : r.n > 999 ? "999" : r.n, r.px, r.y + 1);
      }
    dots(th);
    leadDot();
    if (th === NIGHT) {
      c.font = `500 ${small ? 16 : 20}px "Funnel Display",sans-serif`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      ["UPI", "IMPS", "NEFT", "RTGS"].forEach((t, i) => {
        const l = lab[i],
          m = c.measureText(t).width / 2 + (small ? 10 : 16);
        c.fillStyle = "#17384a";
        c.beginPath();
        c.roundRect(l.x - m, l.y - (small ? 16 : 20), m * 2, small ? 32 : 40, 20);
        c.fill();
        c.fillStyle = "#edf5f8";
        c.fillText(t, l.x, l.y + 1);
      });
    }
  }
  function leadDot() {
    for (let i = trail.length - 1; i >= 0; i--) {
      const r = (small ? 11 : 16) * (1 - (i / trail.length) * 0.75);
      c.fillStyle = HOT;
      c.beginPath();
      c.arc(trail[i][0], trail[i][1], r, 0, 7);
      c.fill();
    }
  }
  /* cards with soft edges that never sit quite still */
  function blob(b, t) {
    const r = small ? 34 : 58,
      w = b.r - b.l,
      h = b.b - b.t,
      A = w - 2 * r,
      B = h - 2 * r,
      q = (Math.PI * r) / 2,
      P = 2 * (A + B) + 4 * q,
      a = (small ? 1.6 : 3.2) + b.k * 3.4,
      n = Math.round(P / 7);
    for (let i = 0; i <= n; i++) {
      let u = ((i % n) / n) * P,
        x,
        y,
        X,
        Y;
      const U = (u / P) * Math.PI * 2,
        arc = (cx, cy, s) => {
          const f = s + u / r;
          X = Math.cos(f);
          Y = Math.sin(f);
          x = cx + X * r;
          y = cy + Y * r;
        };
      if (u < A) {
        x = b.l + r + u;
        y = b.t;
        X = 0;
        Y = -1;
      } else if ((u -= A) < q) arc(b.r - r, b.t + r, -Math.PI / 2);
      else if ((u -= q) < B) {
        x = b.r;
        y = b.t + r + u;
        X = 1;
        Y = 0;
      } else if ((u -= B) < q) arc(b.r - r, b.b - r, 0);
      else if ((u -= q) < A) {
        x = b.r - r - u;
        y = b.b;
        X = 0;
        Y = 1;
      } else if ((u -= A) < q) arc(b.l + r, b.b - r, Math.PI / 2);
      else if ((u -= q) < B) {
        x = b.l;
        y = b.b - r - u;
        X = -1;
        Y = 0;
      } else {
        u -= B;
        arc(b.l + r, b.t + r, Math.PI);
      }
      const o = a * (Math.sin(U * 4 + t) + Math.sin(U * 7 - t * 0.8) * 0.7);
      i ? c.lineTo(x + X * o, y + Y * o) : c.moveTo(x + X * o, y + Y * o);
    }
    c.closePath();
  }
  function draw(t) {
    c.save();
    c.fillStyle = PAPER;
    c.fillRect(0, 0, W, H);
    c.translate(0, -scrollY);
    world(DAY);
    const on = cards.filter((b) => b.t < scrollY + H + 30 && b.b > scrollY - 30);
    if (on.length) {
      c.beginPath();
      for (const b of on) {
        b.k += (b.el.matches(":hover") - b.k) * 0.06;
        blob(b, t + b.t);
      }
      c.fillStyle = POOL;
      c.fill();
      c.save();
      c.clip();
      world(NIGHT);
      c.restore();
    }
    const b = toyB;
    if (b && b.t < scrollY + H + 30 && b.b > scrollY - 30) {
      b.k += ((toyKick > tm ? 2.2 : 0) - b.k) * 0.08;
      c.beginPath();
      blob(b, t * 1.1);
      c.fillStyle = "#21485d";
      c.fill();
    }
    c.restore();
  }

  const lenis = !calm ? new Lenis({ lerp: 0.09 }) : null;
  let last = 0,
    tm = 0,
    met = false,
    ty = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    lenis?.raf(now);
    const dt = Math.min(0.04, (now - last) / 1000 || 0.016);
    last = now;
    if (!calm) {
      tm += dt;
      step(dt);
      if (!met && scrollY > poolA - H * 0.45 && scrollY < poolA + H) {
        met = true;
        send(small ? 90 : 120, false, spineAt(poolA - 60));
      }
    }
    lead(dt);
    name(dt);
    float(dt);
    if (!calm) $("know").drift(dt);
    draw(tm);
    overlay();
    if (now - ty > 250) {
      ty = now;
      here();
      say(
        "tally",
        sent
          ? `You sent ${sent.toLocaleString("en")} requests. ${home.toLocaleString("en")} ${home === 1 ? "has" : "have"} been answered so far.`
          : "That’s what happens after you press the button.",
      );
    }
  }

  /* a page that keeps rearranging, by itself or by your hand, and an agent that still finds the button */
  {
    const room = $("room"),
      it = (k) => room.querySelector(`[data-e=${k}]`),
      ptr = $("ptr"),
      eye = $("eye"),
      KS = ["t", "a", "b", "p", "go"],
      L = [
        { t: [0, 0], a: [0, 0.3], b: [0.54, 0.3], p: [0, 0.58], go: [0.54, 0.8] },
        { t: [0.4, 0.02], go: [0, 0.02], a: [0.54, 0.32], b: [0.54, 0.6], p: [0, 0.4] },
        { p: [0.54, 0], t: [0, 0.22], b: [0, 0.5], go: [0.54, 0.5], a: [0, 0.8] },
        { a: [0, 0], b: [0.54, 0], t: [0.2, 0.28], go: [0.27, 0.52], p: [0.54, 0.78] },
        { go: [0.54, 0.22], p: [0, 0], t: [0, 0.42], a: [0, 0.76], b: [0.54, 0.76] },
      ];
    let n = 0,
      ts = [],
      next = 0,
      look = false,
      pos = {};
    const put = (k) =>
        (it(k).style.transform =
          `translate(${pos[k][0] * room.clientWidth}px,${pos[k][1] * (room.clientHeight - 54)}px)`),
      aim = (k) => {
        const t = `translate(${(pos[k][0] + 0.24) * room.clientWidth}px,${pos[k][1] * (room.clientHeight - 54) + 18}px)`;
        ptr.style.transform = eye.style.transform = t;
      };
    const after = (ms, f) => ts.push(setTimeout(f, calm ? 0 : ms));
    const seek = (why) => {
      ts.forEach(clearTimeout);
      ts = [];
      room.querySelectorAll(".read,.hit").forEach((x) => x.classList.remove("read", "hit"));
      eye.classList.remove("got");
      say("j2t", why);
      next = performance.now() + 6400;
      let t = 850;
      if (look)
        for (const k of ["a", "p", "b", "t"].sort(() => rnd() - 0.5).slice(0, 2)) {
          after(t, () => aim(k));
          t += 560;
        }
      else
        for (const k of KS.slice(0, 4)) {
          after(t, () => it(k).classList.add("read"));
          after(t + 230, () => it(k).classList.remove("read"));
          t += 170;
        }
      after(t, () => aim("go"));
      after(t + (look ? 520 : 850), () => {
        it("go").classList.add("hit");
        eye.classList.add("got");
        say("j2t", look ? "Spotted the button." : "Read its way to the button.");
      });
    };
    const move = () => {
      n = (n + 1 + ((rnd() * 3) | 0)) % L.length;
      pos = structuredClone(L[n]);
      KS.forEach(put);
      seek("The page just moved.");
    };
    move();
    $("more2").onclick = move;
    new ResizeObserver(() => {
      KS.forEach(put);
      aim("go");
    }).observe(room);
    let held = null;
    KS.forEach((k) => {
      const b = it(k);
      b.addEventListener("pointerdown", (e) => {
        if (e.button) return;
        b.setPointerCapture(e.pointerId);
        held = {
          k,
          x: e.clientX - pos[k][0] * room.clientWidth,
          y: e.clientY - pos[k][1] * (room.clientHeight - 54),
        };
        b.classList.add("held");
        ts.forEach(clearTimeout);
      });
      b.addEventListener("pointermove", (e) => {
        if (held?.k !== k) return;
        pos[k] = [
          clamp((e.clientX - held.x) / room.clientWidth, 0, 0.58),
          clamp((e.clientY - held.y) / (room.clientHeight - 54), 0, 1),
        ];
        put(k);
        next = performance.now() + 9e3;
      });
      for (const v of ["pointerup", "pointercancel"])
        b.addEventListener(v, () => {
          if (held?.k !== k) return;
          held = null;
          b.classList.remove("held");
          seek(k === "go" ? "You moved the button." : "You moved something.");
        });
    });
    document.querySelectorAll("#j2 .flip button").forEach(
      (b) =>
        (b.onclick = () => {
          look = b.dataset.w === "new";
          document
            .querySelectorAll("#j2 .flip button")
            .forEach((x) => x.setAttribute("aria-pressed", x === b));
          room.classList.toggle("look", look);
          say(
            "howt",
            look
              ? "It only sees the picture, the way you do. Drag things about to make it harder."
              : "It goes through the page’s code. Drag things about to make it harder.",
          );
          seek("Starting again.");
        }),
    );
    if (!calm)
      setInterval(() => {
        if (!held && performance.now() > next) {
          const b = room.getBoundingClientRect();
          if (b.top < H && b.bottom > 0) move();
        }
      }, 300);
  }
  /* a messy line from a bank, and three guesses */
  {
    const G = [
      ["UPI/409112/CANTEEN/OKAXIS", 2, "Food", ["Rent", "Food", "Travel"]],
      ["NEFT/HDFC/N2210/HOSTEL MAR", 3, "Rent", ["Rent", "Shopping", "Food"]],
      ["IMPS/77310/CHENNAI METRO/TKT", 2, "Travel", ["Phone", "Food", "Travel"]],
      ["RTGS/SBIN/R5521/SEM FEES", 3, "College", ["College", "Travel", "Rent"]],
      ["UPI/88214/PREPAID RECH/YBL", 2, "Phone", ["Food", "Phone", "College"]],
    ];
    let g = 0,
      done = false;
    const ask = () => {
      const [t, key, ans, o] = G[g % G.length];
      done = false;
      say("gq", g ? "And this one?" : "What was this one for?");
      $("raw").innerHTML = t
        .split("/")
        .map((x, i) => `<i data-i="${i}">${x}</i>`)
        .join("/");
      $("opts").innerHTML = "";
      for (const x of o) {
        const b = document.createElement("button");
        b.textContent = x;
        b.onclick = () => {
          if (done) return;
          if (x !== ans) {
            b.classList.remove("no");
            void b.offsetWidth;
            b.classList.add("no");
            say("gq", "Not that. One word in there gives it away.");
            return;
          }
          done = true;
          b.classList.add("yes");
          document
            .querySelectorAll("#raw i")
            .forEach((n) => n.classList.add(+n.dataset.i === key ? "key" : "gone"));
          say("gq", `Yes, ${ans.toLowerCase()}. The rest is noise.`);
          send(10, true, spineAt(E.T2.y.at(-1) - H * 0.3), 9);
          g++;
          setTimeout(ask, 2400);
        };
        $("opts").append(b);
      }
    };
    ask();
  }
  $("more1").onclick = () => send(100, true, Math.max(0, spineAt(E.E0.y.at(-1) - H * 0.5)));
  $("more3").onclick = () => send(14, true, spineAt(E.T2.y.at(-1) - H * 0.3), 6);
  /* the platform before the rebuild, with one server, and after it */
  document.querySelectorAll("#j1 .flip button").forEach(
    (b) =>
      (b.onclick = () => {
        oldWay = b.dataset.w === "old";
        document
          .querySelectorAll("#j1 .flip button")
          .forEach((n) => n.setAttribute("aria-pressed", n === b));
        say(
          "flipt",
          oldWay
            ? "Everyone waits for the same server."
            : "When students pile in, more servers start.",
        );
        if (oldWay) openTo.forEach((_, i) => (openTo[i] = +(i === 2)));
        if (Q.length < 50) $("more1").click();
      }),
  );
  /* tools: pick a logo, see where it was used, and go there */
  {
    const K = tools,
      J = { j1: "Sstudize", j2: "Samsung", j3: "Metis", j4: "DigiTruce" },
      bs = [...document.querySelectorAll(".tl")],
      P = bs.map((el, i) => ({ el, i, x: 0, y: 0, vx: 0, vy: 0 })),
      wh = $("twhere");
    const openToy = (k) => {
      const b = document.querySelector(`[data-t=${k}]`);
      if (b.closest(".fold:not(.open)")) document.querySelector("[data-f=f1]").click();
      b.click();
      go("#work");
    };
    const pick = (el, quiet) => {
      const [n, u, note] = K[el.dataset.k];
      bs.forEach((b) => b.setAttribute("aria-pressed", b === el));
      $("tname").textContent = n;
      wh.innerHTML = "";
      if (note) wh.innerHTML = `<p>${note}</p>`;
      for (const k of u) {
        const b = document.createElement("button");
        b.className = "go";
        if (J[k]) b.textContent = J[k];
        else {
          const t = document.querySelector(`[data-t=${k}]`);
          b.append(t.querySelector("svg").cloneNode(true), t.querySelector("b").textContent);
        }
        b.onclick = () => (J[k] ? go("#" + k) : openToy(k));
        wh.append(b);
      }
      if (!quiet && !calm) {
        const p = P[bs.indexOf(el)],
          a = el.getBoundingClientRect();
        for (const q of P) {
          if (q === p) continue;
          const b = q.el.getBoundingClientRect(),
            dx = b.left + b.width / 2 - a.left - a.width / 2,
            dy = b.top + b.height / 2 - a.top - a.height / 2,
            l = Math.hypot(dx, dy) || 1,
            f = Math.min(420, 3.6e4 / l);
          q.vx += (dx / l) * f;
          q.vy += (dy / l) * f;
        }
      }
    };
    bs.forEach((b) => (b.onclick = () => pick(b)));
    pick(bs[0], true);
    $("know").drift = (dt) => {
      const r = $("know").getBoundingClientRect();
      if (r.top > H || r.bottom < 0) return;
      for (const q of P) {
        q.vx += (-q.x * 70 - q.vx * 8) * dt;
        q.vy += (-q.y * 70 - q.vy * 8) * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.el.style.transform = `translate(${q.x.toFixed(1)}px,${(q.y + Math.sin(tm * 0.9 + q.i * 0.8) * 5).toFixed(1)}px)`;
      }
    };
  }
  /* the bar */
  const links = [...document.querySelectorAll("#bar a")];
  let cur = null;
  function here() {
    const y = scrollY + H * 0.45;
    let k = links[0];
    for (const a of links)
      if (document.querySelector(a.hash).getBoundingClientRect().top + scrollY <= y) k = a;
    if (scrollY > root.scrollHeight - H - 8) k = links.at(-1);
    if (k !== cur) {
      cur?.removeAttribute("aria-current");
      cur = k;
      k.setAttribute("aria-current", "true");
      mark();
    }
  }
  function mark() {
    if (!cur) return;
    const b = $("blob");
    b.style.width = cur.offsetWidth + "px";
    b.style.opacity = cur.offsetWidth ? 1 : 0;
    b.style.transform = `translateX(${cur.offsetLeft}px)`;
  }
  const go = (sel, f) => {
    const n = document.querySelector(sel);
    lenis ? lenis.scrollTo(n, { duration: 1.5, onComplete: f }) : (n.scrollIntoView(), f?.());
  };
  links.forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      go(a.hash, () => a.hash !== "#hero" && send(16));
    }),
  );
  /* press for a burst, hold to keep pouring */
  document.querySelectorAll(".burst").forEach((b) => {
    let h = 0;
    const stop = () => {
      clearInterval(h);
      h = 0;
    };
    b.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      b.setPointerCapture(e.pointerId);
      send(24);
      h = setInterval(() => send(8), 160);
    });
    for (const n of ["pointerup", "pointercancel", "lostpointercapture"])
      b.addEventListener(n, stop);
    b.addEventListener("click", (e) => {
      if (calm) go("#jobs");
      else if (!e.detail) send(24);
    });
    b.addEventListener("contextmenu", (e) => e.preventDefault());
  });
  $("again").onclick = () => go("#hero", () => send(30));
  layout();
  document.querySelectorAll("[data-t]").forEach((b) =>
    b.addEventListener("click", () => {
      toyKick = tm + 0.35;
      layout();
      if (!calm) send(8);
    }),
  );
  document.querySelectorAll("[data-f]").forEach(
    (b) =>
      (b.onclick = () => {
        const f = $(b.dataset.f),
          o = f.classList.toggle("open");
        f.firstElementChild.inert = !o;
        b.setAttribute("aria-expanded", o);
        b.lastElementChild.textContent = o ? "Show less" : "Show more";
        if (!o && b.dataset.f === "f1") TOY.fold();
        if (!o && b.dataset.f === "f2" && f.querySelector(".tl[aria-pressed=true]"))
          document.querySelector(".tl").click();
      }),
  );
  $("mail").onclick = async () => {
    const m = $("mailmsg");
    try {
      await navigator.clipboard.writeText("agarwalakshat2710@gmail.com");
      m.textContent = "Copied";
    } catch {
      m.textContent = "Select and copy it";
    }
    setTimeout(() => (m.textContent = "Click to copy"), 1600);
  };
  document.querySelectorAll(".nums dd").forEach((d) => {
    const s = d.textContent;
    d.setAttribute("aria-label", s);
    d.innerHTML = [...s].map((x, i) => `<i aria-hidden="true" style="--i:${i}">${x}</i>`).join("");
  });
  const io = new IntersectionObserver(
    (l) => l.forEach((e) => e.isIntersecting && e.target.classList.add("on")),
    { threshold: 0.6 },
  );
  document.querySelectorAll(".nums").forEach((n) => {
    n.parentElement.classList;
    io.observe(n);
  });
  new ResizeObserver(layout).observe(document.body);
  addEventListener("resize", layout);
  document.fonts?.ready.then(layout);
  if (calm) {
    for (let i = 0; i < 5; i++) open[i] = 1;
    for (let y = 0; y < SL; y += 70) {
      D.length < 800 && spawn(y, false);
    }
    D.forEach((d) => {
      d.g = 1;
    });
  }
  if (!calm) setTimeout(() => scrollY < H * 0.4 && send(12, false, 0, 9), 700);
  $("press").addEventListener("pointerdown", () => {
    $("press").classList.add("pressed");
    nudge();
  });
  requestAnimationFrame(frame);
  /* the cards are painted on the canvas from here on */
  root.classList.add("live");
}
