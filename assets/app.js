const CONFIG_BASE = "config/";
const PAGE_FILES = {
  home: "home.json", about: "about.json", projects: "projects.json",
  staff: "staff.json", partnership: "partnership.json", archives: "archives.json",
  "job-list": "job-list.json", services: "services.json", contact: "contact.json"
};
const NAV = [
  ["Home","index.html","home"],["About","about.html","about"],
  ["Projects","projects.html","projects"],["Staff","staff.html","staff"],
  ["Partnership","partnership.html","partnership"],["Archives","archives.html","archives"],
  ["Job List","job-list.html","job-list"],["Services","services.html","services"],
  ["Contact","contact.html","contact"]
];
const $ = (s, p=document) => p.querySelector(s);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl = value => {
  const s = String(value || "").trim();
  if (/^(https?:\/\/|mailto:|tel:|assets\/|\.\/|\/)/i.test(s) || /^[a-z0-9._-]+\.html(?:#.*)?$/i.test(s)) return esc(s);
  return "#";
};
async function loadJSON(file) {
  const response = await fetch(CONFIG_BASE + file, {cache:"no-store"});
  if (!response.ok) throw new Error(`Tidak dapat memuat ${file} (${response.status})`);
  return response.json();
}
function header(global, active) {
  const logo = safeUrl(global.logo || "assets/logo.svg");
  $("#site-header").innerHTML = `
    <header class="site-header"><div class="nav-wrap">
      <a class="brand" href="index.html"><img src="${logo}" alt="DCE logo"><span>${esc(global.companyName || "DELUXE CORP EMPIRE")}<small>EST. IN EXCELLENCE</small></span></a>
      <button class="menu-btn" aria-label="Open navigation" aria-expanded="false">☰</button>
      <nav class="navlinks">${NAV.map(([label,url,key])=>`<a class="${active===key?"active":""}" href="${url}">${label}</a>`).join("")}</nav>
    </div></header>`;
  const btn = $(".menu-btn"), nav = $(".navlinks");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "✕" : "☰";
  });
}
function footer(global) {
  const year = new Date().getFullYear();
  $("#site-footer").innerHTML = `<footer class="footer"><div class="wrap footer-inner">
    <div><strong>${esc(global.companyName || "DELUXE CORP EMPIRE")}</strong><p>${esc(global.tagline || "")}</p></div>
    <div class="footer-links"><a href="${safeUrl(global.contact?.discord)}" target="_blank" rel="noopener">Discord</a><a href="tel:${esc((global.contact?.phone||"").replace(/[^\d+]/g,""))}">Phone</a></div>
    <small>© ${year} ${esc(global.companyName || "Deluxe Corp Empire")}. All rights reserved.</small>
  </div></footer>`;
}
function pageHero(data) {
  return `<section class="page-hero wrap reveal"><span class="eyebrow">${esc(data.eyebrow||"DELUXE CORP EMPIRE")}</span><h1>${esc(data.title||"")}</h1>${data.description?`<p>${esc(data.description)}</p>`:""}</section>`;
}
function renderHome(d, g) {
  return `<section class="hero wrap"><div class="hero-content reveal"><span class="eyebrow">${esc(d.eyebrow||"WELCOME")}</span><h1>${d.headline||"A LEGACY BUILT ON<br>VISION & EXCELLENCE."}</h1><p>${esc(d.description||"")}</p><div class="hero-actions"><a class="btn gold" href="${safeUrl(d.primaryButton?.url||"about.html")}">${esc(d.primaryButton?.label||"Discover")}</a><a class="btn outline" href="${safeUrl(d.secondaryButton?.url||"projects.html")}">${esc(d.secondaryButton?.label||"Projects")}</a></div></div><div class="hero-visual reveal"><div class="hero-emblem"><img src="${safeUrl(g.logo||"assets/logo.svg")}" alt="DCE"></div><span>EXCELLENCE • INTEGRITY • LEGACY</span></div></section>
  <section class="wrap stats">${(d.stats||[]).map(x=>`<div class="stat reveal"><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></div>`).join("")}</section>
  <section class="section wrap reveal"><span class="eyebrow">OUR STANDARD</span><h2>Built with purpose.<br><em>Driven by vision.</em></h2><p class="section-copy">Discover our company, people, projects, and services.</p><a class="text-link" href="about.html">EXPLORE OUR STORY ↗</a></section>`;
}
function renderAbout(d) {
  return `${pageHero(d)}<section class="section wrap two-col reveal"><div><span class="eyebrow">OUR STORY</span><h2>Purpose creates<br><em>lasting impact.</em></h2></div><p>${esc(d.description||"")}</p></section><section class="section wrap reveal"><span class="eyebrow">OUR DIRECTION</span><div class="info-grid"><article class="info-card"><h3>Our Vision</h3><p>${esc(d.vision||"")}</p></article><article class="info-card"><h3>Our Mission</h3><ul>${(d.mission||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></article></div></section>`;
}
function statusClass(s){return /complete|open/i.test(s||"")?"good":/ongoing/i.test(s||"")?"warm":"";}
function renderProjects(d) {
  return `${pageHero(d)}<section class="section wrap"><div class="project-list">${(d.items||[]).map((x,i)=>`<article class="project-row reveal"><span class="project-no">${String(i+1).padStart(2,"0")}</span><div class="project-main"><span class="eyebrow">${esc(x.category||"PROJECT")}</span><h2>${esc(x.name)}</h2><p>${esc(x.description)}</p></div><span class="status ${statusClass(x.status)}">${esc(x.status||"In progress")}</span></article>`).join("")}</div></section>`;
}
function renderStaff(d) {
  const levels = d.structure||[];
  return `${pageHero(d)}<section class="section wrap reveal"><span class="eyebrow">ORGANIZATION STRUCTURE</span><div class="org-chart">${levels.map((x,i)=>`<div class="org-level level-${Math.min(Number(x.level)||0,4)}"><div class="org-node"><strong>${esc(x.title)}</strong>${x.name?`<small>${esc(x.name)}</small>`:""}</div></div>`).join("")}</div></section><section class="section wrap"><span class="eyebrow">THE PEOPLE</span><h2>Meet our <em>staff.</em></h2><div class="card-grid">${(d.members||[]).map(x=>`<article class="person-card reveal"><div class="person-photo">${x.image?`<img src="${safeUrl(x.image)}" alt="${esc(x.name)}" loading="lazy" onerror="this.style.display='none'">`:""}</div><div class="card-body"><span class="eyebrow">${esc(x.role)}</span><h3>${esc(x.name)}</h3><p>${esc(x.description||"")}</p></div></article>`).join("")}</div></section>`;
}
function renderPhotoCards(d, kind) {
  return `${pageHero(d)}<section class="section wrap"><div class="card-grid">${(d.items||[]).map(x=>`<article class="photo-card reveal"><div class="photo-frame">${x.image?`<img src="${safeUrl(x.image)}" alt="${esc(x.title||x.name)}" loading="lazy" onerror="this.style.display='none'">`:""}</div><div class="card-body"><span class="eyebrow">${esc(x.type||x.date||kind)}</span><h3>${esc(x.title||x.name)}</h3><p>${esc(x.description||"")}</p></div></article>`).join("")}</div></section>`;
}
function renderJobs(d) {
  return `${pageHero(d)}<section class="section wrap"><div class="job-list">${(d.items||[]).map(x=>`<article class="job-row reveal"><div><span class="eyebrow">${esc(x.department||"OPPORTUNITY")}</span><h3>${esc(x.role)}</h3><p>${esc(x.description||"")}</p></div><div class="job-meta"><span>${esc(x.type||"")}</span><b class="status ${statusClass(x.status)}">${esc(x.status||"")}</b></div></article>`).join("")}</div></section>`;
}
function renderContact(d,g) {
  const discord = g.contact?.discord || "#", phone = g.contact?.phone || "";
  return `${pageHero(d)}<section class="section wrap contact-grid"><a class="contact-card reveal" href="${safeUrl(discord)}" target="_blank" rel="noopener"><span class="eyebrow">OFFICIAL COMMUNITY</span><h2>Discord ↗</h2><p>${esc(d.discordLabel||"Join our Discord")}</p></a><a class="contact-card reveal" href="tel:${esc(phone.replace(/[^\d+]/g,""))}"><span class="eyebrow">DIRECT CONTACT</span><h2>Phone ↗</h2><p>${esc(phone||d.phoneLabel||"Phone contact")}</p></a></section>`;
}
async function init() {
  const page = document.body.dataset.page || "home";
  try {
    const [global, data] = await Promise.all([loadJSON("global.json"), loadJSON(PAGE_FILES[page] || "home.json")]);
    header(global,page); footer(global);
    const renderers = {home:renderHome,about:renderAbout,projects:renderProjects,staff:renderStaff,partnership:d=>renderPhotoCards(d,"PARTNERSHIP"),archives:d=>renderPhotoCards(d,"ARCHIVE"),"job-list":renderJobs,services:d=>renderPhotoCards(d,"SERVICE"),contact:renderContact};
    $("#app").innerHTML = (renderers[page] || renderHome)(data,global);
    const observer = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.08});
    document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
  } catch (error) {
    $("#app").innerHTML = `<section class="wrap error"><h1>Website configuration error</h1><p>${esc(error.message)}</p><p>Pastikan folder <code>config</code> dan semua file JSON tersedia sesuai struktur.</p></section>`;
  }
}
document.addEventListener("DOMContentLoaded",init);
