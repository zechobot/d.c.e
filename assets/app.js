
(() => {
  "use strict";

  const cfg = window.SITE_CONFIG || {};

  const company = cfg.company || {};
  const links = cfg.links || {};
  const theme = cfg.theme || {};

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);

  const setText = (selector, value) => {
    $$(selector).forEach(el => {
      el.textContent = value ?? "";
    });
  };

  // COMPANY IDENTITY
  setText("[data-company-name]", company.name || "DELUXE CORP");
  setText("[data-company-suffix]", company.suffix || "EMPIRE");
  setText("[data-tagline]", company.tagline || "");
  setText("[data-description]", company.description || "");
  setText("[data-founded]", company.founded || "");
  setText("[data-location]", company.location || "");

  // THEME
  if (theme.gold) {
    document.documentElement.style.setProperty("--gold", theme.gold);
  }

  if (theme.goldLight) {
    document.documentElement.style.setProperty(
      "--gold-light",
      theme.goldLight
    );
  }

  if (theme.background) {
    document.documentElement.style.setProperty(
      "--background",
      theme.background
    );
  }

  if (theme.surface) {
    document.documentElement.style.setProperty(
      "--surface",
      theme.surface
    );
  }

  // CONTACT
  const discord = links.discord || "#";
  const phone = links.phone || "";

  $$("[data-discord]").forEach(el => {
    el.href = discord;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  $$("[data-phone]").forEach(el => {
    el.textContent = phone || "Not configured";
  });

  $$("[data-phone-link]").forEach(el => {
    el.href = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "#";
  });

  // NAVIGATION
  const navItems = [
    ["Home", "index.html"],
    ["About", "about.html"],
    ["Departments", "departments.html"],
    ["Our Team", "team.html"],
    ["Projects", "projects.html"],
    ["Contact", "contact.html"]
  ];

  const currentPage = location.pathname.split("/").pop() || "index.html";

  $$("[data-navigation]").forEach(nav => {
    nav.innerHTML = navItems.map(([name, url]) => `
      <a href="${url}"
         class="nav-link ${currentPage === url ? "active" : ""}">
        ${escapeHTML(name)}
      </a>
    `).join("");
  });

  // STATISTICS
  const statsContainer = $("[data-stats]");

  if (statsContainer && Array.isArray(cfg.stats)) {
    statsContainer.innerHTML = cfg.stats.map(item => `
      <div class="stat-card reveal">
        <span class="stat-number">${escapeHTML(item.value)}</span>
        <span class="stat-label">${escapeHTML(item.label)}</span>
      </div>
    `).join("");
  }

  // DEPARTMENTS
  const departmentsContainer = $("[data-departments]");

  if (departmentsContainer && Array.isArray(cfg.departments)) {
    departmentsContainer.innerHTML = cfg.departments.map((item, index) => `
      <article class="department-card reveal">
        <span class="card-number">0${index + 1}</span>
        <h3>${escapeHTML(item.name || item)}</h3>
        <p>${escapeHTML(item.description || "Part of Deluxe Corp Empire.")}</p>
      </article>
    `).join("");
  }

  const departmentList = $("[data-department-list]");

  if (departmentList && Array.isArray(cfg.departments)) {
    departmentList.innerHTML = cfg.departments.map(item => `
      <div class="department-list-item">
        <span>${escapeHTML(item.name || item)}</span>
        <span class="list-arrow">↗</span>
      </div>
    `).join("");
  }

  // TEAM
  const teamContainer = $("[data-team]");

  if (teamContainer && Array.isArray(cfg.team)) {
    teamContainer.innerHTML = cfg.team.map((member, index) => `
      <article class="team-card reveal">
        <div class="team-avatar">
          ${escapeHTML(member.initials || String(index + 1).padStart(2, "0"))}
        </div>
        <h3>${escapeHTML(member.name || "Position Available")}</h3>
        <p>${escapeHTML(member.role || member.position || "")}</p>
      </article>
    `).join("");
  }

  // PROJECTS
  const projectsContainer = $("[data-projects]");

  if (projectsContainer && Array.isArray(cfg.projects)) {
    projectsContainer.innerHTML = cfg.projects.map((project, index) => `
      <article class="project-card reveal">
        <div class="project-number">
          PROJECT / ${String(index + 1).padStart(2, "0")}
        </div>
        <h3>${escapeHTML(project.name || project)}</h3>
        <p>${escapeHTML(project.description || "")}</p>
        <span class="project-status">
          ${escapeHTML(project.status || "ACTIVE")}
        </span>
      </article>
    `).join("");
  }

  // MOBILE MENU
  const menuButton = $("[data-menu-toggle]");
  const navigation = $("[data-navigation]");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      navigation.classList.toggle("open");
      menuButton.classList.toggle("active");
    });

    $$(".nav-link", navigation).forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.classList.remove("active");
      });
    });
  }

  // SCROLL REVEAL
  const revealElements = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add("visible"));
  }

  // FOOTER YEAR
  setText("[data-year]", new Date().getFullYear());

  // PAGE LOADED
  document.documentElement.classList.add("site-ready");

})();
