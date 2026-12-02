/**
 * Lógica de renderizado del portafolio.
 * Lee todo el contenido desde `window.PORTFOLIO_DATA` (definido en data.js).
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("No se encontró PORTFOLIO_DATA. Revisa el archivo data.js.");
    return;
  }

  const $ = (selector) => document.querySelector(selector);

  // Escapa texto para evitar romper HTML con caracteres como <, >, & o comillas
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Permite solo URLs seguras (http, https, mailto o rutas relativas ./ / ../)
  function safeUrl(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim();
    if (/^(https?:\/\/|mailto:|\.?\.?\/)/i.test(trimmed)) {
      return trimmed;
    }
    return "";
  }

  function renderTags(items = []) {
    return items
      .map((item) => `<span class="tag">${escapeHtml(item)}</span>`)
      .join("");
  }

  // Toast rápido (ej. al copiar correo)
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  async function copyEmail(email) {
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Correo copiado: ${email}`);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  // --------------------------------------------------------------------------
  // 1. RENDERIZAR PERFIL / HERO
  // --------------------------------------------------------------------------
  function renderProfile() {
    const p = data.profile;
    if (!p) return;

    document.title = `${p.name} — ${p.role}`;

    const brandText = document.querySelector("#brand-name .brand-text");
    if (brandText) {
      brandText.textContent = p.name.toLowerCase().replace(/\s+/g, ".");
    }

    const statusEl = $("#hero-status");
    if (statusEl && p.availability?.active) {
      statusEl.innerHTML = `
        <span class="status-pill">
          <span class="status-dot" aria-hidden="true"></span>
          ${escapeHtml(p.availability.label)}
        </span>
      `;
    }

    $("#hero-location").textContent = p.location || "";
    $("#hero-name").textContent = p.name || "";
    $("#hero-role").innerHTML = `${escapeHtml(p.role)}${
      p.subRole ? ` <span>· ${escapeHtml(p.subRole)}</span>` : ""
    }`;
    $("#hero-headline").textContent = p.headline || "";
    $("#hero-bio").textContent = p.bio || "";

    // Botones principales del Hero
    const actions = [];
    actions.push(`<a href="#casos" class="btn btn-primary">Ver casos de estudio</a>`);

    const cvHref = safeUrl(p.cvUrl);
    if (cvHref) {
      actions.push(
        `<a href="${escapeHtml(cvHref)}" class="btn" target="_blank" rel="noopener noreferrer">Descargar CV (PDF)</a>`
      );
    }

    if (p.email) {
      actions.push(
        `<button type="button" class="btn btn-ghost" data-copy-email="${escapeHtml(p.email)}">Copiar correo</button>`
      );
    }

    (p.socials || []).forEach((social) => {
      const href = safeUrl(social.url);
      if (!href) return;
      actions.push(
        `<a href="${escapeHtml(href)}" class="btn btn-ghost" target="_blank" rel="noopener noreferrer">${escapeHtml(social.name)} ↗</a>`
      );
    });

    $("#hero-actions").innerHTML = actions.join("");

    // Highlights
    const highlightsEl = $("#hero-highlights");
    if (Array.isArray(p.highlights) && p.highlights.length > 0) {
      highlightsEl.innerHTML = p.highlights
        .map(
          (item) => `
          <div class="highlight-card">
            <span class="highlight-value">${escapeHtml(item.value)}</span>
            <span class="highlight-label">${escapeHtml(item.label)}</span>
          </div>
        `
        )
        .join("");
    } else {
      highlightsEl.hidden = true;
    }
  }

  // --------------------------------------------------------------------------
  // 2. RENDERIZAR CASOS DE ESTUDIO
  // --------------------------------------------------------------------------
  function renderCaseStudies() {
    const list = data.caseStudies || [];
    const container = $("#case-studies-grid");
    const section = $("#casos");

    if (!list.length) {
      section.hidden = true;
      return;
    }

    container.innerHTML = list
      .map(
        (item, index) => `
        <article class="card card-interactive" tabindex="0" role="button" data-case-index="${index}" aria-label="Ver detalles de ${escapeHtml(item.title)}">
          <div class="card-top mono">
            <span class="card-tag">${escapeHtml(item.tag || "Caso de estudio")}</span>
            <span>${escapeHtml(item.period || "")}</span>
          </div>
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
          ${item.companyContext ? `<p class="card-context">${escapeHtml(item.companyContext)}</p>` : ""}
          <p class="card-summary">${escapeHtml(item.summary)}</p>
          ${
            item.impactHighlight
              ? `<div class="impact-badge">⚡ ${escapeHtml(item.impactHighlight)}</div>`
              : ""
          }
          <div class="tags">${renderTags(item.stack)}</div>
          <div class="card-footer-link">
            <span>Ver arquitectura y decisiones</span>
            <span aria-hidden="true">→</span>
          </div>
        </article>
      `
      )
      .join("");

    container.querySelectorAll("[data-case-index]").forEach((card) => {
      const open = () => {
        const idx = Number(card.getAttribute("data-case-index"));
        openCaseModal(list[idx]);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // Modal de detalle de Caso de Estudio
  function openCaseModal(item) {
    if (!item) return;
    const modal = $("#case-modal");
    const details = item.details || {};

    $("#modal-meta").textContent = [item.tag, item.period].filter(Boolean).join(" · ");
    $("#modal-title").textContent = item.title || "";
    $("#modal-context").textContent = item.companyContext || "";

    const blocks = [];

    if (details.problem) {
      blocks.push(`
        <div class="detail-block">
          <h4>Problema / Contexto</h4>
          <p>${escapeHtml(details.problem)}</p>
        </div>
      `);
    }

    if (details.solution) {
      blocks.push(`
        <div class="detail-block">
          <h4>Solución implementada</h4>
          <p>${escapeHtml(details.solution)}</p>
        </div>
      `);
    }

    if (Array.isArray(details.architectureFlow) && details.architectureFlow.length) {
      const nodes = details.architectureFlow
        .map(
          (node, idx) => `
          <div class="arch-node">
            <span class="arch-node-label">${escapeHtml(node.label)}</span>
            ${node.detail ? `<span class="arch-node-detail">${escapeHtml(node.detail)}</span>` : ""}
          </div>
          ${idx < details.architectureFlow.length - 1 ? '<span class="arch-arrow" aria-hidden="true">→</span>' : ""}
        `
        )
        .join("");

      blocks.push(`
        <div class="detail-block">
          <h4>Flujo de arquitectura</h4>
          <div class="arch-flow">${nodes}</div>
        </div>
      `);
    }

    if (Array.isArray(details.decisions) && details.decisions.length) {
      blocks.push(`
        <div class="detail-block">
          <h4>Decisiones técnicas y trade-offs</h4>
          <ul>${details.decisions.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
        </div>
      `);
    }

    if (Array.isArray(details.impact) && details.impact.length) {
      blocks.push(`
        <div class="detail-block">
          <h4>Impacto y resultados</h4>
          <ul>${details.impact.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
        </div>
      `);
    }

    if (Array.isArray(item.stack) && item.stack.length) {
      blocks.push(`
        <div class="detail-block">
          <h4>Tecnologías utilizadas</h4>
          <div class="tags">${renderTags(item.stack)}</div>
        </div>
      `);
    }

    $("#modal-body").innerHTML = blocks.join("");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  }

  function closeCaseModal() {
    const modal = $("#case-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  // --------------------------------------------------------------------------
  // 3. RENDERIZAR PROYECTOS PÚBLICOS
  // --------------------------------------------------------------------------
  function renderPublicProjects() {
    const list = data.publicProjects || [];
    const section = $("#proyectos");
    const navLink = $("#nav-proyectos");

    if (!list.length) {
      section.hidden = true;
      if (navLink) navLink.hidden = true;
      return;
    }

    $("#public-projects-grid").innerHTML = list
      .map((proj) => {
        const repoHref = safeUrl(proj.repoUrl);
        const demoHref = safeUrl(proj.demoUrl);

        return `
          <article class="card">
            <div class="card-top">
              <span class="card-tag mono">Repositorio público</span>
              ${proj.status ? `<span class="status-badge">${escapeHtml(proj.status)}</span>` : ""}
            </div>
            <h3 class="card-title">${escapeHtml(proj.title)}</h3>
            <p class="card-summary">${escapeHtml(proj.summary)}</p>
            ${
              Array.isArray(proj.features) && proj.features.length
                ? `<ul class="project-features">${proj.features
                    .map((f) => `<li>${escapeHtml(f)}</li>`)
                    .join("")}</ul>`
                : ""
            }
            <div class="tags">${renderTags(proj.stack)}</div>
            ${
              repoHref || demoHref
                ? `<div class="project-links">
                    ${
                      repoHref
                        ? `<a href="${escapeHtml(repoHref)}" class="btn" target="_blank" rel="noopener noreferrer">Ver código ↗</a>`
                        : ""
                    }
                    ${
                      demoHref
                        ? `<a href="${escapeHtml(demoHref)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">Docs / Demo ↗</a>`
                        : ""
                    }
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // 4. RENDERIZAR EXPERIENCIA
  // --------------------------------------------------------------------------
  function renderExperience() {
    const list = data.experience || [];
    const container = $("#experience-list");

    if (!list.length) {
      $("#experiencia").hidden = true;
      return;
    }

    container.innerHTML = list
      .map(
        (exp) => `
        <article class="exp-card">
          <div class="exp-header">
            <h3 class="exp-role">
              ${escapeHtml(exp.role)}
              <span class="exp-company">· ${escapeHtml(exp.company)}</span>
            </h3>
            <span class="exp-meta mono">${escapeHtml(exp.period)}${
          exp.location ? ` · ${escapeHtml(exp.location)}` : ""
        }</span>
          </div>
          ${exp.summary ? `<p class="exp-summary">${escapeHtml(exp.summary)}</p>` : ""}
          ${
            Array.isArray(exp.achievements) && exp.achievements.length
              ? `<ul class="exp-list">${exp.achievements
                  .map((a) => `<li>${escapeHtml(a)}</li>`)
                  .join("")}</ul>`
              : ""
          }
          <div class="tags">${renderTags(exp.stack)}</div>
        </article>
      `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // 5. RENDERIZAR STACK TÉCNICO
  // --------------------------------------------------------------------------
  function renderSkills() {
    const list = data.skills || [];
    const container = $("#skills-grid");

    if (!list.length) {
      $("#stack").hidden = true;
      return;
    }

    container.innerHTML = list
      .map(
        (group) => `
        <div class="skill-card">
          <h3 class="skill-category">${escapeHtml(group.category)}</h3>
          <div class="tags">${renderTags(group.items)}</div>
        </div>
      `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // 6. CONTACTO Y FOOTER
  // --------------------------------------------------------------------------
  function renderContactAndFooter() {
    const p = data.profile || {};
    const actions = [];

    if (p.email) {
      actions.push(
        `<a href="mailto:${escapeHtml(p.email)}" class="btn btn-primary">Enviar correo</a>`
      );
      actions.push(
        `<button type="button" class="btn" data-copy-email="${escapeHtml(p.email)}">${escapeHtml(p.email)} (Copiar)</button>`
      );
    }

    const cvHref = safeUrl(p.cvUrl);
    if (cvHref) {
      actions.push(
        `<a href="${escapeHtml(cvHref)}" class="btn" target="_blank" rel="noopener noreferrer">CV en PDF ↗</a>`
      );
    }

    (p.socials || []).forEach((social) => {
      const href = safeUrl(social.url);
      if (!href) return;
      actions.push(
        `<a href="${escapeHtml(href)}" class="btn btn-ghost" target="_blank" rel="noopener noreferrer">${escapeHtml(social.name)} ↗</a>`
      );
    });

    $("#contact-actions").innerHTML = actions.join("");

    const year = new Date().getFullYear();
    $("#footer-copy").textContent = `© ${year} ${p.name || "Portafolio"}.`;
    $("#footer-note").textContent = data.footerNote || "";
  }

  // --------------------------------------------------------------------------
  // 7. TEMA CLARO / OSCURO + INTERACCIONES
  // --------------------------------------------------------------------------
  function initTheme() {
    const saved = localStorage.getItem("portfolio-theme");
    const initial = saved === "light" || saved === "dark" ? saved : "dark";
    applyTheme(initial);

    $("#theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = $("#theme-icon");
    if (icon) {
      icon.textContent = theme === "dark" ? "☀" : "☾";
    }
  }

  function initEvents() {
    // Copiar correo (delegación para Hero y Contacto)
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy-email]");
      if (btn) {
        copyEmail(btn.getAttribute("data-copy-email"));
      }
    });

    // Cerrar modal
    $("#modal-close").addEventListener("click", closeCaseModal);
    $("#case-modal").addEventListener("click", (e) => {
      if (e.target.id === "case-modal") closeCaseModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCaseModal();
    });

    // Menú móvil
    const menuBtn = $("#mobile-menu-toggle");
    const nav = $("#site-nav");
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Ajusta los índices visibles (01, 02, 03...) si alguna sección se oculta
  function renumberVisibleSections() {
    let counter = 1;
    document.querySelectorAll("main > section").forEach((section) => {
      if (section.hidden) return;
      const badge = section.querySelector(".section-index");
      if (!badge) return;
      const label = badge.textContent.replace(/^\d+\s*\/\/\s*/, "");
      badge.textContent = `${String(counter).padStart(2, "0")} // ${label}`;
      counter += 1;
    });
  }

  // Inicializar todo
  renderProfile();
  renderCaseStudies();
  renderPublicProjects();
  renderExperience();
  renderSkills();
  renderContactAndFooter();
  renumberVisibleSections();
  initTheme();
  initEvents();
})();
