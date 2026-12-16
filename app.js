(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];

  const CATEGORY_META = [
    { id: "all", label: "Todos" },
    { id: "produccion", label: "Webs en Producción" },
    { id: "ecommerce", label: "E-Commerce & Landings" },
    { id: "ia", label: "IA & Automatización" },
    { id: "apps", label: "Apps & Herramientas" }
  ];

  const state = {
    category: "all",
    query: ""
  };

  const els = {
    navbar: document.getElementById("navbar"),
    menuToggle: document.getElementById("menu-toggle"),
    statTotal: document.getElementById("stat-total"),
    statLive: document.getElementById("stat-live"),
    statAreas: document.getElementById("stat-areas"),
    filterBar: document.getElementById("filter-pills"),
    searchInput: document.getElementById("project-search"),
    grid: document.getElementById("projects-grid"),
    modal: document.getElementById("project-modal"),
    modalClose: document.getElementById("modal-close"),
    modalImg: document.getElementById("modal-img"),
    modalBadge: document.getElementById("modal-badge"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalTitle: document.getElementById("modal-title"),
    modalSummary: document.getElementById("modal-summary"),
    modalHighlights: document.getElementById("modal-highlights"),
    modalStack: document.getElementById("modal-stack"),
    modalActions: document.getElementById("modal-actions")
  };

  // Real dynamic stats from actual dataset
  const liveCount = projects.filter((p) => p.statusType === "live" || p.statusType === "vps").length;
  if (els.statTotal) els.statTotal.textContent = String(projects.length);
  if (els.statLive) els.statLive.textContent = String(liveCount);
  if (els.statAreas) els.statAreas.textContent = "4";

  // Navbar scroll & mobile toggle
  const onScroll = () => {
    if (!els.navbar) return;
    els.navbar.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (els.menuToggle && els.navbar) {
    els.menuToggle.addEventListener("click", () => {
      const open = els.navbar.classList.toggle("menu-open");
      els.menuToggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        els.navbar.classList.remove("menu-open");
        els.menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function statusClass(type) {
    return `status-badge status-${type || "demo"}`;
  }

  function renderFilters() {
    if (!els.filterBar) return;
    els.filterBar.innerHTML = CATEGORY_META.map((cat) => {
      const count =
        cat.id === "all"
          ? projects.length
          : projects.filter((p) => p.category === cat.id).length;
      const active = state.category === cat.id ? "active" : "";
      return `
        <button type="button" class="filter-pill ${active}" data-cat="${cat.id}">
          <span>${cat.label}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
    }).join("");

    els.filterBar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat") || "all";
        renderFilters();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    const q = state.query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat = state.category === "all" || p.category === state.category;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = [p.title, p.subtitle, p.summary, ...(p.stack || [])]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderProjects() {
    if (!els.grid) return;
    const list = getFilteredProjects();
    if (list.length === 0) {
      els.grid.innerHTML = `
        <div class="empty-state">
          <p>No se encontraron proyectos con ese filtro. Prueba con otro término o selecciona <strong>Todos</strong>.</p>
        </div>
      `;
      return;
    }

    els.grid.innerHTML = list
      .map((p) => {
        const stackHtml = (p.stack || [])
          .slice(0, 4)
          .map((t) => `<span class="stack-chip">${t}</span>`)
          .join("");

        const liveBtn = p.liveUrl
          ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="bx bx-link-external"></i> Ver sitio</a>`
          : "";

        const repoBtn = p.repoUrl
          ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" aria-label="Ver código en GitHub"><i class="bx bxl-github"></i></a>`
          : "";

        return `
          <article class="project-card" data-id="${p.id}">
            <div class="card-thumb-wrap" data-open="${p.id}" role="button" tabindex="0" aria-label="Ver detalles de ${p.title}">
              <img src="${p.thumb}" alt="Miniatura de ${p.title}" loading="lazy" width="960" height="600">
              <div class="card-thumb-overlay"></div>
              <span class="${statusClass(p.statusType)}">${p.status}</span>
            </div>
            <div class="card-body">
              <div class="card-subtitle">${p.subtitle}</div>
              <h3 class="card-title">${p.title}</h3>
              <p class="card-summary">${p.summary}</p>
              <div class="stack-list">${stackHtml}</div>
              <div class="card-actions">
                ${liveBtn}
                ${repoBtn}
                <button type="button" class="btn btn-secondary btn-sm btn-detail" data-open="${p.id}">
                  Detalles
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    els.grid.querySelectorAll("[data-open]").forEach((trigger) => {
      const openHandler = () => openModal(trigger.getAttribute("data-open"));
      trigger.addEventListener("click", openHandler);
      if (trigger.getAttribute("role") === "button") {
        trigger.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openHandler();
          }
        });
      }
    });
  }

  function openModal(projectId) {
    const p = projects.find((item) => item.id === projectId);
    if (!p || !els.modal) return;

    els.modalImg.src = p.thumb;
    els.modalImg.alt = `Vista previa de ${p.title}`;
    els.modalBadge.className = statusClass(p.statusType);
    els.modalBadge.textContent = p.status;
    els.modalSubtitle.textContent = p.subtitle;
    els.modalTitle.textContent = p.title;
    els.modalSummary.textContent = p.summary;
    els.modalHighlights.innerHTML = (p.highlights || [])
      .map((h) => `<li>${h}</li>`)
      .join("");
    els.modalStack.innerHTML = (p.stack || [])
      .map((s) => `<span class="stack-chip">${s}</span>`)
      .join("");

    const actions = [];
    if (p.liveUrl) {
      actions.push(
        `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><i class="bx bx-link-external"></i> Abrir sitio en vivo</a>`
      );
    }
    if (p.repoUrl) {
      actions.push(
        `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"><i class="bx bxl-github"></i> Ver repositorio</a>`
      );
    }
    actions.push(
      `<a href="#contacto" class="btn btn-secondary" id="modal-contact-cta"><i class="bx bx-message-rounded-dots"></i> Consultar proyecto similar</a>`
    );
    els.modalActions.innerHTML = actions.join("");

    const contactCta = document.getElementById("modal-contact-cta");
    if (contactCta) {
      contactCta.addEventListener("click", closeModal);
    }

    els.modal.classList.add("open");
    els.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!els.modal) return;
    els.modal.classList.remove("open");
    els.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (els.modalClose) {
    els.modalClose.addEventListener("click", closeModal);
  }
  if (els.modal) {
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  if (els.searchInput) {
    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderProjects();
    });
  }

  renderFilters();
  renderProjects();
})();
