{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // theme
  const root = document.documentElement;
  const C = {};
  const readColors = () => {
    const cs = getComputedStyle(root);
    C.gear = cs.getPropertyValue("--gear").trim();
    C.text = cs.getPropertyValue("--text").trim();
  };
  const setTheme = (dark) => {
    if (dark) root.dataset.theme = "dark";
    else delete root.dataset.theme;
    const btn = $("mode");
    btn.setAttribute("aria-pressed", dark);
    btn.querySelector("span").textContent = dark ? "light" : "dark";
    try {
      if (dark) localStorage.setItem("theme", "dark");
      else localStorage.removeItem("theme");
    } catch (e) {}
    readColors();
  };
  setTheme(root.dataset.theme === "dark");
  $("mode").addEventListener("click", () => setTheme(root.dataset.theme !== "dark"));

  const card = ([h, p, s, k], ph) =>
    `<div class="card"${k ? ` data-k="${k}"` : ""}>${ph ? '<div class="ph m">photo</div>' : ""}<div class="b"><h3>${h}</h3><p>${p}</p><div class="spec m">${s.map((x) => `<span>${x}</span>`).join("")}</div></div></div>`;
  $("pg").innerHTML = projects
    .map(
      ({ title: h, desc: p, tags: t, type: k }, i) =>
        `<li data-k="${k}"><button data-i="${i}" aria-current="${i === 0}"><i>${String(i + 1).padStart(2, "0")}</i>${h}</button></li>`,
    )
    .join("");
  const KN = { hardware: "Hardware", software: "Software", ai: "AI / ML" };
  let cur = -1;
  (() => {
    let d = "";
    const n = 12;
    for (let q = 0; q < n * 4; q++) {
      const th = (q / (n * 4)) * Math.PI * 2,
        r = [46, 46, 38, 38][q % 4];
      d += (q ? "L" : "M") + (Math.cos(th) * r).toFixed(2) + " " + (Math.sin(th) * r).toFixed(2);
    }
    $("pdg").setAttribute(
      "d",
      d +
        "Z M 10 0 A 10 10 0 1 0 -10 0 A 10 10 0 1 0 10 0 M 26 0 A 26 26 0 1 0 -26 0 A 26 26 0 1 0 26 0",
    );
  })();
  $("pdtot").textContent = String(projects.length).padStart(2, "0");
  function pick(i) {
    if (i === cur) return;
    cur = i;
    const { title: h, desc: p, tags: t, type: k } = projects[i],
      vis = [...$("pg").querySelectorAll("li:not(.hid) button")],
      n = String(
        Math.max(
          0,
          vis.findIndex((b) => +b.dataset.i === i),
        ) + 1,
      ).padStart(2, "0"),
      d = $("pd");
    $("pdn").textContent = n;
    $("pdc").textContent = n;
    $("pdk").textContent = KN[k];
    $("pdp").textContent = p;
    $("pds").innerHTML = t.map((x) => `<span>${x}</span>`).join("");
    const T = $("pdt");
    T.textContent = h;
    T.dataset.t = h;
    T.classList.remove("burst");
    void T.offsetWidth;
    T.classList.add("burst");
    d.classList.remove("sw");
    void d.offsetWidth;
    d.classList.add("sw");
    $("pg")
      .querySelectorAll("button")
      .forEach((b) => b.setAttribute("aria-current", +b.dataset.i === i));
  }
  $("pg").addEventListener("mouseover", (e) => {
    const b = e.target.closest("button");
    if (b) pick(+b.dataset.i);
  });
  $("pg").addEventListener("focusin", (e) => {
    const b = e.target.closest("button");
    if (b) pick(+b.dataset.i);
  });
  $("pg").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    pick(+b.dataset.i);
    if (innerWidth < 860) $("pd").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("pg").addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const vis = [...$("pg").querySelectorAll("li:not(.hid) button")],
      at = vis.findIndex((b) => +b.dataset.i === cur),
      nx = vis[Math.max(0, Math.min(vis.length - 1, at + (e.key === "ArrowDown" ? 1 : -1)))];
    nx && nx.focus();
  });
  pick(0);
  $("rg").innerHTML = research
    .map(
      (r, i) =>
        `<li><div class="n">${String(i + 1).padStart(2, "0")}</div><div><h3>${r.title}</h3><div class="o">${r.where}</div><p>${r.desc}</p></div><div class="t">${r.tags.join("<br>")}</div></li>`,
    )
    .join("");
  $("xg").innerHTML = experience
    .map(
      (job) =>
        `<div class="row"><div class="d m">${job.dates}</div><div><h3>${job.org} <span>· ${job.role}</span></h3><p>${job.desc}</p></div></div>`,
    )
    .join("");
  $("flt").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const f = b.dataset.f;
    $("flt")
      .querySelectorAll("button")
      .forEach((x) => x.setAttribute("aria-pressed", x === b));
    $("pg")
      .querySelectorAll("li")
      .forEach((cd) => cd.classList.toggle("hid", f !== "all" && cd.dataset.k !== f));
    const vb = [...$("pg").querySelectorAll("li:not(.hid) button")];
    vb.forEach((b, q) => (b.querySelector("i").textContent = String(q + 1).padStart(2, "0")));
    $("pdtot").textContent = String(vb.length).padStart(2, "0");
    cur = -1;
    vb[0] && pick(+vb[0].dataset.i);
  });

  // pages
  const V = ["home", "projects", "research", "experience", "resume", "contact"];
  function route() {
    let h = location.hash.slice(1);
    if (!V.includes(h)) h = "home";
    if (h !== "home" && window.__m) {
      menu(false);
      Z = 0;
    }
    V.forEach((v) => $("v-" + v).classList.toggle("on", v === h));
    document.body.classList.toggle("home-on", h === "home");
    document
      .querySelectorAll("#nav a")
      .forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + h));
    scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  route();

  // copy email
  const copy = (lbl, txt) => {
    const done = () => {
      const o = lbl.textContent;
      lbl.textContent = txt;
      setTimeout(() => (lbl.textContent = o), 1600);
    };
    try {
      navigator.clipboard.writeText("vebhav.vnt@gmail.com").then(done, () => {
        lbl.textContent = "select it above";
      });
    } catch (e) {
      lbl.textContent = "select it above";
    }
  };
  $("cp").addEventListener("click", () => copy($("cpl"), "copied"));
  $("cp2").addEventListener("click", () => copy($("cpl2"), "copied ✓"));

  // scroll ruler
  const rf = $("rf"),
    lg = $("lg");
  let spin = 0;
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    rf.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  (function rot() {
    spin += still ? 0 : 0.6;
    lg.style.transform = `rotate(${spin + scrollY * 0.4}deg)`;
    requestAnimationFrame(rot);
  })();

  // typed roles
  const W = ["CTO", "Builder", "Eagle Scout", "Engineer"];
  let w = 0,
    i = 0,
    del = false;
  const t = $("t");
  function type() {
    if (still) {
      t.textContent = t.dataset.t = W[0];
      return;
    }
    const s = W[w];
    if (!del) {
      t.textContent = t.dataset.t = s.slice(0, ++i);
      if (i === s.length) {
        del = true;
        return setTimeout(type, 1500);
      }
      setTimeout(type, 90 + Math.random() * 60);
    } else {
      t.textContent = t.dataset.t = s.slice(0, --i);
      if (!i) {
        del = false;
        w = (w + 1) % W.length;
        t.classList.remove("burst");
        void t.offsetWidth;
        t.classList.add("burst");
        setTimeout(() => t.classList.remove("burst"), 800);
        return setTimeout(type, 300);
      }
      setTimeout(type, 45);
    }
  }
  type();

  // hero gears
  const c = $("g"),
    x = c.getContext("2d");
  let Wd = 0,
    Ht = 0,
    a = 0,
    mx = 0.5,
    my = 0.5;
  const sz = () => {
    const r = c.getBoundingClientRect(),
      d = Math.min(devicePixelRatio || 1, 2);
    Wd = r.width;
    Ht = r.height;
    c.width = Wd * d;
    c.height = Ht * d;
    x.setTransform(d, 0, 0, d, 0, 0);
  };
  const gro = new ResizeObserver(sz);
  gro.observe(c);
  c.parentElement.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width;
    my = (e.clientY - r.top) / r.height;
  });
  function gear(cx, cy, r, n, rot, col, w) {
    const ri = r * 0.86;
    x.beginPath();
    for (let k = 0; k < n * 4; k++) {
      const q = rot + (k * Math.PI) / (n * 2),
        rr = k % 4 < 2 ? r : ri;
      x.lineTo(cx + Math.cos(q) * rr, cy + Math.sin(q) * rr);
    }
    x.closePath();
    x.strokeStyle = col;
    x.lineWidth = w;
    x.stroke();
    x.beginPath();
    x.arc(cx, cy, r * 0.22, 0, 7);
    x.stroke();
    for (let k = 0; k < 5; k++) {
      const q = rot + (k * Math.PI * 2) / 5;
      x.beginPath();
      x.moveTo(cx + Math.cos(q) * r * 0.22, cy + Math.sin(q) * r * 0.22);
      x.lineTo(cx + Math.cos(q) * r * 0.7, cy + Math.sin(q) * r * 0.7);
      x.stroke();
    }
    x.beginPath();
    x.arc(cx, cy, r * 0.7, 0, 7);
    x.stroke();
  }
  const ph = (th, n) => {
    const P1 = Math.PI / 20,
      P2 = (2 * Math.PI) / n;
    return th + Math.PI - P2 * (0.75 - th / P1);
  };
  const SEC = [
    ["Projects", "#projects"],
    ["Research", "#research"],
    ["Experience", "#experience"],
    ["Resume", "#resume"],
    ["Contact", "#contact"],
  ];
  let Z = 0,
    zt = 0,
    hov = -1,
    hv = [0, 0, 0, 0, 0],
    spd = 1,
    G0 = { ox: 0, oy: 0, r: 0 };
  window.__m = 1;
  function secAt(px, py) {
    const dx = px - G0.ox,
      dy = py - G0.oy,
      d = Math.hypot(dx, dy);
    if (d < G0.r * 0.22 || d > G0.r * 0.72) return -1;
    let q = Math.atan2(dy, dx) - a;
    q = ((q % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    return Math.floor(q / ((Math.PI * 2) / 5));
  }
  c.parentElement.addEventListener("pointermove", (e) => {
    if (e.target.closest("a")) return;
    const r = c.getBoundingClientRect();
    hov = secAt(e.clientX - r.left, e.clientY - r.top);
    c.parentElement.style.cursor = hov >= 0 ? "pointer" : "";
  });
  c.parentElement.addEventListener("pointerleave", () => {
    hov = -1;
  });
  c.parentElement.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const r = c.getBoundingClientRect(),
      k = secAt(e.clientX - r.left, e.clientY - r.top);
    if (k < 0) {
      if (zt) menu(false);
      return;
    }
    const m = a + ((k + 0.5) * Math.PI * 2) / 5,
      rr = G0.r * 0.47;
    go(SEC[k][1], r.left + G0.ox + Math.cos(m) * rr, r.top + G0.oy + Math.sin(m) * rr);
  });
  function sector(cx, cy, R0, R1, a0, a1) {
    x.beginPath();
    x.arc(cx, cy, R1, a0, a1);
    x.arc(cx, cy, R0, a1, a0, true);
    x.closePath();
  }
  function menu(on) {
    zt = on ? 1 : 0;
    document.body.classList.toggle("menu", on);
    if (on) scrollTo({ top: 0, behavior: "smooth" });
  }
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && zt) menu(false);
  });
  function draw() {
    Z += (zt - Z) * (still ? 1 : 0.09);
    spd += ((hov >= 0 ? 0 : 1) - spd) * 0.08;
    a += still ? 0 : 0.004 * spd;
    if (Wd) {
      x.clearRect(0, 0, Wd, Ht);
      const s0 = Math.min(Wd, Ht) / 700,
        e = Z * Z * (3 - 2 * Z),
        hx = Wd * (Wd > 820 ? 0.72 : 0.62) + (mx - 0.5) * 18,
        hy = Ht * 0.5 + (my - 0.5) * 18;
      const ox = hx + (Wd / 2 - hx) * e,
        oy = hy + (Ht / 2 - 18 - hy) * e,
        r1 = 190 * s0 + (Math.min(Wd, Ht) * 0.42 - 190 * s0) * e,
        s = r1 / 190,
        r2 = (r1 * 24) / 40,
        r3 = (r1 * 16) / 40;
      G0 = { ox, oy, r: r1 };
      const g2x = ox + (r1 + r2) * 0.93 * Math.cos(-0.5),
        g2y = oy + (r1 + r2) * 0.93 * Math.sin(-0.5);
      const g3x = ox + (r1 + r3) * 0.93 * Math.cos(2.2),
        g3y = oy + (r1 + r3) * 0.93 * Math.sin(2.2);
      x.setLineDash([]);
      gear(ox, oy, r1, 40, a, `rgba(${C.gear},.6)`, 1.4);
      const st = (Math.PI * 2) / 5;
      SEC.forEach(([lab], k) => {
        hv[k] += ((k === hov ? 1 : 0) - hv[k]) * 0.15;
        const h = hv[k],
          m = a + (k + 0.5) * st,
          off = h * r1 * 0.09,
          cxk = ox + Math.cos(m) * off,
          cyk = oy + Math.sin(m) * off,
          sc = 1 + h * 0.14;
        x.save();
        x.translate(cxk, cyk);
        x.scale(sc, sc);
        sector(0, 0, r1 * 0.24, r1 * 0.68, a + k * st + 0.035, a + (k + 1) * st - 0.035);
        x.fillStyle = `rgba(${C.gear},${0.04 + h * 0.16})`;
        x.fill();
        x.strokeStyle = `rgba(${C.gear},${0.25 + h * 0.55})`;
        x.lineWidth = 1.2 + h;
        x.stroke();
        const lx = Math.cos(m) * r1 * 0.46,
          ly = Math.sin(m) * r1 * 0.46;
        x.fillStyle = `rgba(${C.text},${0.7 + h * 0.3})`;
        x.font = `${Math.max(12, (14 + h * 3) * s * 1.1)}px "DotGothic16"`;
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.fillText(lab, lx, ly);
        x.restore();
      });
      x.textBaseline = "alphabetic";
      x.globalAlpha = 1 - e;
      gear(g2x, g2y, r2, 24, (-a * 40) / 24 + ph(-0.5, 24), `rgba(${C.gear},.4)`, 1.2);
      gear(g3x, g3y, r3, 16, (-a * 40) / 16 + ph(2.2, 16), `rgba(${C.gear},.4)`, 1.2);
      x.globalAlpha = 1;
      x.fillStyle = `rgba(${C.gear},.75)`;
      x.font = `${Math.max(11, 12 * s)}px "DotGothic16"`;
      x.textAlign = "center";
      x.fillText(hov >= 0 ? "go →" : "pick", ox, oy + 4);
      x.globalAlpha = 1 - e;
      x.setLineDash([6, 6]);
      x.strokeStyle = `rgba(${C.text},.2)`;
      x.lineWidth = 1;
      const dy = oy - r1 - 26 * s;
      x.beginPath();
      x.moveTo(ox - r1 * 1.05, dy);
      x.lineTo(ox - r1 * 0.05, dy);
      x.stroke();
      x.setLineDash([]);
      x.fillStyle = `rgba(${C.text},.45)`;
      x.font = `${Math.max(12, 13 * s)}px "DotGothic16"`;
      x.textAlign = "left";
      x.fillText(`Ø ${(r1 * 2 * 0.26).toFixed(1)} mm`, ox - r1 * 1.05, dy - 8);
      x.globalAlpha = 1;
      if (e > 0.05) {
        x.globalAlpha = e;
        x.fillStyle = `rgba(${C.text},.55)`;
        x.font = '13px "DotGothic16"';
        x.textAlign = "center";
        x.fillText("pick a section  ·  esc or click outside to close", Wd / 2, Ht - 40);
        x.globalAlpha = 1;
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  // page transition
  const ov = document.createElement("div");
  ov.id = "ov";
  ov.innerHTML =
    '<svg viewBox="-12 -12 24 24"><g style="fill:var(--paper);stroke:var(--acc)" stroke-width="2" vector-effect="non-scaling-stroke"><path d="' +
    (() => {
      let d = "";
      const n = 12;
      for (let k = 0; k < n * 4; k++) {
        const q = (k * Math.PI) / (n * 2),
          rr = k % 4 < 2 ? 11 : 9.2;
        d += (k ? "L" : "M") + (Math.cos(q) * rr).toFixed(2) + " " + (Math.sin(q) * rr).toFixed(2);
      }
      return d + "Z";
    })() +
    '" vector-effect="non-scaling-stroke"/><circle r="6.2" fill="none" vector-effect="non-scaling-stroke"/><circle r="2" fill="none" vector-effect="non-scaling-stroke"/></g></svg>';
  document.body.appendChild(ov);
  let busy = false;
  function go(h, cx2, cy2) {
    if (busy) return;
    if (h === location.hash || (h === "#home" && !location.hash)) return;
    if (still) {
      location.hash = h;
      return;
    }
    busy = true;
    const sv2 = ov.firstChild;
    ov.style.left = cx2 + "px";
    ov.style.top = cy2 + "px";
    const big = (Math.hypot(innerWidth, innerHeight) * 2.6) / 22;
    sv2.animate(
      [
        { transform: "translate(-50%,-50%) scale(1) rotate(0deg)" },
        { transform: `translate(-50%,-50%) scale(${big}) rotate(260deg)` },
      ],
      { duration: 650, easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards" },
    );
    ov.classList.add("on");
    setTimeout(() => {
      location.hash = h;
      ov.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 420,
        easing: "ease-out",
        fill: "forwards",
      }).onfinish = () => {
        ov.classList.remove("on");
        ov.getAnimations().forEach((x) => x.cancel());
        sv2.getAnimations().forEach((x) => x.cancel());
        busy = false;
      };
    }, 660);
  }
  document.addEventListener("click", (e) => {
    const am = e.target.closest("a[data-menu]");
    if (am && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      menu(true);
      return;
    }
    const a2 = e.target.closest('a[href^="#"]');
    if (!a2 || busy || e.metaKey || e.ctrlKey) return;
    const h = a2.getAttribute("href");
    if (h === location.hash || (h === "#home" && !location.hash)) return;
    e.preventDefault();
    const src = a2.querySelector(".ng,#lg") || a2,
      r = src.getBoundingClientRect();
    go(h, r.left + r.width / 2, r.top + r.height / 2);
  });

  // building-now cycle
  const cyc = $("cyc"),
    B = ["martial arts assistant", "MediShare", "lupus wearable", "trash catcher"];
  let bi = 0;
  if (!still)
    setInterval(() => {
      cyc.classList.add("out");
      setTimeout(() => {
        bi = (bi + 1) % B.length;
        cyc.textContent = B[bi];
        cyc.classList.remove("out");
      }, 260);
    }, 2800);
}
