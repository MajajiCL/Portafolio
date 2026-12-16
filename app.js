(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const capabilities = window.PORTFOLIO_CAPABILITIES || [];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CATEGORY_META = [
    { id: "all", label: "Todos" },
    { id: "produccion", label: "Webs en Vivo" },
    { id: "ecommerce", label: "E-Commerce & Landings" },
    { id: "marketing", label: "CM, SEO & Marcas" },
    { id: "ia", label: "IA & Automatización" },
    { id: "apps", label: "Apps, Datos & IoT" }
  ];

  const state = {
    category: "all",
    query: "",
    capId: capabilities[0]?.id || "webs",
    modalIndex: -1,
    quoteType: "Sitio web + SEO/GEO"
  };

  /* ---------- Safety Fallback (PLAYBOOK_WEB.md §4.2) ---------- */
  const revealAll = () => {
    document.documentElement.classList.remove("js");
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  };
  window.addEventListener("error", revealAll);
  if (reduced) revealAll();

  /* ---------- Dynamic Real Counters ---------- */
  const liveCount = projects.filter((p) => p.statusType === "live" || p.statusType === "vps").length;
  const mTotal = document.getElementById("m-total");
  const mLive = document.getElementById("m-live");
  const aTotal = document.getElementById("about-total");
  const aLive = document.getElementById("about-live");
  const navArch = document.getElementById("nav-archive-count");
  if (mTotal) mTotal.textContent = String(projects.length);
  if (mLive) mLive.textContent = String(liveCount);
  if (aTotal) aTotal.textContent = String(projects.length);
  if (aLive) aLive.textContent = String(liveCount);
  if (navArch) navArch.textContent = String(projects.length);

  /* ---------- Interactive Particle Field (ported from AAC) ---------- */
  (function initParticles() {
    if (reduced) return;
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, particles = [];
    const mouse = { x: -9999, y: -9999, active: false };
    const rand = (a, b) => Math.random() * (b - a) + a;

    const PALETTE = [
      [251, 146, 60],  // warm amber
      [56, 189, 248],  // electric sky
      [192, 132, 252], // soft violet
      [250, 247, 242]  // cream spark
    ];

    const build = () => {
      const count = Math.min(115, Math.max(46, Math.floor((W * H) / 14500)));
      particles = Array.from({ length: count }, (_, i) => {
        const isBokeh = i % 7 === 0;
        const baseAlpha = isBokeh ? rand(0.14, 0.30) : rand(0.22, 0.56);
        const pick = Math.random();
        const rgb = pick < 0.38 ? PALETTE[0] : pick < 0.64 ? PALETTE[1] : pick < 0.82 ? PALETTE[2] : PALETTE[3];
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.22,
          vy: rand(-0.24, -0.04),
          size: isBokeh ? rand(2.6, 5.2) : rand(0.9, 2.0),
          isBokeh,
          phase: rand(0, Math.PI * 2),
          alpha: baseAlpha,
          baseAlpha,
          rgb
        };
      });
    };

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };
    resize();
    window.addEventListener("resize", resize);

    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }, { passive: true });
    document.addEventListener("mouseleave", () => { mouse.active = false; });

    let t = 0;
    const rr = 150 * 150;
    const step = () => {
      t += 0.008;
      ctx.clearRect(0, 0, W, H);
      const wx = Math.sin(t * 0.55) * 0.036;
      const wy = Math.cos(t * 0.4) * 0.014 - 0.012;

      for (const p of particles) {
        p.vx += wx + Math.sin(p.x * 0.006 + t) * 0.018;
        p.vy += wy + Math.cos(p.y * 0.006 - t) * 0.012;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < rr && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const falloff = 1 - d / 150;
            const force = falloff * falloff * 2.2;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
            p.alpha = Math.min(0.95, p.baseAlpha + falloff * 0.52);
          } else {
            p.alpha += (p.baseAlpha - p.alpha) * 0.05;
          }
        } else {
          p.alpha = p.baseAlpha * (0.72 + 0.28 * Math.sin(t * 2.1 + p.phase));
        }

        p.vx *= 0.945;
        p.vy *= 0.945;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -12) p.x = W + 12;
        else if (p.x > W + 12) p.x = -12;
        if (p.y < -12) p.y = H + 12;
        else if (p.y > H + 12) p.y = -12;

        const [r, g, b] = p.rgb;
        if (p.isBokeh) {
          const rad = p.size * 3.6;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${p.alpha})`);
          grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${p.alpha * 0.35})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  })();

  /* ---------- Header Scroll & Mobile Drawer ---------- */
  const header = document.getElementById("site-header");
  const drawer = document.getElementById("mobile-drawer");
  const btnOpen = document.getElementById("menu-open");
  const btnClose = document.getElementById("menu-close");
  let lenis = null;

  const onHeaderScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onHeaderScroll, { passive: true });
  onHeaderScroll();

  const toggleDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    btnOpen?.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop(); else lenis?.start();
  };
  btnOpen?.addEventListener("click", () => toggleDrawer(true));
  btnClose?.addEventListener("click", () => toggleDrawer(false));
  document.querySelectorAll("[data-close-drawer]").forEach((a) =>
    a.addEventListener("click", () => toggleDrawer(false))
  );

  /* ---------- Spotlight Hover Glow + Subtle 3D Tilt ---------- */
  function attachSpotlight(el, withTilt = false) {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (withTilt && !reduced && window.innerWidth > 1024) {
        const rx = ((y / r.height) - 0.5) * -3;
        const ry = ((x / r.width) - 0.5) * 3;
        el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      }
    });
    el.addEventListener("pointerleave", () => {
      if (withTilt) el.style.transform = "";
    });
  }

  function statusBadgeHtml(p) {
    const dot = p.statusType === "live" ? '<span class="live-dot" style="width:5px;height:5px;"></span>' : "";
    return `<span class="status-pill status-${p.statusType}">${dot}${p.status}</span>`;
  }

  function buildCard(p, isSpotlight = false, spanClass = "") {
    const liveLink = p.liveUrl
      ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-link">Visitar sitio ↗</a>`
      : "";
    const repoLink = p.repoUrl
      ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="text-link text-link-muted">GitHub</a>`
      : "";
    const cls = isSpotlight ? `spotlight-card ${spanClass}` : "archive-card";
    const imgCls = isSpotlight ? "parallax-thumb" : "";
    const revealAttr = isSpotlight ? "data-reveal" : "";

    return `
      <article class="${cls}" ${revealAttr}>
        <div class="preview-shell" data-open="${p.id}" role="button" tabindex="0" aria-label="Ver detalles de ${p.title}">
          <div class="preview-chrome">
            <div class="browser-dots"><i></i><i></i><i></i></div>
            <div class="browser-url">${p.domain || p.subtitle}</div>
            ${statusBadgeHtml(p)}
          </div>
          <div class="preview-viewport">
            <img src="${p.thumb}" alt="Captura de ${p.title}" loading="lazy" width="1200" height="750" class="${imgCls}">
          </div>
        </div>
        <div class="card-content">
          <div class="card-meta">
            <span class="card-sub">${p.subtitle}</span>
          </div>
          <h3 class="card-heading">${p.title}</h3>
          <p class="card-desc">${p.summary}</p>
          <div class="card-links">
            <div class="link-group">
              ${liveLink}
              ${repoLink}
            </div>
            <button type="button" class="text-link text-link-muted" data-open="${p.id}">Ver ficha →</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- Render Top 6 Flagship Spotlight Cards ---------- */
  function renderSpotlight() {
    const grid = document.getElementById("spotlight-grid");
    if (!grid) return;
    const order = [
      "agentesautonomos",
      "gravity-talca",
      "lafinca-seo",
      "laguarida",
      "whatsapp-crm",
      "combustible-chile"
    ];
    const featured = order
      .map((id) => projects.find((p) => p.id === id))
      .filter(Boolean);
    const spans = ["span-7", "span-5", "span-5", "span-7", "span-7", "span-5"];
    grid.innerHTML = featured.map((p, i) => buildCard(p, true, spans[i] || "")).join("");
    grid.querySelectorAll(".spotlight-card").forEach((c) => attachSpotlight(c, true));
    bindModalTriggers(grid);
  }

  /* ---------- Render Full 25-Project Archive ---------- */
  function renderFilters() {
    const bar = document.getElementById("filter-pills");
    if (!bar) return;
    bar.innerHTML = CATEGORY_META.map((cat) => {
      const count = cat.id === "all"
        ? projects.length
        : projects.filter((p) => p.category === cat.id).length;
      const active = state.category === cat.id ? "active" : "";
      return `
        <button type="button" class="filter-pill ${active}" data-cat="${cat.id}" role="tab" aria-selected="${state.category === cat.id}">
          <span>${cat.label}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
    }).join("");

    bar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat") || "all";
        renderFilters();
        renderArchive();
      });
    });
  }

  function renderArchive() {
    const grid = document.getElementById("archive-grid");
    if (!grid) return;
    const q = state.query.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (!q) return true;
      return [p.title, p.subtitle, p.domain, p.summary, ...p.stack].join(" ").toLowerCase().includes(q);
    });

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">No hay proyectos para ese filtro. Prueba limpiar la búsqueda o elegir <strong>Todos</strong>.</div>`;
      return;
    }

    grid.innerHTML = list.map((p) => buildCard(p, false)).join("");
    grid.querySelectorAll(".archive-card").forEach((c) => attachSpotlight(c, false));
    bindModalTriggers(grid);
  }

  /* ---------- Interactive Capabilities Switcher ---------- */
  function renderCapabilities() {
    const tabs = document.getElementById("cap-tabs");
    const panel = document.getElementById("cap-panel");
    if (!tabs || !panel) return;

    tabs.innerHTML = capabilities.map((c) => `
      <button type="button" class="cap-tab ${c.id === state.capId ? "active" : ""}" data-cap="${c.id}" role="tab" aria-selected="${c.id === state.capId}">
        <span class="cap-num">${c.index}</span>
        <strong>${c.short}</strong>
      </button>
    `).join("");

    tabs.querySelectorAll(".cap-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.capId = btn.getAttribute("data-cap") || capabilities[0].id;
        renderCapabilities();
      });
    });

    const active = capabilities.find((c) => c.id === state.capId) || capabilities[0];
    if (!active) return;

    const exHtml = active.examples
      .map((id) => projects.find((p) => p.id === id))
      .filter(Boolean)
      .map((p) => `<button type="button" class="cap-ex-btn" data-open="${p.id}">${p.title} ↗</button>`)
      .join("");

    panel.innerHTML = `
      <div>
        <div class="kicker">Vertical ${active.index} · ${active.short}</div>
        <h3 style="margin-bottom:12px;">${active.title}</h3>
        <p>${active.desc}</p>
      </div>
      <ul class="cap-list">
        ${active.deliverables.map((d) => `<li>${d}</li>`).join("")}
      </ul>
      <div>
        <div class="stack-row" style="margin-bottom:14px;">
          ${active.stack.map((s) => `<span class="chip">${s}</span>`).join("")}
        </div>
        <div class="cap-examples">
          <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--ink-muted);align-self:center;margin-right:4px;">VER EN ACCIÓN:</span>
          ${exHtml}
        </div>
      </div>
    `;
    bindModalTriggers(panel);
  }

  /* ---------- Lightbox Modal ---------- */
  const modal = document.getElementById("project-modal");
  const mDomain = document.getElementById("modal-domain");
  const mImg = document.getElementById("modal-img");
  const mSubtitle = document.getElementById("modal-subtitle");
  const mBadge = document.getElementById("modal-badge");
  const mTitle = document.getElementById("modal-title");
  const mSummary = document.getElementById("modal-summary");
  const mHighlights = document.getElementById("modal-highlights");
  const mStack = document.getElementById("modal-stack");
  const mActions = document.getElementById("modal-actions");

  function openModalById(id) {
    const idx = projects.findIndex((p) => p.id === id);
    if (idx === -1 || !modal) return;
    state.modalIndex = idx;
    const p = projects[idx];

    mDomain.textContent = p.domain || p.subtitle;
    mImg.src = p.thumb;
    mImg.alt = `Vista previa de ${p.title}`;
    mSubtitle.textContent = p.subtitle;
    mBadge.className = `status-pill status-${p.statusType}`;
    mBadge.textContent = p.status;
    mTitle.textContent = p.title;
    mSummary.textContent = p.summary;
    mHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    mStack.innerHTML = p.stack.map((s) => `<span class="chip">${s}</span>`).join("");

    const acts = [];
    if (p.liveUrl) {
      acts.push(`<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Abrir sitio en vivo ↗</a>`);
    }
    if (p.repoUrl) {
      acts.push(`<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">Ver repositorio</a>`);
    }
    acts.push(`<a href="#contacto" class="btn btn-glass" id="modal-quote-btn">Cotizar algo similar</a>`);
    mActions.innerHTML = acts.join("");
    document.getElementById("modal-quote-btn")?.addEventListener("click", closeModal);

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lenis?.stop();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lenis?.start();
  }

  function stepModal(delta) {
    if (state.modalIndex < 0) return;
    const next = (state.modalIndex + delta + projects.length) % projects.length;
    openModalById(projects[next].id);
  }

  function bindModalTriggers(root) {
    root.querySelectorAll("[data-open]").forEach((el) => {
      const id = el.getAttribute("data-open");
      el.addEventListener("click", () => openModalById(id));
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModalById(id);
          }
        });
      }
    });
  }

  document.getElementById("modal-close")?.addEventListener("click", closeModal);
  document.getElementById("modal-prev")?.addEventListener("click", () => stepModal(-1));
  document.getElementById("modal-next")?.addEventListener("click", () => stepModal(1));
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (!modal?.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });

  document.getElementById("project-search")?.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderArchive();
  });

  /* ---------- Interactive WhatsApp Cotizador ---------- */
  document.querySelectorAll(".quote-type").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".quote-type").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.quoteType = btn.getAttribute("data-type") || "Sitio web + SEO/GEO";
    });
  });

  document.getElementById("quote-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("q-name")?.value || "").trim();
    const biz = (document.getElementById("q-biz")?.value || "").trim();
    const detail = (document.getElementById("q-detail")?.value || "").trim();
    const lines = [
      `Hola Mateo, vi tu portafolio y quiero cotizar: *${state.quoteType}*.`,
      "",
      `Nombre: ${name || "Sin especificar"}`
    ];
    if (biz) lines.push(`Empresa / Proyecto: ${biz}`);
    if (detail) lines.push(`Detalle: ${detail}`);
    lines.push("", "Enviado desde majajicl.github.io/Portafolio");
    window.open(`https://wa.me/56990581549?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  });

  renderSpotlight();
  renderFilters();
  renderArchive();
  renderCapabilities();

  /* ---------- Lenis Smooth Scroll + GSAP ScrollTrigger ---------- */
  function initMotion() {
    if (reduced || typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      revealAll();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.dataset.gsapOk = "1";

    if (typeof window.Lenis !== "undefined") {
      lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.5 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const progress = document.getElementById("scroll-progress");
    if (progress) {
      gsap.to(progress, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.15 }
      });
    }

    const heroCorridor = document.getElementById("hero-corridor");
    const heroFace = document.getElementById("hero-face");
    const heroInner = document.getElementById("hero-inner");
    const heroSection = document.getElementById("inicio");

    if (heroCorridor && heroSection) {
      gsap.to(heroCorridor, {
        yPercent: 14,
        scale: 1.06,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: { trigger: heroSection, start: "top top", end: "bottom top", scrub: true }
      });
    }
    if (heroFace && heroSection) {
      gsap.to(heroFace, {
        y: -34,
        scale: 0.94,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: heroSection, start: "top top", end: "bottom top", scrub: true }
      });
    }
    if (heroInner && heroSection) {
      gsap.to(heroInner, {
        y: -44,
        ease: "none",
        scrollTrigger: { trigger: heroSection, start: "top top", end: "bottom top", scrub: true }
      });
    }

    document.querySelectorAll(".parallax-thumb").forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.0, yPercent: 0 },
        {
          scale: 1.04,
          yPercent: -2,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest(".preview-shell"),
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    });

    document.querySelectorAll("[data-reveal]").forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.78,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target, { offset: -84 });
        else target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ---------- Hero Rotating Specialty + Interactive Discipline Chips ---------- */
  (function initHeroDynamics() {
    const rotator = document.getElementById("hero-rotator");
    const phrases = [
      "sitios web y SEO orgánico.",
      "contenido, reels y redes.",
      "comunidades online activas.",
      "apps, tiendas y agentes IA."
    ];
    if (rotator && !reduced) {
      let idx = 0;
      setInterval(() => {
        idx = (idx + 1) % phrases.length;
        rotator.classList.add("is-swapping");
        setTimeout(() => {
          rotator.textContent = phrases[idx];
          rotator.classList.remove("is-swapping");
        }, 320);
      }, 3000);
    }

    document.querySelectorAll(".disc-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const cat = chip.getAttribute("data-jump-cat") || "all";
        const q = chip.getAttribute("data-jump-query") || "";
        state.category = cat;
        state.query = q;
        const search = document.getElementById("search-input");
        if (search) search.value = q;
        renderFilters();
        renderArchive();
        const archive = document.getElementById("archivo");
        if (archive) {
          if (lenis) lenis.scrollTo(archive, { offset: -84 });
          else archive.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  })();

  initMotion();
})();
