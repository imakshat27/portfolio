/* pages arrive one at a time. pull the plug and the run waits, plug it in and it carries on */
export function initPlug() {
  const $ = (i) => document.getElementById(i),
    calm = document.documentElement.classList.contains("calm"),
    sheets = [...$("sheets").children],
    all = sheets.length,
    cord = $("cord"),
    wire = cord.querySelector(".wire"),
    plug = cord.querySelector(".plug"),
    card = $("j4"),
    button = $("more4"),
    say = (t) => ($("j4t").textContent = t);
  let n = 0,
    on = true,
    seen = false,
    wait = 0,
    /* how far the plug sits from the wall, and how fast it is moving */
    out = 0,
    v = 0,
    last = 0;

  const fill = () =>
    sheets.forEach((s, i) => {
      s.classList.toggle("got", i < n);
      s.classList.toggle("now", !calm && on && i === n);
    });
  const hang = () => {
    const x = 424 - out * 92,
      y = 62 + out * 34;
    plug.setAttribute("transform", `translate(${x} ${y}) rotate(${out * 24})`);
    const a = (out * 24 * Math.PI) / 180,
      ex = x - 44 * Math.cos(a),
      ey = y - 44 * Math.sin(a);
    wire.setAttribute(
      "d",
      `M34 -2C34 ${70 + out * 40} 120 ${112 + out * 10} 210 ${84 + out * 34}S${ex - 60} ${ey - out * 26} ${ex} ${ey}`,
    );
  };
  const flip = () => {
    on = !on;
    button.textContent = on ? "Pull the plug" : "Plug it back in";
    if (calm) {
      out = on ? 0 : 1;
      n = on ? all : 23;
      hang();
    }
    if (on) say(`Carrying on from page ${calm ? 23 : Math.max(1, n)}.`);
    else {
      /* pulled between two runs, so start the next one first */
      if (n >= all) n = 0;
      say(n ? `Stopped at page ${n}. Nothing lost.` : "Stopped before the first page.");
    }
    wait = 0;
    fill();
  };
  button.onclick = cord.onclick = flip;

  if (calm) {
    n = all;
    say(`All ${all} done, none missed.`);
    fill();
    hang();
    return;
  }
  fill();
  hang();
  const frame = (t) => {
    if (!seen) return;
    requestAnimationFrame(frame);
    const dt = Math.min(0.04, (t - last) / 1000);
    last = t;
    if (!card.classList.contains("on")) return;
    v += ((on ? 0 : 1) - out) * 190 * dt - v * 15 * dt;
    out += v * dt;
    hang();
    if (!on) return;
    wait += dt;
    if (n < all && wait > 0.2) {
      wait = 0;
      n++;
      fill();
      if (n === all) say(`All ${all} done, none missed.`);
    } else if (n === all && wait > 4) {
      wait = 0;
      n = 0;
      fill();
      say("Working through the pile.");
    }
  };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !seen) {
      seen = true;
      last = performance.now();
      requestAnimationFrame(frame);
    } else seen = e.isIntersecting;
  }).observe($("j4s"));
}
