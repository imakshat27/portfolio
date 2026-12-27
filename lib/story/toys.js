/* small working versions of each project. each one starts when it first comes into view,
   and rests while it is off screen */
export function initToys() {
  const still = document.documentElement.classList.contains("calm");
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

  const toys = ({ box, out, ctl, loop }) => {
    const el = (h, p = box) => {
        const d = document.createElement("div");
        d.innerHTML = h.trim();
        const n = d.firstElementChild;
        p.append(n);
        return n;
      },
      tell = (s) => {
        if (out.textContent !== s) out.textContent = s;
      },
      btn = (t, f, alt) => {
        const b = el(`<button class="do${alt ? " alt" : ""}">${t}</button>`, ctl);
        b.onclick = f;
        return b;
      };
    return {
      /* fifty official pages. a question pulls out the one that answers it */
      helpdesk() {
        /* these are pages the project searches */
        const Q = [
            ["How does FFCS work?", "Fully Flexible Credit System", 21],
            ["How do freshers get a hostel room?", "Freshers Hostel Admission", 43],
            ["Where is my classroom?", "", -1],
            ["What are the library rules?", "Library policy", 8],
          ],
          ask = el('<p class="ask"></p>'),
          shelf = el('<div class="shelf" aria-hidden="true"></div>'),
          src = el('<p class="src"></p>'),
          P = Array.from({ length: 50 }, () => el("<i></i>", shelf));
        let n = 0,
          h = 0;
        const next = () => {
          const [q, page, at] = Q[n++ % Q.length];
          clearTimeout(h);
          ask.textContent = q;
          src.className = "src";
          P.forEach((p) => (p.className = ""));
          if (!still) {
            ask.animate([{ scale: 0.7 }, { scale: 1.04 }, { scale: 1 }], { duration: 420 });
            P.forEach((p, i) =>
              p.animate(
                [{ translate: "0 0" }, { translate: "0 -7px", offset: 0.4 }, { translate: "0 0" }],
                {
                  duration: 420,
                  delay: 160 + (i % 10) * 45 + ((i / 10) | 0) * 25,
                  easing: "ease-out",
                },
              ),
            );
          }
          tell("Looking through 50 official pages.");
          h = setTimeout(
            () => {
              if (at < 0) {
                src.textContent = "Ask the staff?";
                src.className = "src on ask-staff";
                tell("No page covers it, so it offers a person.");
              } else {
                P[at].className = "hit";
                src.textContent = page;
                src.className = "src on";
                tell("Found it, and here is the page.");
              }
            },
            still ? 0 : 950,
          );
        };
        btn("Ask another", next);
        next();
      },
      /* a price that wanders, orders that ride along with it, and one switch that stops them all */
      klynt() {
        const s = svg("svg", { class: "full", viewBox: "0 0 320 190", "aria-hidden": "true" }, box),
          line = svg(
            "path",
            {
              fill: "none",
              stroke: "#8cc0d8",
              "stroke-width": 9,
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
            },
            s,
          ),
          top = svg("g", {}, s),
          head = svg("circle", { r: 11, fill: "#edf5f8", cx: 294 }, s),
          STEP = 22,
          H = Array.from(
            { length: 17 },
            (_, i) => 95 + Math.sin(i * 0.9) * 26 + Math.sin(i * 2.3) * 12,
          );
        let off = 0,
          k = 17,
          halt = false,
          orders = [],
          placed = 0;
        const at = (x) => {
          /* the line is smooth, so find the height between two points the same way it is drawn */
          const u = Math.max(0, Math.min(15.99, (x + off) / STEP)),
            i = u | 0,
            f = u - i,
            e = f * f * (3 - 2 * f);
          return H[i] + (H[i + 1] - H[i]) * e;
        };
        const draw = () => {
          let d = "";
          for (let x = -8; x <= 294; x += 6) d += `${d ? "L" : "M"}${x} ${at(x).toFixed(1)}`;
          d += `L294 ${at(294).toFixed(1)}`;
          line.setAttribute("d", d);
          head.setAttribute("cy", at(294));
          for (const o of orders) o.g.setAttribute("transform", `translate(${o.x} ${at(o.x)})`);
        };
        const buy = () => {
          const g = svg("g", {}, top),
            c = svg("g", {}, g);
          svg("circle", { r: 15, fill: "#b8432f" }, c);
          svg("text", { y: 6 }, c, "₹");
          if (halt) {
            g.setAttribute("transform", `translate(294 ${at(294)})`);
            c.animate(
              [
                { transform: "translate(0,-80px)" },
                { transform: "translate(0,-26px)", offset: 0.4, easing: "ease-out" },
                { transform: "translate(-44px,-64px)", opacity: 1, offset: 0.7 },
                { transform: "translate(-76px,60px)", opacity: 0 },
              ],
              { duration: still ? 1 : 900, easing: "ease-in" },
            ).onfinish = () => g.remove();
            tell("The stop is on. Order turned away.");
            return;
          }
          placed++;
          orders.push({ g, x: 294 });
          if (!still)
            c.animate(
              [
                { transform: "translate(0,-90px)" },
                { transform: "translate(0,6px)", offset: 0.7 },
                { transform: "translate(0,0)" },
              ],
              { duration: 480, easing: "ease-in" },
            );
          tell(`${many(placed, "order")} checked and placed.`);
          draw();
        };
        btn("Buy one", buy);
        const b = btn(
          "Stop all orders",
          () => {
            halt = !halt;
            b.textContent = halt ? "Allow orders" : "Stop all orders";
            line.setAttribute("stroke", halt ? "#5d92ab" : "#8cc0d8");
            tell(halt ? "Stopped. Try buying one now." : "Orders are allowed again.");
          },
          true,
        );
        tell("Made-up prices. Place an order.");
        draw();
        loop((d) => {
          if (still) return;
          off += d * 20;
          while (off >= STEP) {
            off -= STEP;
            H.shift();
            k++;
            H.push(
              95 + Math.sin(k * 0.9) * 26 + Math.sin(k * 2.3) * 12 + (Math.random() - 0.5) * 34,
            );
          }
          orders = orders.filter((o) => {
            o.x -= d * 20;
            if (o.x > -20) return true;
            o.g.remove();
            return false;
          });
          draw();
        });
      },
      /* routers pick a path, cut a cable and they pick again */
      packet() {
        const s = svg("svg", { class: "full", viewBox: "0 0 340 210" }, box),
          N = [
            [36, 105, "You"],
            [122, 42, "A"],
            [126, 170, "B"],
            [220, 38, "C"],
            [216, 172, "D"],
            [300, 105, "Site"],
          ],
          C = [
            [0, 1, 56, 48],
            [0, 2, 58, 162],
            [1, 3, 172, 18],
            [2, 4, 172, 192],
            [1, 4, 182, 92],
            [2, 3, 164, 118],
            [3, 5, 282, 46],
            [4, 5, 280, 164],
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
                    ? "Cable cut. The packets rerouted."
                    : "Mended. Back to the shortest way.",
              );
            });
            return c;
          });
        const K = svg("g", {}, s);
        N.forEach(([x, y, t], i) => {
          const e = i === 0 || i === 5;
          svg("circle", { cx: x, cy: y, r: e ? 35 : 22, fill: e ? "#8cc0d8" : "#17384a" }, s);
          const q = svg("text", { x, y: y + 6 }, s, t);
          if (e) q.style.fill = "#17384a";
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
          svg("rect", { x: -11, y: -7.5, width: 22, height: 15, rx: 5, fill: "#b8432f" }, g);
          svg(
            "path",
            {
              d: "M-6.500 -3 0 2 6.500 -3",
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
        loop((d) => {
          t += d;
          if (t > 0.62 && (!still || P.length < 1)) {
            t = 0;
            add();
          }
          P = P.filter((p) => {
            if (p.c.cut) {
              p.g.animate([{ opacity: 1 }, { opacity: 0 }], 250).onfinish = () => p.g.remove();
              return false;
            }
            p.s += still ? 0 : d * 105;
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
      },
      /* every vote is a drip. the drops fill up, and a second vote from you rolls off */
      drop() {
        const s = svg("svg", { class: "full", viewBox: "0 0 330 200" }, box),
          SHAPE = "M0 -84C27 -47 46 -28 46 -2a46 46 0 0 1-92 0C-46 -28-27 -47 0-84Z",
          defs = svg("defs", {}, s),
          D = ["App", "Robot", "Game"].map((name, i) => {
            const x = 57 + i * 108,
              y = 140,
              clip = svg("clipPath", { id: "drip" + i }, defs);
            svg("path", { d: SHAPE }, clip);
            const g = svg(
                "g",
                {
                  class: "vote",
                  transform: `translate(${x} ${y})`,
                  "aria-label": `Vote for the ${name.toLowerCase()}`,
                },
                s,
              ),
              body = svg("g", {}, g);
            svg("path", { d: SHAPE, class: "glass" }, body);
            const w = svg("path", { fill: "#8cc0d8", "clip-path": `url(#drip${i})` }, body),
              t = svg("text", { y: 27 }, body, name),
              o = { g, body, w, t, i, x, n: 3 + ((i * 2) % 3), lv: 0, v: 0, slosh: 0, mine: false };
            key(g, () => vote(o, true));
            return o;
          }),
          fall = svg("g", { "pointer-events": "none" }, s);
        let t = 0,
          next = 1.4,
          shut = false;
        const level = (n) => Math.min(0.94, 0.16 + n * 0.07);
        const drip = (o, me, ok) => {
          const p = svg(
            "path",
            {
              d: "M0 -11C4 -4 7 -1 7 4a7 7 0 0 1-14 0C-7 -1-4 -4 0-11Z",
              fill: me ? "#b8432f" : "#8cc0d8",
            },
            fall,
          );
          const side = o.i === 2 ? -1 : 1,
            y = ok ? 128 - o.lv * 100 + 40 : 46;
          p.animate(
            ok
              ? [
                  { transform: `translate(${o.x}px,-14px)` },
                  { transform: `translate(${o.x}px,${y}px)` },
                ]
              : [
                  { transform: `translate(${o.x}px,-14px)`, easing: "ease-in" },
                  { transform: `translate(${o.x}px,${y}px)`, offset: 0.35, easing: "ease-out" },
                  {
                    transform: `translate(${o.x + side * 34}px,${y + 8}px) rotate(${side * 60}deg)`,
                    offset: 0.6,
                    easing: "ease-in",
                  },
                  { transform: `translate(${o.x + side * 56}px,214px) rotate(${side * 10}deg)` },
                ],
            { duration: still ? 1 : ok ? 430 : 1000, easing: "ease-in", fill: "forwards" },
          ).onfinish = () => {
            p.remove();
            if (ok) {
              o.n++;
              o.slosh = 1;
              if (still) paint(0);
            }
          };
        };
        const vote = (o, me) => {
          if (shut) {
            drip(o, me, false);
            tell("The week is closed, so the votes stay as they are.");
            return;
          }
          if (me && o.mine) {
            drip(o, true, false);
            tell("You voted already. It counts once.");
            return;
          }
          if (me) {
            o.mine = true;
            o.g.classList.add("mine");
            tell("Your vote is in. Now try voting again.");
          }
          drip(o, me, true);
        };
        const paint = (d) => {
          for (const o of D) {
            const to = level(o.n);
            if (still) o.lv = to;
            else {
              o.v += ((to - o.lv) * 60 - o.v * 7) * d;
              o.lv += o.v * d;
              o.slosh *= Math.exp(-d * 1.6);
            }
            const y = 44 - o.lv * 118,
              a = still ? 3 : 3 + o.slosh * 7;
            let p = "M-50 50";
            for (let x = -50; x <= 50; x += 5)
              p += `L${x} ${(y + Math.sin(x * 0.075 + t * 3 + o.i * 2) * a).toFixed(1)}`;
            o.w.setAttribute("d", p + "V50Z");
          }
        };
        const b = btn("Close the week", () => {
          if (shut) {
            shut = false;
            D.forEach((o) => {
              o.n = 3 + (o.i % 2);
              o.mine = false;
              o.slosh = 1;
              o.g.classList.remove("mine", "won");
            });
            b.textContent = "Close the week";
            tell("A fresh week. Pick one to vote for it.");
          } else {
            shut = true;
            const w = D.reduce((a, o) => (o.n > a.n ? o : a));
            w.g.classList.add("won");
            w.slosh = 1.6;
            b.textContent = "Start a new week";
            tell(`${w.t.textContent} wins the week, with ${many(w.n, "vote")}.`);
          }
          if (still) paint(0);
        });
        tell("Pick one to vote for it.");
        paint(0.016);
        loop((d) => {
          if (still) return;
          t += d;
          if (!shut && t > next) {
            next = t + 1.5 + Math.random() * 2;
            const o = D[(Math.random() * 3) | 0];
            if (o.n < 10) vote(o, false);
          }
          paint(d);
        });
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
        loop((d) => {
          if (!still) t += d * (h ? 0.06 : 0.35);
          const R = Math.min(box.clientWidth * 0.41, box.clientHeight / 2 - 36);
          const X = Math.min(R * 1.5, (box.clientWidth - bs[0].offsetWidth) / 2);
          bs.forEach((b, i) => {
            const a = t + (i * Math.PI) / 2 + 0.5;
            b.style.transform = `translate(${Math.cos(a) * X}px,${Math.sin(a) * R}px)`;
          });
        });
        tell("Pick one to open it. These are samples.");
      },
      /* press the shutter, photos land in the shared pile */
      flick() {
        const f = el('<div class="flash"></div>');
        let n = 0;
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
            L = 8 + (((n * 37) % 62) * (w - 130)) / w,
            Tt = 4 + ((n * 23) % 34);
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
        btn("Take a photo", () => snap());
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
          );

        [
          ["Food?", "food", ""],
          ["Travel?", "travel", ""],
          ["Rent?", "rent", ""],
        ].forEach(([q, k, m]) => {
          btn(q, () => {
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
          });
        });
        tell("A made-up statement. Ask it something.");
      },
    };
  };

  /* start, rest and wake each panel */
  for (const pj of document.querySelectorAll(".pj")) {
    const ctl = pj.querySelector(".ctl"),
      box = pj.querySelector(".scene"),
      L = [];
    let begun = false,
      on = false,
      last = 0;
    const tick = (n) => {
      if (!on) return;
      const d = Math.min(0.05, Math.max(0, n - last) / 1000);
      last = n;
      for (const f of L) f(d);
      requestAnimationFrame(tick);
    };
    const T = toys({ box, ctl, out: ctl.firstElementChild, loop: (f) => L.push(f) });
    new IntersectionObserver(
      ([e]) => {
        const was = on;
        on = e.isIntersecting && box.clientHeight > 0;
        if (!on || was) return;
        if (!begun) {
          begun = true;
          T[pj.dataset.t]();
        }
        last = performance.now();
        requestAnimationFrame(tick);
      },
      { rootMargin: "200px" },
    ).observe(box);
  }
}
