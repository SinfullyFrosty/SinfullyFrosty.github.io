// Renders the page from content.js. You shouldn't need to edit this file.
(function () {
  "use strict";
  const P = window.PORTFOLIO || {};
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const has = (v) => (Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && String(v).trim() !== "");
  const ext = (url) => /^https?:\/\//i.test(url) ? ' target="_blank" rel="noopener"' : "";

  // ── Head & hero ─────────────────────────────────────────
  document.title = `${P.name || "Portfolio"} | ${P.role || "Roblox programmer"}`;
  $("nav-name").textContent = P.handle || P.name || "";
  $("hero-name").textContent = P.name || "";
  $("hero-role").textContent = P.role || "";
  $("hero-tagline").textContent = P.tagline || "";
  if (P.available && has(P.availabilityText)) $("status").textContent = P.availabilityText;

  // ── Games strip ─────────────────────────────────────────
  const games = P.games || [];
  const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  $("games-row").innerHTML = games
    .map((g) => {
      const thumb = has(g.thumbnail)
        ? `<img src="${esc(g.thumbnail)}" alt="" loading="lazy">`
        : `<span class="game-initials" aria-hidden="true">${esc(initials(g.name || "?"))}</span>`;
      const inner = `<div class="game-thumb">${thumb}</div>
        <p class="game-name">${esc(g.name)}</p>
        ${has(g.role) ? `<p class="game-role">${esc(g.role)}</p>` : ""}`;
      return `<li class="game">${has(g.url) ? `<a href="${esc(g.url)}"${ext(g.url)}>${inner}</a>` : `<div>${inner}</div>`}</li>`;
    })
    .join("");
  if (!games.length) $("games").hidden = true;

  const row = $("games-row");
  const updateHint = () => { $("games-hint").hidden = row.scrollWidth <= row.clientWidth + 4; };
  window.addEventListener("resize", updateHint);
  updateHint();

  // ── About ───────────────────────────────────────────────
  const about = P.about || {};
  $("about-text").innerHTML =
    (has(about.photo) ? `<img class="about-photo" src="${esc(about.photo)}" alt="${esc(P.name)}">` : "") +
    (about.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("stack").innerHTML = (about.stack || [])
    .map((s) => `<div><dt>${esc(s.group)}</dt><dd>${(s.items || []).map(esc).join(", ")}</dd></div>`)
    .join("");

  // ── Shared pieces ───────────────────────────────────────
  function media(m, title) {
    if (Array.isArray(m)) {
      const slide = (item) => media(item, title) + (has(item?.caption) ? `<p class="media-caption">${esc(item.caption)}</p>` : "");
      return m.length > 1
        ? `<div class="media-carousel" role="group" aria-label="${esc(title)} clips">
            <ul class="media-slides">${m.map((item) => `<li>${slide(item)}</li>`).join("")}</ul>
            <div class="media-arrows">
              <button class="media-arrow" type="button" data-dir="-1" aria-label="Previous clip">‹</button>
              <button class="media-arrow" type="button" data-dir="1" aria-label="Next clip">›</button>
            </div>
            <div class="media-dots">${m.map((_, k) => `<button class="media-dot" type="button" aria-label="Clip ${k + 1}"></button>`).join("")}</div>
          </div>`
        : slide(m[0]);
    }
    if (!m || !has(m.src)) {
      return `<div class="media"><div class="media-empty">
        <strong>Add a video or screenshot</strong>
        <span>Set <code>media</code> for “${esc(title)}” in <code>content.js</code></span>
      </div></div>`;
    }
    if (m.type === "youtube") {
      return `<div class="media"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.src)}?rel=0"
        title="${esc(title)} video" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
    }
    if (m.type === "video") {
      const auto = m.autoplay && !reduceMotion ? " autoplay loop muted" : "";
      return `<div class="media"><video src="${esc(m.src)}"${m.poster ? ` poster="${esc(m.poster)}"` : ""}
        controls playsinline preload="metadata"${auto}${m.autoplay ? " muted" : ""}></video></div>`;
    }
    return `<div class="media"><img src="${esc(m.src)}" alt="${esc(m.alt || title)}" loading="lazy"></div>`;
  }
  const stats = (list) =>
    has(list)
      ? `<ul class="stats">${list.map((s) => `<li><span class="stat-value">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></li>`).join("")}</ul>`
      : "";
  const tags = (list) => (has(list) ? `<ul class="tags" aria-label="Stack">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "");
  const links = (list) =>
    has(list) ? `<div class="links">${list.map((l, i) => `<a class="btn${i === 0 ? " btn-solid" : ""}" href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)}</a>`).join("")}</div>` : "";

  // ── Featured projects ───────────────────────────────────
  $("project-list").innerHTML = (P.featured || [])
    .map(
      (p) => `<article class="project">
        <header class="project-head">
          <h3 class="project-title">${esc(p.title)}</h3>
          ${has(p.role) ? `<p class="project-role">${esc(p.role)}</p>` : ""}
        </header>
        <div class="project-body">
          <div>${media(p.media, p.title)}${stats(p.stats)}</div>
          <div>
            ${has(p.summary) ? `<p class="project-summary">${esc(p.summary)}</p>` : ""}
            ${has(p.built) ? `<h4 class="block-title">What I built</h4><ul class="built">${p.built.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
            ${has(p.hardPart) ? `<h4 class="block-title">The hard part</h4><p class="hard">${esc(p.hardPart)}</p>` : ""}
            ${tags(p.stack)}
            ${links(p.links)}
          </div>
        </div>
      </article>`
    )
    .join("");
  if (!has(P.featured)) $("projects").hidden = true;

  // ── Tech ────────────────────────────────────────────────
  const T = P.tech;
  if (!T) {
    $("tech").hidden = true;
    $("nav-tech").hidden = true;
  } else {
    $("tech-inner").innerHTML = `
      <h2 class="section-title">Tech</h2>
      <div class="tech-top">
        <div>
          <h3 class="tech-name">${esc(T.title)}</h3>
          ${has(T.summary) ? `<p class="tech-summary">${esc(T.summary)}</p>` : ""}
        </div>
        <div>${media(T.media, T.title)}${stats(T.stats)}</div>
      </div>
      ${has(T.howItWorks) ? `<h4 class="block-title how-title">How it works</h4><ol class="how">${T.howItWorks.map((h) => `<li>${esc(h)}</li>`).join("")}</ol>` : ""}
      ${T.code && has(T.code.source) ? `<figure class="code" style="margin-inline:0">
        ${has(T.code.caption) ? `<figcaption class="code-caption">${esc(T.code.caption)}</figcaption>` : ""}
        <pre><code>${highlightLuau(T.code.source)}</code></pre></figure>` : ""}
      ${links(T.links)}`;
  }

  // ── Clip carousels ──────────────────────────────────────
  document.querySelectorAll(".media-carousel").forEach((c) => {
    const slides = [...c.querySelectorAll(".media-slides > li")];
    const dots = [...c.querySelectorAll(".media-dot")];
    let i = 0;
    const show = (n) => {
      slides[i].querySelector("video")?.pause();
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => (s.hidden = k !== i));
      dots.forEach((d, k) => d.setAttribute("aria-current", k === i));
    };
    c.querySelectorAll(".media-arrow").forEach((b) => b.addEventListener("click", () => show(i + Number(b.dataset.dir))));
    dots.forEach((d, k) => d.addEventListener("click", () => show(k)));
    show(0);
  });

  // ── Contact ─────────────────────────────────────────────
  const L = P.links || {};
  $("contact-lead").textContent = P.available
    ? "I'm taking on new work. Send me a message with what you're building and the timeline."
    : "I'm not taking new work right now, but I'm happy to talk shop.";
  const contact = [
    has(L.email) && `<li><a class="btn btn-solid" href="mailto:${esc(L.email)}">Email ${esc(L.email)}</a></li>`,
    has(L.discord) && `<li><button class="btn copy" type="button" data-copy="${esc(L.discord)}">Discord: ${esc(L.discord)}</button></li>`,
    has(L.talentHub) && `<li><a class="btn" href="${esc(L.talentHub)}"${ext(L.talentHub)}>Talent Hub</a></li>`,
    has(L.devforum) && `<li><a class="btn" href="${esc(L.devforum)}"${ext(L.devforum)}>DevForum</a></li>`,
    has(L.github) && `<li><a class="btn" href="${esc(L.github)}"${ext(L.github)}>GitHub</a></li>`,
    has(L.roblox) && `<li><a class="btn" href="${esc(L.roblox)}"${ext(L.roblox)}>Roblox profile</a></li>`,
    has(L.twitter) && `<li><a class="btn" href="${esc(L.twitter)}"${ext(L.twitter)}>X / Twitter</a></li>`,
  ].filter(Boolean);
  $("contact-links").innerHTML = contact.join("");

  document.querySelectorAll("[data-copy]").forEach((b) =>
    b.addEventListener("click", async () => {
      const label = b.textContent;
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        b.textContent = "Copied Discord username";
      } catch {
        b.textContent = `Copy failed: ${b.dataset.copy}`;
      }
      setTimeout(() => (b.textContent = label), 1800);
    })
  );

  $("footer-text").textContent = `© ${new Date().getFullYear()} ${P.name || ""}`;

  // ── Nav background once you leave the hero ──────────────
  const nav = $("nav");
  const onScroll = () => nav.classList.toggle("solid", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ── Tiny Luau highlighter ───────────────────────────────
  function highlightLuau(src) {
    const KW = "local|function|end|if|then|else|elseif|for|in|do|while|repeat|until|return|and|or|not|nil|true|false|export|type|continue|break|self";
    const BI = "game|workspace|script|task|Instance|Vector3|Vector2|CFrame|Color3|UDim2|math|table|string|typeof|require|setmetatable|getmetatable|pairs|ipairs|print|warn|error|assert";
    const re = new RegExp(
      [
        "(--\\[(=*)\\[[\\s\\S]*?\\]\\2\\]|--[^\\n]*)",           // 1 comment (2 = level)
        "(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`|\\[(=*)\\[[\\s\\S]*?\\]\\4\\])", // 3 string
        `\\b(${KW})\\b`,                                          // 5 keyword
        `\\b(${BI})\\b`,                                          // 6 builtin
        "\\b(0x[\\da-fA-F_]+|\\d[\\d_]*(?:\\.\\d+)?(?:e[+-]?\\d+)?)\\b", // 7 number
      ].join("|"),
      "g"
    );
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      const cls = m[1] ? "com" : m[3] ? "str" : m[5] ? "kw" : m[6] ? "bi" : "num";
      out += `<span class="tok-${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
})();
