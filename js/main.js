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
    btn.querySelector("span").textContent = dark ? "Light" : "Dark";
    try {
      if (dark) localStorage.removeItem("theme");
      else localStorage.setItem("theme", "light");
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
  const V = [
    "home",
    "projects",
    "research",
    "experience",
    "resume",
    "contact",
    "nature",
    "bookshelf",
    "logbook",
  ];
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
        lbl.textContent = "Select It Above";
      });
    } catch (e) {
      lbl.textContent = "Select It Above";
    }
  };
  $("cp").addEventListener("click", () => copy($("cpl"), "Copied"));
  $("cp2").addEventListener("click", () => copy($("cpl2"), "Copied ✓"));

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
  function gear(cx, cy, r, n, rot, col, w, spokes = 5) {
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
    for (let k = 0; k < spokes; k++) {
      const q = rot + (k * Math.PI * 2) / spokes;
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
  const wheels = [{ items: SEC, x: 0, y: 0, r: 0, rot: 0, on: true, pop: SEC.map(() => 0) }];
  let Z = 0,
    zt = 0,
    hov = null,
    spd = 1,
    small = { x: 0, y: 0, r: 0, on: false },
    overSmall = false,
    tag = 0;
  const onSmall = (px, py) => small.on && Math.hypot(px - small.x, py - small.y) < small.r;
  window.__m = 1;
  function sectionAt(px, py) {
    for (const [w, g] of wheels.entries()) {
      if (!g.on) continue;
      const dx = px - g.x,
        dy = py - g.y,
        d = Math.hypot(dx, dy);
      if (d < g.r * 0.22 || d > g.r * 0.72) continue;
      const n = g.items.length;
      let q = Math.atan2(dy, dx) - g.rot;
      q = ((q % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      return { w, k: Math.floor(q / ((Math.PI * 2) / n)) };
    }
    return null;
  }
  c.parentElement.addEventListener("pointermove", (e) => {
    if (e.target.closest("a")) return;
    const r = c.getBoundingClientRect();
    hov = sectionAt(e.clientX - r.left, e.clientY - r.top);
    overSmall = !hov && onSmall(e.clientX - r.left, e.clientY - r.top);
    c.parentElement.style.cursor = hov || overSmall ? "pointer" : "";
  });
  c.parentElement.addEventListener("pointerleave", () => {
    hov = null;
    overSmall = false;
  });
  c.parentElement.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const r = c.getBoundingClientRect(),
      hit = sectionAt(e.clientX - r.left, e.clientY - r.top);
    if (!hit && onSmall(e.clientX - r.left, e.clientY - r.top)) {
      openPop(true);
      return;
    }
    if (!hit) {
      if (zt) menu(false);
      openPop(false);
      return;
    }
    const g = wheels[hit.w],
      m = g.rot + ((hit.k + 0.5) * Math.PI * 2) / g.items.length,
      rr = g.r * 0.47;
    go(g.items[hit.k][1], r.left + g.x + Math.cos(m) * rr, r.top + g.y + Math.sin(m) * rr);
  });
  function drawSections(g, w, s) {
    const n = g.items.length,
      st = (Math.PI * 2) / n;
    g.items.forEach(([lab], k) => {
      g.pop[k] += ((hov && hov.w === w && hov.k === k ? 1 : 0) - g.pop[k]) * 0.15;
      const h = g.pop[k],
        m = g.rot + (k + 0.5) * st,
        off = h * g.r * 0.09,
        sc = 1 + h * 0.14;
      x.save();
      x.translate(g.x + Math.cos(m) * off, g.y + Math.sin(m) * off);
      x.scale(sc, sc);
      sector(0, 0, g.r * 0.24, g.r * 0.68, g.rot + k * st + 0.035, g.rot + (k + 1) * st - 0.035);
      x.fillStyle = `rgba(${C.gear},${0.04 + h * 0.16})`;
      x.fill();
      x.strokeStyle = `rgba(${C.gear},${0.25 + h * 0.55})`;
      x.lineWidth = 1.2 + h;
      x.stroke();
      x.fillStyle = `rgba(${C.text},${0.7 + h * 0.3})`;
      x.font = `${Math.max(11, (14 + h * 3) * s * 1.1)}px "DotGothic16"`;
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.fillText(lab, Math.cos(m) * g.r * 0.46, Math.sin(m) * g.r * 0.46);
      x.restore();
    });
    x.textBaseline = "alphabetic";
  }
  const pop = $("pop");
  function openPop(on) {
    if (on) {
      pop.style.left = small.x + "px";
      pop.style.top = small.y + "px";
    }
    pop.hidden = !on;
  }
  addEventListener("hashchange", () => openPop(false));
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
    if (e.key === "Escape") openPop(false);
  });
  function draw() {
    Z += (zt - Z) * (still ? 1 : 0.09);
    spd += ((hov || !pop.hidden ? 0 : overSmall ? 4 : 1) - spd) * 0.08;
    tag += ((overSmall ? 1 : 0) - tag) * 0.12;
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
      const g2x = ox + (r1 + r2) * 0.93 * Math.cos(-0.5),
        g2y = oy + (r1 + r2) * 0.93 * Math.sin(-0.5);
      const g3x = ox + (r1 + r3) * 0.93 * Math.cos(2.2),
        g3y = oy + (r1 + r3) * 0.93 * Math.sin(2.2);
      x.setLineDash([]);
      gear(ox, oy, r1, 40, a, `rgba(${C.gear},.6)`, 1.4);
      Object.assign(wheels[0], { x: ox, y: oy, r: r1, rot: a });
      drawSections(wheels[0], 0, s);
      const rot2 = (-a * 40) / 24 + ph(-0.5, 24);
      small = { x: g2x, y: g2y, r: r2, on: e < 0.3 };
      x.globalAlpha = 1 - e;
      gear(g2x, g2y, r2, 24, rot2, `rgba(${C.gear},${0.4 + tag * 0.4})`, 1.2 + tag);
      if (tag > 0.02) {
        x.globalAlpha = tag * (1 - e);
        x.fillStyle = `rgba(${C.text},.85)`;
        x.font = `${Math.max(12, 14 * s)}px "DotGothic16"`;
        x.textAlign = "center";
        x.fillText("Off The Clock →", Math.min(g2x, Wd - 70), g2y - r2 * 1.12 - 6 * (1 - tag));
      }
      gear(g3x, g3y, r3, 16, (-a * 40) / 16 + ph(2.2, 16), `rgba(${C.gear},.4)`, 1.2);
      x.globalAlpha = 1;
      x.fillStyle = `rgba(${C.gear},.75)`;
      x.font = `${Math.max(11, 12 * s)}px "DotGothic16"`;
      x.textAlign = "center";
      x.fillText(hov && hov.w === 0 ? "Go →" : "Pick", ox, oy + 4);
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
    if (a2.closest(".sub")) {
      location.hash = h;
      return;
    }
    const src = a2.querySelector(".ng,#lg") || a2,
      r = src.getBoundingClientRect();
    go(h, r.left + r.width / 2, r.top + r.height / 2);
  });

  // bookshelf
  const reader = $("reader");
  const openBook = (b) => {
    const info = books[b.dataset.title] || {};
    $("rd-genre").textContent = [info.genre, info.year].filter(Boolean).join(" · ");
    $("rd-title").textContent = b.dataset.title;
    $("rd-by").textContent = "by " + b.dataset.author;
    $("rd-sum").textContent = info.summary || "";
    $("rd-line").textContent = info.learned || "";
    reader.style.setProperty("--cover", getComputedStyle(b).getPropertyValue("--top"));
    reader.hidden = false;
    $("rd-close").focus();
  };
  const closeBook = () => (reader.hidden = true);
  document.querySelectorAll(".book").forEach((b) => b.addEventListener("click", () => openBook(b)));
  $("rd-close").addEventListener("click", closeBook);
  reader.addEventListener("click", (e) => e.target === reader && closeBook());
  addEventListener("keydown", (e) => e.key === "Escape" && closeBook());
  addEventListener("hashchange", closeBook);

  // screen time
  (() => {
    const shows = [
      { title: "One Piece", tag: "Anime · My #1", art: "sea" },
      { title: "How I Met Your Mother", tag: "Sitcom", art: "umbrella" },
      { title: "Suits", tag: "Legal Drama", art: "city" },
      { title: "Outer Banks", tag: "Adventure", art: "sunset" },
      { title: "Good American Family", tag: "Drama", art: "house" },
      { title: "Cobra Kai", tag: "Martial Arts", art: "belt" },
      { title: "Stranger Things", tag: "Sci-Fi", art: "lights" },
      { title: "Spider-Verse", tag: "Miles Morales", art: "comic" },
      { title: "Star Wars", tag: "Saga", art: "stars" },
    ];
    const screen = $("vt-screen");
    const noise = $("vt-noise");
    const nctx = noise.getContext("2d");
    let ch = 0,
      prev = 0,
      on = false,
      busy = null;

    shows.forEach((s) => {
      const img = new Image();
      img.src = `assets/tv/${s.art}.svg`;
    });

    $("vt-pad").innerHTML = shows
      .map(
        (_, i) =>
          `<button class="vt-btn" data-ch="${i}" aria-label="Channel ${i + 1}">${i + 1}</button>`,
      )
      .join("");

    function drawStatic() {
      const d = nctx.createImageData(160, 120);
      for (let i = 0; i < d.data.length; i += 4) {
        const v = Math.random() * 255;
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
        d.data[i + 3] = 255;
      }
      nctx.putImageData(d, 0, 0);
    }

    function show(i) {
      const s = shows[i];
      $("vt-pic").style.backgroundImage = `url(assets/tv/${s.art}.svg)`;
      $("vt-show").textContent = s.title;
      $("vt-tag").textContent = s.tag;
      const osd = $("vt-osd");
      osd.textContent = "CH " + String(i + 1).padStart(2, "0");
      osd.classList.remove("show");
      void osd.offsetWidth;
      osd.classList.add("show");
      $("vt-pad")
        .querySelectorAll("[data-ch]")
        .forEach((b) => {
          const me = +b.dataset.ch === i;
          b.classList.toggle("on", me && b.classList.contains("vt-btn"));
          b.setAttribute("aria-current", me);
        });
    }

    function tune(i) {
      if (!on) {
        on = true;
        screen.classList.remove("off");
      }
      i = (i + shows.length) % shows.length;
      if (i !== ch) prev = ch;
      ch = i;
      blink();
      if (still) return show(ch);
      clearInterval(busy);
      noise.style.opacity = 1;
      let n = 0;
      busy = setInterval(() => {
        drawStatic();
        if (++n === 3) show(ch);
        if (n > 6) {
          clearInterval(busy);
          noise.style.opacity = 0;
        }
      }, 45);
    }

    function blink() {
      const e = $("vt-eye");
      e.classList.add("blink");
      setTimeout(() => e.classList.remove("blink"), 160);
    }

    function power() {
      blink();
      on = !on;
      if (on) {
        screen.classList.remove("off");
        tune(ch);
      } else {
        screen.classList.add("powering");
        setTimeout(() => {
          screen.classList.add("off");
          screen.classList.remove("powering");
        }, 420);
      }
    }

    $("vt-pad").addEventListener("click", (e) => {
      const b = e.target.closest("[data-ch]");
      if (b) tune(+b.dataset.ch);
    });
    $("vt-up").onclick = () => tune(ch + 1);
    $("vt-down").onclick = () => tune(ch - 1);
    $("vt-last").onclick = () => tune(prev);
    $("vt-rand").onclick = () => {
      let r = ch;
      while (r === ch) r = Math.floor(Math.random() * shows.length);
      tune(r);
    };
    $("vt-power").onclick = power;
    addEventListener("keydown", (e) => {
      if (!$("v-bookshelf").classList.contains("on") || e.target.closest("input, textarea")) return;
      if (e.key === "ArrowUp" || e.key === "ArrowRight") tune(ch + 1);
      else if (e.key === "ArrowDown" || e.key === "ArrowLeft") tune(ch - 1);
      else if (/^[1-9]$/.test(e.key)) tune(+e.key - 1);
      else return;
      const target = e.key.startsWith("Arrow")
        ? $(e.key === "ArrowUp" || e.key === "ArrowRight" ? "vt-up" : "vt-down")
        : document.querySelector(`.vt-pad [data-ch="${+e.key - 1}"]`);
      if (target) {
        target.classList.add("press");
        setTimeout(() => target.classList.remove("press"), 120);
      }
      e.preventDefault();
    });
  })();

  // logbook globe
  (() => {
    const cv = $("globe");
    if (!cv || !window.d3 || !window.topojson) return;
    const g = cv.getContext("2d");
    const proj = d3.geoOrthographic().clipAngle(90).precision(0.6);
    const path = d3.geoPath(proj, g);
    const grat = d3.geoGraticule10();
    const places = [...moves, ...visited, ...nextUp];
    const ll = (p) => [p.lon, p.lat];
    let land = null,
      size = 0,
      rot = [100, -25],
      aim = null,
      pick = -1,
      drag = null,
      dirty = true;
    fetch("assets/land-110m.json")
      .then((r) => r.json())
      .then((w) => {
        land = topojson.feature(w, w.objects.land);
        dirty = true;
      })
      .catch(() => {});
    new ResizeObserver(() => {
      const w = cv.clientWidth,
        d = devicePixelRatio || 1;
      size = w;
      cv.width = w * d;
      cv.height = w * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      proj.translate([w / 2, w / 2]).scale(w / 2 - 6);
      dirty = true;
    }).observe(cv);
    const item = (p, i, n) =>
      `<li><button data-i="${i}"><span>${String(n).padStart(2, "0")}</span><b>${p.place}</b></button></li>`;
    $("trips").innerHTML =
      `<h3 class="trips-h">Route</h3><ol>${moves.map((p, i) => item(p, i, i + 1)).join("")}</ol>` +
      `<h3 class="trips-h">Visited</h3><ol>${visited.map((p, i) => item(p, moves.length + i, i + 1)).join("")}</ol>` +
      `<h3 class="trips-h">Want to visit next</h3><ol class="next">${nextUp.map((p, i) => item(p, moves.length + visited.length + i, i + 1)).join("")}</ol>`;
    $("trips").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      pick = +b.dataset.i;
      const p = places[pick];
      aim = [-p.lon, -p.lat * 0.8];
      $("trips")
        .querySelectorAll("button")
        .forEach((x) => x.classList.toggle("on", x === b));
    });
    cv.addEventListener("pointerdown", (e) => {
      drag = { x: e.clientX, y: e.clientY, r: rot.slice() };
      cv.setPointerCapture(e.pointerId);
      aim = null;
    });
    cv.addEventListener("pointermove", (e) => {
      if (!drag) return;
      rot = [
        drag.r[0] + (e.clientX - drag.x) * 0.35,
        Math.max(-60, Math.min(60, drag.r[1] - (e.clientY - drag.y) * 0.35)),
      ];
      dirty = true;
    });
    cv.addEventListener("pointerup", () => (drag = null));
    new MutationObserver(() => (dirty = true)).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    function render() {
      proj.rotate(rot);
      const cs = getComputedStyle(document.documentElement),
        ink = cs.getPropertyValue("--gear").trim(),
        txt = cs.getPropertyValue("--text").trim(),
        acc = cs.getPropertyValue("--acc").trim(),
        facing = (p) => d3.geoDistance(p, [-rot[0], -rot[1]]) < Math.PI / 2 - 0.02;
      g.clearRect(0, 0, size, size);
      g.beginPath();
      path({ type: "Sphere" });
      g.fillStyle = `rgba(${ink},.05)`;
      g.fill();
      g.lineWidth = 1.2;
      g.strokeStyle = `rgba(${ink},.55)`;
      g.stroke();
      g.beginPath();
      path(grat);
      g.lineWidth = 0.6;
      g.strokeStyle = `rgba(${ink},.16)`;
      g.stroke();
      if (land) {
        g.beginPath();
        path(land);
        g.fillStyle = `rgba(${ink},.16)`;
        g.fill();
        g.lineWidth = 0.8;
        g.strokeStyle = `rgba(${ink},.6)`;
        g.stroke();
      }
      g.beginPath();
      path({ type: "LineString", coordinates: moves.map(ll) });
      g.setLineDash([5, 4]);
      g.lineWidth = 1.6;
      g.strokeStyle = acc;
      g.stroke();
      g.setLineDash([]);
      g.font = '12px "DotGothic16", monospace';
      places.forEach((p, i) => {
        if (!facing(ll(p))) return;
        const [x, y] = proj(ll(p)),
          onRoute = i < moves.length,
          isNext = i >= moves.length + visited.length;
        g.beginPath();
        if (isNext) {
          g.arc(x, y, 5, 0, 7);
          g.setLineDash([2, 2]);
          g.strokeStyle = acc;
          g.lineWidth = 1.4;
          g.stroke();
          g.setLineDash([]);
        } else {
          g.arc(x, y, onRoute ? 5 : 3.5, 0, 7);
          g.fillStyle = onRoute ? `rgba(${txt},.9)` : acc;
          g.fill();
        }
        if (!onRoute && !isNext && i !== pick) return;
        if (i === pick) {
          g.beginPath();
          g.arc(x, y, 9, 0, 7);
          g.strokeStyle = acc;
          g.lineWidth = 1;
          g.stroke();
        }
        const label = isNext ? `${p.place} (next)` : p.place,
          left = x + 12 + g.measureText(label).width > size - 4;
        g.fillStyle = `rgba(${txt},.85)`;
        g.textAlign = left ? "right" : "left";
        g.fillText(label, left ? x - 12 : x + 12, y - 8);
        g.textAlign = "left";
      });
      $("globe-read").textContent =
        `${moves.length} On The Route · ${visited.length} Visited · ${nextUp.length} Next`;
    }
    function frame() {
      if (size && $("v-logbook").classList.contains("on")) {
        if (aim && !drag) {
          rot[0] += (aim[0] - rot[0]) * 0.12;
          rot[1] += (aim[1] - rot[1]) * 0.12;
          if (Math.abs(aim[0] - rot[0]) + Math.abs(aim[1] - rot[1]) < 0.05) aim = null;
          dirty = true;
        }
        if (dirty) {
          render();
          dirty = false;
        }
      }
      requestAnimationFrame(frame);
    }
    addEventListener("hashchange", () => (dirty = true));
    frame();
  })();

  // building-now cycle
  const cyc = $("cyc"),
    B = ["Martial Arts Assistant", "MediShare", "Lupus Wearable", "Trash Catcher"];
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
