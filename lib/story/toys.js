/* small working versions of each project */
export function initToys() {
  const box = document.getElementById("toybox"),
    out = document.getElementById("toysay"),
    link = document.getElementById("toygo"),
    still = matchMedia("(prefers-reduced-motion:reduce)").matches || location.hash === "#still";
  const el = (h, p = box) => {
      const d = document.createElement("div");
      d.innerHTML = h.trim();
      const n = d.firstElementChild;
      p.append(n);
      return n;
    },
    tell = (s) => {
      if (out.textContent !== s) out.textContent = s;
    };
  const many = (n, a, b = a + "s") => `${n} ${n === 1 ? a : b}`,
    NS = "http://www.w3.org/2000/svg",
    svg = (t, a, p, s) => {
      const n = document.createElementNS(NS, t);
      for (const k in a) n.setAttribute(k, a[k]);
      if (s != null) n.textContent = s;
      p.append(n);
      return n;
    };
  const key = (n, f) => {
    n.setAttribute("tabindex", 0);
    n.setAttribute("role", "button");
    n.addEventListener("click", f);
    n.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        f();
      }
    });
  };
  const loop = (f) => {
    let on = true,
      l = performance.now();
    (function t(n) {
      if (!on) return;
      f(Math.min(0.05, (n - l) / 1000));
      l = n;
      requestAnimationFrame(t);
    })(l);
    return () => (on = false);
  };
  const LINKS = {
    drop: ["https://droppp.tech", "Visit Drop"],
    orbit: ["https://orbit.imakshat.com", "Visit Orbit"],
    flick: ["https://flick.aksht.site", "Visit Flick"],
    packet: ["https://github.com/imakshat27/CN-Sim", "See the code"],
    bank: ["https://github.com/imakshat27/bank-statement-rag", "See the code"],
    think: ["https://github.com/imakshat27/notes-app-mern", "See the code"],
    campus: ["https://github.com/imakshat27", "See my GitHub"],
  };

  const T = {
    /* the first visitor waits for the database, everyone after gets the saved copy */
    drop() {
      let has = false,
        v = 0,
        db = 0;
      const P = [
        [15, 56],
        [50, 28],
        [84, 56],
      ];
      el(
        '<svg class="full" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M15 56Q30 28 50 28T84 56" fill="none" stroke="#5d92ab" stroke-width="16" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>',
      );
      const S = ["Visitor", "Saved<br>copy", "Data-<br>base"].map((t, i) =>
          el(`<div class="stop" style="left:${P[i][0]}%;top:${P[i][1]}%">${t}</div>`),
        ),
        r = el(
          '<div class="row"><button class="do">Open the page</button><button class="do alt">Clear the copy</button></div>',
        );
      const [a, b] = r.children;
      a.onclick = () => {
        v++;
        const hit = has;
        if (!hit) db++;
        const im = el('<img class="trip" alt="">');
        im.src = "/projects/drop-hero.webp";
        const go = (hit ? [0, 1, 0] : [0, 1, 2, 1, 0]).map((i) => ({
          left: P[i][0] + "%",
          top: P[i][1] + "%",
        }));
        im.animate(go, { duration: still ? 1 : hit ? 620 : 2300, easing: "ease-in-out" }).onfinish =
          () => {
            im.remove();
            if (!hit) {
              has = true;
              S[1].classList.add("has");
            }
          };
        tell(
          hit
            ? `${many(v, "visit")}, only ${many(db, "trip")} to the database.`
            : "No copy saved yet, so this one goes to the database.",
        );
      };
      b.onclick = () => {
        has = false;
        S[1].classList.remove("has");
        tell("Copy cleared. The next visit takes the long way.");
      };
      tell("Open the page twice and see which is quicker.");
    },
    /* everything circles one place, pick what you need */
    orbit() {
      const I = [
        ["File", "resume.pdf", "Opened from storage"],
        ["Note", "Buy a longer cable", "Written at 1 am"],
        ["Event", "Review at 4 pm", "On the calendar"],
        [
          "Stats",
          "Site visits",
          '<svg viewBox="0 0 90 34" width="90"><g fill="#5d92ab"><rect y="18" width="12" height="16" rx="6"/><rect x="19" y="9" width="12" height="25" rx="6"/><rect x="38" y="14" width="12" height="20" rx="6"/><rect x="57" y="3" width="12" height="31" rx="6"/><rect x="76" y="10" width="12" height="24" rx="6"/></g></svg>',
        ],
      ];
      const hub = el('<div class="hub"><div><b>Orbit</b>Pick something</div></div>'),
        bs = I.map(([n, a, b], i) => {
          const q = el(`<button class="sat" aria-pressed="false">${n}</button>`);
          q.onclick = () => {
            bs.forEach((x) => x.setAttribute("aria-pressed", x === q));
            hub.innerHTML = `<div><b>${a}</b>${b}</div>`;
            hub.animate([{ scale: 0.86 }, { scale: 1.05 }, { scale: 1 }], { duration: 380 });
            tell(`${n} opened without leaving the page.`);
          };
          return q;
        });
      let t = 0,
        h = false;
      box.onpointerenter = () => (h = true);
      box.onpointerleave = () => (h = false);
      const stop = loop((d) => {
        if (!still) t += d * (h ? 0.06 : 0.35);
        const R = Math.min(box.clientWidth * 0.41, box.clientHeight * 0.4);
        const X = Math.min(R * 1.03, (box.clientWidth - bs[0].offsetWidth) / 2);
        bs.forEach((b, i) => {
          const a = t + (i * Math.PI) / 2 + 0.5;
          b.style.transform = `translate(${Math.cos(a) * X}px,${Math.sin(a) * R * 0.95}px)`;
        });
      });
      tell("These are samples. The live site holds my own stuff.");
      return () => {
        stop();
        box.onpointerenter = box.onpointerleave = null;
      };
    },
    /* press the shutter, photos land in the shared pile */
    flick() {
      const f = el('<div class="flash"></div>'),
        r = el('<div class="row"><button class="do">Take a photo</button></div>');
      let n = 0,
        z = 1;
      const face = (x, y, c, s = 1) =>
        `<circle cx="${x}" cy="${y}" r="${17 * s}" fill="${c}"/><circle cx="${x - 6 * s}" cy="${y - 2}" r="2.2" fill="#edf5f8"/><circle cx="${x + 6 * s}" cy="${y - 2}" r="2.200" fill="#edf5f8"/><path d="M${x - 7 * s} ${y + 5}q${7 * s} ${8 * s} ${14 * s} 0" fill="none" stroke="#edf5f8" stroke-width="2.600" stroke-linecap="round"/><path d="M${x - 26 * s} 120q0-${46 * s} ${26 * s}-${46 * s}t${26 * s} ${46 * s}" fill="${c}"/>`;
      const S = [
        () => ["#8cc0d8", face(36, 56, "#b8432f") + face(82, 50, "#17384a", 1.1)],
        () => [
          "#5d92ab",
          '<path d="M22 92V66q0-10 10-10h56q10 0 10 10v26Z" fill="#fff"/><path d="M22 70q10 12 19 0t19 0 19 0 19 0V62q0-6-8-6H30q-8 0-8 6Z" fill="#b8432f"/><path d="M46 56V38M60 56V34M74 56V38" stroke="#8cc0d8" stroke-width="5" stroke-linecap="round"/><circle cx="46" cy="31" r="4" fill="#b8432f"/><circle cx="60" cy="27" r="4" fill="#b8432f"/><circle cx="74" cy="31" r="4" fill="#b8432f"/>',
        ],
        () => [
          "#edf5f8",
          face(60, 58, "#5d92ab", 1.25) +
            '<path d="M42 36 60 6l18 30Z" fill="#b8432f" stroke="#b8432f" stroke-width="4" stroke-linejoin="round"/>',
        ],
        () => [
          "#b8432f",
          face(28, 60, "#17384a", 0.85) + face(62, 48, "#8cc0d8") + face(96, 60, "#5d92ab", 0.85),
        ],
        () => [
          "#edf5f8",
          '<path d="M60 0v26" stroke="#5d92ab" stroke-width="3"/><circle cx="60" cy="52" r="28" fill="#5d92ab"/><path d="M33 44h54M33 60h54M48 27q-9 25 0 50M72 27q9 25 0 50" stroke="#8cc0d8" stroke-width="3.500" fill="none"/><circle cx="18" cy="88" r="6" fill="#b8432f"/><circle cx="102" cy="92" r="8" fill="#b8432f"/><circle cx="98" cy="20" r="4" fill="#fff"/>',
        ],
      ];
      const snap = (quick) => {
        const [bg, x] = S[n % 5]();
        n++;
        const w = box.clientWidth,
          s = el(
            `<div class="shot"><svg viewBox="0 0 120 112"><rect width="120" height="112" fill="${bg}"/>${x}</svg></div>`,
          ),
          rot = ((n * 47) % 27) - 13,
          L = 8 + (((n * 37) % 62) * (w - 150)) / w,
          Tt = 4 + ((n * 23) % 42);
        s.style.left = L + "%";
        s.style.top = Tt + "%";
        s.style.rotate = rot + "deg";
        s.style.zIndex = 1;
        if (!quick && !still) {
          f.animate([{ opacity: 0.95 }, { opacity: 0 }], { duration: 260 });
          s.animate(
            [
              { translate: "0 120%", scale: 0.5, rotate: "0deg" },
              { translate: "0 0", scale: 1, rotate: rot + "deg" },
            ],
            { duration: 620, easing: "cubic-bezier(.2,1.2,.3,1)" },
          );
        }
        let ox,
          oy,
          x0 = 0,
          y0 = 0;
        s.onpointerdown = (e) => {
          s.setPointerCapture(e.pointerId);
          ox = e.clientX - x0;
          oy = e.clientY - y0;
          s.style.zIndex = Math.min(4, 1);
          s.parentNode.insertBefore(s, f);
        };
        s.onpointermove = (e) => {
          if (!s.hasPointerCapture(e.pointerId)) return;
          x0 = e.clientX - ox;
          y0 = e.clientY - oy;
          s.style.transform = `translate(${x0}px,${y0}px)`;
        };
        box.insertBefore(s, f);
        const all = box.querySelectorAll(".shot");
        if (all.length > 16) all[0].remove();
        tell(`${many(n, "photo")} in the shared roll. Drag them about.`);
      };
      snap(1);
      snap(1);
      r.firstChild.onclick = () => snap();
    },
    /* routers pick a path, cut a cable and they pick again */
    packet() {
      const s = svg("svg", { class: "full", viewBox: "0 0 560 440" }, box),
        N = [
          [62, 220, "You"],
          [200, 90, "A"],
          [205, 340, "B"],
          [370, 80, "C"],
          [365, 350, "D"],
          [498, 220, "Server"],
        ],
        C = [
          [0, 1, 95, 110],
          [0, 2, 95, 330],
          [1, 3, 285, 50],
          [2, 4, 285, 385],
          [1, 4, 300, 190],
          [2, 3, 270, 240],
          [3, 5, 470, 100],
          [4, 5, 470, 335],
        ].map(([a, b, x, y]) => {
          const g = svg(
              "g",
              { class: "k", "aria-label": `Cable from ${N[a][2]} to ${N[b][2]}` },
              s,
            ),
            d = `M${N[a][0]} ${N[a][1]}Q${x} ${y} ${N[b][0]} ${N[b][1]}`,
            p = svg("path", { d, class: "cable" }, g);
          svg("path", { d, class: "hitb" }, g);
          const c = { a, b, p, l: p.getTotalLength(), cut: false };
          key(g, () => {
            c.cut = !c.cut;
            p.classList.toggle("cut", c.cut);
            const r = way(0);
            tell(
              r == null
                ? "No way through. Pick a cut cable to mend it."
                : c.cut
                  ? "Cable cut. The packets went another way."
                  : "Mended. Back to the shortest way.",
            );
          });
          return c;
        });
      const K = svg("g", {}, s);
      N.forEach(([x, y, t], i) => {
        const e = i === 0 || i === 5;
        svg("circle", { cx: x, cy: y, r: e ? 46 : 32, fill: e ? "#8cc0d8" : "#24506a" }, s);
        const q = svg("text", { x, y: y + 6 }, s, t);
        if (e) q.style.fill = "#fff";
      });
      const way = (from) => {
        const D = N.map(() => 1e9),
          F = N.map(() => null),
          U = new Set(N.keys());
        D[from] = 0;
        while (U.size) {
          let u = [...U].sort((a, b) => D[a] - D[b])[0];
          U.delete(u);
          if (D[u] >= 1e9) break;
          for (const c of C) {
            if (c.cut) continue;
            const v = c.a === u ? c.b : c.b === u ? c.a : -1;
            if (v >= 0 && D[u] + c.l < D[v]) {
              D[v] = D[u] + c.l;
              F[v] = [u, c];
            }
          }
        }
        if (D[5] >= 1e9) return null;
        let v = 5,
          c = null;
        while (v !== from) {
          c = F[v][1];
          v = F[v][0];
        }
        return c;
      };
      let P = [],
        t = 1;
      const add = () => {
        const c = way(0);
        if (!c) return;
        const g = svg("g", {}, K);
        svg("rect", { x: -15, y: -10, width: 30, height: 20, rx: 7, fill: "#b8432f" }, g);
        svg(
          "path",
          {
            d: "M-9 -4 0 3 9 -4",
            fill: "none",
            stroke: "#edf5f8",
            "stroke-width": 2.6,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
          },
          g,
        );
        P.push({ g, c, at: 0, s: 0 });
      };
      tell("Pick any cable to cut it.");
      const stop = loop((d) => {
        t += d;
        if (t > 0.5 && (!still || P.length < 1)) {
          t = 0;
          add();
        }
        P = P.filter((p) => {
          if (p.c.cut) {
            p.g.animate([{ opacity: 1 }, { opacity: 0 }], 250).onfinish = () => p.g.remove();
            return false;
          }
          p.s += still ? 0 : d * 170;
          if (p.s >= p.c.l) {
            p.at = p.c.a === p.at ? p.c.b : p.c.a;
            p.s = 0;
            if (p.at === 5) {
              p.g.remove();
              return false;
            }
            p.c = way(p.at);
            if (!p.c) {
              p.g.remove();
              return false;
            }
          }
          const q = p.c.p.getPointAtLength(p.at === p.c.a ? p.s : p.c.l - p.s);
          p.g.setAttribute("transform", `translate(${q.x} ${q.y})`);
          return true;
        });
      });
      return stop;
    },
    /* pick a question, matching lines light up and get added */
    bank() {
      const R = [
          ["2 Mar", "Canteen lunch", 140, "food"],
          ["5 Mar", "Hostel rent", 6500, "rent"],
          ["9 Mar", "Pizza with friends", 620, "food"],
          ["14 Mar", "Train to Chennai", 310, "travel"],
          ["21 Mar", "Canteen dinner", 180, "food"],
          ["3 Apr", "Auto to station", 150, "travel"],
          ["5 Apr", "Hostel rent", 6500, "rent"],
          ["11 Apr", "Bus to Bengaluru", 540, "travel"],
        ],
        rs = (n) => "₹" + n.toLocaleString("en-IN"),
        s = el('<div class="stmt"></div>'),
        L = R.map(([d, t, a]) =>
          el(`<p><span>${d}</span><span>${t}</span><span>${rs(a)}</span></p>`, s),
        ),
        r = el('<div class="row"></div>');
      [
        ["Food in March?", "food", "Mar"],
        ["Travel in April?", "travel", "Apr"],
        ["How much on rent?", "rent", ""],
      ].forEach(([q, k, m]) => {
        const b = el(`<button class="do">${q}</button>`, r);
        b.onclick = () => {
          let sum = 0,
            n = 0;
          R.forEach((x, i) => {
            const y = x[3] === k && x[0].includes(m);
            if (y) {
              sum += x[2];
              n++;
            }
            L[i].className = y ? "yes" : "dim";
          });
          tell(`${rs(sum)}, from ${many(n, "line")} that matched.`);
        };
      });
      tell("A made-up statement. Ask it something.");
    },
    /* twenty a minute, then it says no */
    think() {
      const W = [
          "Milk",
          "Call home",
          "Fix login",
          "Gym",
          "Read",
          "Lab file",
          "Dishes",
          "Ship it",
          "Sleep",
          "Tea",
        ],
        r = el('<div class="row"><button class="do">Add a note</button></div>'),
        b = r.firstChild;
      let H = [],
        n = 0,
        said = 0;
      const left = () => {
          const t = performance.now();
          H = H.filter((x) => t - x < 60000);
          return 20 - H.length;
        },
        wait = () => Math.max(1, Math.ceil((60000 - (performance.now() - H[0])) / 1000));
      const add = () => {
        const ok = left() > 0,
          cols = Math.max(4, Math.floor(box.clientWidth / 88)),
          i = ok ? n : Math.min(n, 20),
          rows = Math.ceil(20 / cols),
          h = (box.clientHeight - 150) / Math.max(1, rows - 1),
          m = document.createElement("div");
        m.className = "note";
        m.textContent = W[(n + (ok ? 0 : 3)) % 10];
        m.style.left = (i % cols) * (100 / cols) + 1 + "%";
        m.style.top = (((i % 20) / cols) | 0) * Math.min(82, h) + 4 + "px";
        box.insertBefore(m, r);
        if (ok) {
          H.push(performance.now());
          n++;
          if (!still)
            m.animate(
              [
                { translate: "0 200px", scale: 0.6 },
                { translate: "0 0", scale: 1 },
              ],
              { duration: 420, easing: "cubic-bezier(.2,1.2,.3,1)" },
            );
          const all = box.querySelectorAll(".note");
          if (all.length > 20) all[0].remove();
          said = 0;
          tell(
            left()
              ? `${H.length} of 20 this minute. Hold to go faster.`
              : "That was number 20. Try one more.",
          );
        } else {
          m.style.left = "42%";
          m.style.top = "46%";
          m.style.background = "var(--h-ff6a45)";
          m.style.color = "var(--h-141a45)";
          m.animate(
            [
              { translate: "0 160px" },
              { translate: "0 0", offset: 0.4 },
              { translate: "0 400px", rotate: "50deg" },
            ],
            { duration: still ? 1 : 800, easing: "ease-in-out" },
          ).onfinish = () => m.remove();
          said = 1;
          tell(`Too many. Try again in ${wait()} seconds.`);
        }
      };
      let h;
      const off = () => clearInterval(h);
      b.onpointerdown = (e) => {
        if (e.button) return;
        b.setPointerCapture(e.pointerId);
        add();
        off();
        h = setInterval(add, 170);
      };
      b.onpointerup = b.onpointercancel = b.onlostpointercapture = off;
      b.onclick = (e) => {
        if (!e.detail) add();
      };
      b.oncontextmenu = (e) => e.preventDefault();
      b.style.touchAction = "none";
      const k = setInterval(() => {
        if (said)
          tell(left() > 0 ? "There’s room again." : `Too many. Try again in ${wait()} seconds.`);
      }, 500);
      tell("It takes 20 notes a minute. Try to beat it.");
      return () => {
        off();
        clearInterval(k);
      };
    },
    /* tap a building, the parcel takes the shortest path */
    campus() {
      const s = svg("svg", { class: "full", viewBox: "0 0 560 440" }, box),
        N = [
          [80, 80, "Gate"],
          [235, 120, "Labs"],
          [430, 75, "Library"],
          [90, 250, "Hostel"],
          [290, 255, "Canteen"],
          [485, 235, "Hall"],
          [175, 375, "Court"],
          [395, 375, "Shop"],
        ],
        X = [
          [0, 1],
          [1, 2],
          [0, 3],
          [1, 4],
          [3, 4],
          [4, 5],
          [2, 5],
          [3, 6],
          [6, 4],
          [6, 7],
          [4, 7],
          [7, 5],
          [1, 3],
        ].map(([a, b], i) => {
          const mx = (N[a][0] + N[b][0]) / 2,
            my = (N[a][1] + N[b][1]) / 2,
            k = i % 2 ? 22 : -22,
            d = `M${N[a][0]} ${N[a][1]}Q${mx + k} ${my + k} ${N[b][0]} ${N[b][1]}`,
            p = svg(
              "path",
              { d, fill: "none", stroke: "#5d92ab", "stroke-width": 12, "stroke-linecap": "round" },
              s,
            );
          return { a, b, p, l: p.getTotalLength() };
        });
      const top = svg("g", {}, s);
      let at = 4,
        Q = [],
        cur = null,
        pos = 0;
      const G = N.map(([x, y, t], i) => {
          const g = svg("g", { class: "place", "aria-label": "Deliver to " + t }, top);
          svg("circle", { cx: x, cy: y, r: 42 }, g);
          svg("text", { x, y: y + 6 }, g, t);
          key(g, () => go(i));
          return g;
        }),
        c = svg("g", {}, s);
      svg(
        "rect",
        {
          x: -15,
          y: -15,
          width: 30,
          height: 30,
          rx: 9,
          fill: "#b8432f",
          stroke: "#edf5f8",
          "stroke-width": 2.6,
        },
        c,
      );
      svg("path", { d: "M-15 -4H15M0 -15V-4", stroke: "#edf5f8", "stroke-width": 2.6 }, c);
      const put = (x, y) => c.setAttribute("transform", `translate(${x} ${y - 36})`),
        go = (i) => {
          const from = Q.length ? Q.at(-1).to : cur ? cur.to : at;
          if (i === from) return;
          const D = N.map(() => 1e9),
            F = [],
            U = new Set(N.keys());
          D[from] = 0;
          while (U.size) {
            const u = [...U].sort((a, b) => D[a] - D[b])[0];
            U.delete(u);
            for (const e of X) {
              const v = e.a === u ? e.b : e.b === u ? e.a : -1;
              if (v >= 0 && D[u] + e.l < D[v]) {
                D[v] = D[u] + e.l;
                F[v] = [u, e];
              }
            }
          }
          const r = [];
          let v = i;
          while (v !== from) {
            r.unshift({ e: F[v][1], from: F[v][0], to: v });
            v = F[v][0];
          }
          Q.push(...r);
          X.forEach((e) => e.p.setAttribute("stroke", "#5d92ab"));
          r.forEach((h) => h.e.p.setAttribute("stroke", "#8cc0d8"));
          G.forEach((g, j) => g.classList.toggle("on", j === i));
          const via = r.slice(0, -1).map((h) => N[h.to][2]);
          tell(
            `${N[from][2]} to ${N[i][2]}${via.length ? " by way of " + via.join(" and ") : ", straight there"}.`,
          );
        };
      put(N[4][0], N[4][1]);
      tell("Tap a building to send the parcel there.");
      return loop((d) => {
        if (!cur) {
          cur = Q.shift();
          pos = 0;
          if (!cur) return;
        }
        pos += still ? 1e4 : d * 230;
        const l = cur.e.l,
          q = cur.e.p.getPointAtLength(
            cur.e.a === cur.from ? Math.min(pos, l) : Math.max(0, l - pos),
          );
        put(q.x, q.y);
        if (pos >= l) {
          at = cur.to;
          cur = null;
        }
      });
    },
  };
  let end = null,
    now = "";
  const home = document.querySelector(".play"),
    toy = document.getElementById("toy"),
    btns = [...document.querySelectorAll("[data-t]")];
  const show = (k) => {
    end?.();
    box.innerHTML = "";
    now = k;
    btns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === k));
    {
      const [h, w] = LINKS[k],
        n = h.includes("github.com") ? "github" : "site";
      link.href = h;
      link.setAttribute("aria-label", w);
      link.innerHTML = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg><span aria-hidden="true"><b>${w}</b></span>`;
    }
    document.getElementById("toywhat").textContent = btns.find((b) => b.dataset.t === k).dataset.d;
    place();
    end = T[k]() || null;
  };
  const place = () => {
    const b = btns.find((b) => b.dataset.t === now),
      want = home;
    if (want && toy.parentNode !== want) want.append(toy);
  };
  btns.forEach((b) => (b.onclick = () => show(b.dataset.t)));
  addEventListener("resize", place);
  show("drop");
  return {
    show,
    get now() {
      return now;
    },
    fold() {
      const b = btns.find((b) => b.dataset.t === now);
      if (b.closest(".fold:not(.open)")) show("drop");
    },
  };
}
