// Helper: escape HTML so special characters in data.js never break markup
const esc = (str = "") =>
  String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));

const d = PORTFOLIO_DATA;

// ---------- 1. Identity, Hero & Footer ----------
document.title = `${d.name} | AI & Full-Stack Portfolio`;
document.getElementById("nav-brand").textContent = d.brandText;
document.getElementById("hero-status").textContent = d.status;
document.getElementById("hero-name").textContent = d.name;
document.getElementById("hero-tagline").textContent = d.tagline;
document.getElementById("profile-card-name").textContent = d.name;
document.getElementById("profile-card-sub").textContent = d.cardSubtitle;
document.getElementById("footer-name").textContent = d.name;
document.getElementById("footer-year").textContent = new Date().getFullYear();

// Avatar (renders assets/profile.jpg if present, smoothly falls back to glowing initials)
const avatarContainer = document.getElementById("avatar-container");
const renderInitialsAvatar = () => {
  avatarContainer.innerHTML = `<div class="avatar-inner"><span>${esc(d.initials)}</span></div>`;
};

if (d.photoUrl) {
  avatarContainer.innerHTML = `<div class="avatar-inner"><img src="${esc(d.photoUrl)}" alt="${esc(d.name)}" /></div>`;
  const avatarImg = avatarContainer.querySelector("img");
  avatarImg.addEventListener("error", renderInitialsAvatar, { once: true });
} else {
  renderInitialsAvatar();
}

// Hero highlight rows
document.getElementById("hero-highlights").innerHTML = d.heroHighlights
  .map(
    (item) => `
    <div class="highlight-row">
      <span class="highlight-label">${esc(item.label)}</span>
      <span class="highlight-value">${esc(item.value)}</span>
    </div>`
  )
  .join("");

// Resume buttons (hidden automatically until resumeUrl is provided)
const resumeBtn = document.getElementById("resume-btn");
const previewResumeBtn = document.getElementById("preview-resume-btn");
if (d.resumeUrl) {
  resumeBtn.href = d.resumeUrl;
} else {
  resumeBtn.style.display = "none";
  if (previewResumeBtn) previewResumeBtn.style.display = "none";
}

// Hero social pills
const socialEntries = [
  ["GitHub ↗", d.socials.github],
  ["LinkedIn ↗", d.socials.linkedin],
  ["LeetCode ↗", d.socials.leetcode],
  ["Email", d.email ? `mailto:${d.email}` : ""]
].filter(([, url]) => Boolean(url));

document.getElementById("hero-socials").innerHTML = socialEntries
  .map(
    ([label, url]) =>
      `<a class="social-pill" href="${esc(url)}" ${
        url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""
      }>${esc(label)}</a>`
  )
  .join("");

// ---------- 2. Stats ----------
document.getElementById("stats-grid").innerHTML = d.stats
  .map(
    (s) => `
    <div class="glass-card stat-card spotlight">
      <div class="stat-value">${esc(s.value)}</div>
      <div class="stat-label">${esc(s.label)}</div>
    </div>`
  )
  .join("");

// ---------- 3. About & Interactive CLI Terminal ----------
document.getElementById("about-bio").innerHTML = d.bioParagraphs
  .map((p) => `<p>${esc(p)}</p>`)
  .join("");

const terminalOutput = document.getElementById("terminal-output");
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");

const terminalCommands = {
  help: () => "Available commands: whoami, skills, projects, certs, contact, clear",
  whoami: () =>
    `${d.name}\nB.Tech CSE (Artificial Intelligence) • 2023–2027\nGL Bajaj Institute of Technology & Management (AKTU)\nCGPA: 8.6 / 10 | ${d.location}`,
  skills: () => d.skills.map((s) => `${s.category}: ${s.items.join(", ")}`).join("\n"),
  projects: () => d.projects.map((p, i) => `${i + 1}. ${p.title} [${p.category}]`).join("\n"),
  certs: () => d.certifications.map((c) => `• ${c.title} — ${c.issuer}`).join("\n"),
  contact: () =>
    `Email: ${d.email}\nGitHub: ${d.socials.github}\nLinkedIn: ${d.socials.linkedin}\nLeetCode: ${d.socials.leetcode}`
};

function runTerminalCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  if (cmd === "clear") {
    terminalOutput.innerHTML = "";
    return;
  }
  const cmdEl = document.createElement("div");
  cmdEl.className = "term-cmd";
  cmdEl.textContent = `$ ${cmd}`;

  const resEl = document.createElement("div");
  resEl.className = "term-res";
  resEl.textContent = terminalCommands[cmd]
    ? terminalCommands[cmd]()
    : `Command not found: "${cmd}". Try "help".`;

  terminalOutput.append(cmdEl, resEl);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

runTerminalCommand("whoami");

document.querySelectorAll(".terminal-chips button").forEach((btn) => {
  btn.addEventListener("click", () => runTerminalCommand(btn.dataset.cmd));
});

terminalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runTerminalCommand(terminalInput.value);
  terminalInput.value = "";
});

// ---------- 4. Education & Coursework ----------
document.getElementById("education-list").innerHTML = d.education
  .map(
    (edu) => `
    <article class="glass-card edu-card spotlight reveal">
      <div>
        <h3>${esc(edu.degree)}</h3>
        <p class="edu-meta">${esc(edu.institution)}${edu.location ? ` • ${esc(edu.location)}` : ""}</p>
        ${edu.university ? `<p class="edu-univ">${esc(edu.university)}</p>` : ""}
        <p class="edu-details">${esc(edu.details)}</p>
      </div>
      <div class="edu-right">
        <span class="badge-score">${esc(edu.score)}</span>
        <span class="edu-duration">${esc(edu.duration)}</span>
      </div>
    </article>`
  )
  .join("");

document.getElementById("coursework-chips").innerHTML = d.coursework
  .map((course) => `<span class="chip">${esc(course)}</span>`)
  .join("");

// ---------- 5. Skills ----------
document.getElementById("skills-grid").innerHTML = d.skills
  .map(
    (group) => `
    <div class="glass-card skill-card spotlight reveal">
      <h3>${esc(group.category)}</h3>
      <div class="chip-grid">
        ${group.items.map((item) => `<span class="chip">${esc(item)}</span>`).join("")}
      </div>
    </div>`
  )
  .join("");

// ---------- 6. Projects + Category Filters ----------
const categories = ["All", ...new Set(d.projects.map((p) => p.category))];
const filterBar = document.getElementById("project-filters");
const projectsGrid = document.getElementById("projects-grid");

function renderProjects(filter = "All") {
  const list = filter === "All" ? d.projects : d.projects.filter((p) => p.category === filter);
  projectsGrid.innerHTML = list
    .map((p) => {
      const idx = d.projects.indexOf(p);
      const isFeatured = Boolean(p.featured && filter === "All");
      return `
      <article class="glass-card project-card spotlight ${isFeatured ? "featured" : ""}">
        <div class="project-top">
          <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
            ${isFeatured ? '<span class="featured-badge">Flagship</span>' : ""}
            <span class="project-cat">${esc(p.category)}</span>
          </div>
          ${p.metric ? `<span class="project-metric">${esc(p.metric)}</span>` : ""}
        </div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <div class="tag-row">
          ${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
        </div>
        <div class="project-links">
          ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>` : ""}
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ""}
          <button type="button" class="project-detail-btn" data-project-idx="${idx}">Details →</button>
        </div>
      </article>`;
    })
    .join("");
}

filterBar.innerHTML = categories
  .map(
    (cat, i) =>
      `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${esc(cat)}" role="tab">${esc(cat)}</button>`
  )
  .join("");

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

renderProjects("All");

// ---------- 7. Certifications & Leadership ----------
document.getElementById("cert-list").innerHTML = d.certifications
  .map(
    (c) => `
    <article class="glass-card cert-card spotlight reveal">
      <div>
        <h4>${esc(c.title)}</h4>
        <p class="cert-issuer">${esc(c.issuer)}</p>
        <p class="cert-date">${esc(c.date)}</p>
        ${c.credentialId ? `<p class="cert-id">ID: ${esc(c.credentialId)}</p>` : ""}
      </div>
      <div class="cert-actions">
        ${
          c.link
            ? `<a class="social-pill" href="${esc(c.link)}" target="_blank" rel="noopener noreferrer">Verify ↗</a>`
            : ""
        }
        ${
          c.credentialId
            ? `<button class="copy-btn" data-copy="${esc(c.credentialId)}">Copy ID</button>`
            : ""
        }
      </div>
    </article>`
  )
  .join("");

document.getElementById("experience-list").innerHTML = d.experience
  .map(
    (exp) => `
    <article class="glass-card timeline-item spotlight reveal">
      <h4>${esc(exp.role)}</h4>
      <div class="timeline-org">${esc(exp.organization)}</div>
      <div class="timeline-date">${esc(exp.duration)}</div>
      <ul>${exp.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
    </article>`
  )
  .join("");

// ---------- 8. Contact Cards & Copy-to-Clipboard ----------
const contactItems = [
  { label: "Email", value: d.email, href: `mailto:${d.email}`, copy: true },
  ...(d.showPhone && d.phone
    ? [{ label: "Phone", value: d.phone, href: `tel:${d.phone.replace(/\s+/g, "")}`, copy: true }]
    : []),
  { label: "GitHub", value: "github.com/Arman6394", href: d.socials.github, external: true },
  { label: "LinkedIn", value: "linkedin.com/in/armankhan2406", href: d.socials.linkedin, external: true },
  { label: "LeetCode", value: "leetcode.com/u/ArmanKhan111104", href: d.socials.leetcode, external: true },
  { label: "Location", value: d.location }
].filter((item) => Boolean(item.value));

document.getElementById("contact-cards").innerHTML = contactItems
  .map(
    (item) => `
    <div class="glass-card contact-card spotlight">
      <div>
        <div class="contact-label">${esc(item.label)}</div>
        ${
          item.href
            ? `<a class="contact-value" href="${esc(item.href)}" ${
                item.external ? 'target="_blank" rel="noopener noreferrer"' : ""
              }>${esc(item.value)}</a>`
            : `<div class="contact-value">${esc(item.value)}</div>`
        }
      </div>
      ${item.copy ? `<button class="copy-btn" data-copy="${esc(item.value)}">Copy</button>` : ""}
    </div>`
  )
  .join("");

const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Unified copy handler for Email and Credential IDs
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".copy-btn");
  if (!btn) return;
  try {
    await navigator.clipboard.writeText(btn.dataset.copy);
    showToast(`Copied: ${btn.dataset.copy}`);
  } catch {
    showToast("Copy unavailable — please select text manually");
  }
});

// Contact form → sends directly via Formspree if configured, else opens prefilled mailto
const contactForm = document.getElementById("contact-form");
const formNote = contactForm.querySelector(".form-note");
if (d.formspreeEndpoint && formNote) {
  formNote.textContent = "Messages are delivered straight to my inbox.";
}

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const sender = document.getElementById("sender-name").value.trim();
  const email = document.getElementById("sender-email").value.trim();
  const msg = document.getElementById("sender-message").value.trim();

  if (d.formspreeEndpoint) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    try {
      const res = await fetch(d.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: sender, email, message: msg })
      });
      if (res.ok) {
        contactForm.reset();
        showToast("Message sent! Thanks for reaching out.");
      } else {
        showToast("Could not send right now — please email directly.");
      }
    } catch {
      showToast("Network error — please email directly.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
    return;
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${sender}`);
  const body = encodeURIComponent(`${msg}\n\nFrom: ${sender} (${email})`);
  window.location.href = `mailto:${d.email}?subject=${subject}&body=${body}`;
  showToast("Opening your email client...");
});

// ---------- 9. Interactive Spotlight Hover Effect ----------
document.addEventListener("mousemove", (e) => {
  const card = e.target.closest(".spotlight");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  card.style.setProperty("--my", `${e.clientY - rect.top}px`);
});

// ---------- 10. Typing Animation ----------
const typedEl = document.getElementById("typed-role");
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
  const current = d.roles[roleIdx];
  typedEl.textContent = current.slice(0, charIdx);

  if (!deleting && charIdx < current.length) {
    charIdx++;
    setTimeout(typeLoop, 52);
  } else if (!deleting && charIdx === current.length) {
    deleting = true;
    setTimeout(typeLoop, 1550);
  } else if (deleting && charIdx > 0) {
    charIdx--;
    setTimeout(typeLoop, 28);
  } else {
    deleting = false;
    roleIdx = (roleIdx + 1) % d.roles.length;
    setTimeout(typeLoop, 320);
  }
}
typeLoop();

// ---------- 11. Theme Toggle (Default: Dark) ----------
const root = document.documentElement;
const themeIcon = document.getElementById("theme-icon");
const savedTheme = localStorage.getItem("theme") || "dark";
root.setAttribute("data-theme", savedTheme);
themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
});

// ---------- 12. Mobile Menu & Active Scroll Spy ----------
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const sectionEls = document.querySelectorAll("main section[id]");
const spyLinks = document.querySelectorAll(".nav-links a");

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        spyLinks.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
        );
      }
    });
  },
  { rootMargin: "-38% 0px -52% 0px" }
);
sectionEls.forEach((sec) => spyObserver.observe(sec));

// ---------- 13. Scroll Reveal ----------
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ---------- 14. Neural-Network Particle Canvas ----------
const canvas = document.getElementById("neural-bg");
const ctx = canvas.getContext("2d");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let width, height, particles = [];
const mouse = { x: null, y: null };

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  const count = Math.min(72, Math.floor((width * height) / 21000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.42,
    vy: (Math.random() - 0.5) * 0.42,
    r: Math.random() * 1.8 + 1
  }));
}

window.addEventListener("resize", resize);
window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener("mouseout", () => { mouse.x = null; mouse.y = null; });
resize();

function drawNetwork() {
  ctx.clearRect(0, 0, width, height);
  const isLight = root.getAttribute("data-theme") === "light";
  const nodeColor = isLight ? "rgba(79, 70, 229, 0.35)" : "rgba(34, 211, 238, 0.55)";

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    if (!prefersReduced) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = nodeColor;
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dist = Math.hypot(p.x - q.x, p.y - q.y);
      if (dist < 130) {
        const alpha = (1 - dist / 130) * (isLight ? 0.14 : 0.22);
        ctx.strokeStyle = isLight
          ? `rgba(79, 70, 229, ${alpha})`
          : `rgba(129, 140, 248, ${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }

    if (mouse.x !== null) {
      const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (mDist < 145) {
        ctx.strokeStyle = isLight
          ? `rgba(2, 132, 199, ${(1 - mDist / 145) * 0.25})`
          : `rgba(34, 211, 238, ${(1 - mDist / 145) * 0.45})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }
  if (!prefersReduced) requestAnimationFrame(drawNetwork);
}
drawNetwork();

// ---------- 15. Scroll Progress Bar ----------
const progressBar = document.getElementById("scroll-progress");
window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  },
  { passive: true }
);

// ---------- 16. Modal Helpers (Project Details & Resume Preview) ----------
function openModal(modal) {
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  document.querySelectorAll(".modal-overlay").forEach((m) => { m.hidden = true; });
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-overlay")) {
    closeAllModals();
  }
});

// Project Details Modal
const projectModal = document.getElementById("project-modal");
projectsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".project-detail-btn");
  if (!btn) return;
  const p = d.projects[Number(btn.dataset.projectIdx)];
  if (!p) return;

  document.getElementById("pm-category").textContent = p.category;
  document.getElementById("pm-metric").textContent = p.metric || "";
  document.getElementById("pm-title").textContent = p.title;
  document.getElementById("pm-desc").textContent = p.description;

  const benchEl = document.getElementById("pm-benchmarks");
  if (Array.isArray(p.benchmarks) && p.benchmarks.length) {
    benchEl.hidden = false;
    benchEl.innerHTML = p.benchmarks
      .map(
        (b) => `
        <div class="pm-bench-card">
          <div class="pm-bench-val">${esc(b.value)}</div>
          <div class="pm-bench-lbl">${esc(b.label)}</div>
        </div>`
      )
      .join("");
  } else {
    benchEl.hidden = true;
    benchEl.innerHTML = "";
  }

  document.getElementById("pm-highlights").innerHTML = (p.highlights || [p.description])
    .map((h) => `<li>${esc(h)}</li>`)
    .join("");

  const noteEl = document.getElementById("pm-note");
  if (p.note) {
    noteEl.hidden = false;
    noteEl.textContent = p.note;
  } else {
    noteEl.hidden = true;
    noteEl.textContent = "";
  }

  document.getElementById("pm-tech").innerHTML = p.tech
    .map((t) => `<span class="tag">${esc(t)}</span>`)
    .join("");
  document.getElementById("pm-links").innerHTML = [
    p.github
      ? `<a class="btn btn-primary btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">View Source Code ↗</a>`
      : "",
    p.demo
      ? `<a class="btn btn-secondary btn-sm" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>`
      : ""
  ].join("");

  openModal(projectModal);
});

// Resume Preview Modal
const resumeModal = document.getElementById("resume-modal");
if (previewResumeBtn && d.resumeUrl) {
  previewResumeBtn.addEventListener("click", () => {
    const iframe = document.getElementById("resume-iframe");
    if (!iframe.src.endsWith(d.resumeUrl)) iframe.src = d.resumeUrl;
    document.getElementById("rm-download").href = d.resumeUrl;
    document.getElementById("rm-open").href = d.resumeUrl;
    openModal(resumeModal);
  });
}

// ---------- 17. Command Palette (Ctrl + K / Cmd + K) ----------
const cmdModal = document.getElementById("cmd-modal");
const cmdInput = document.getElementById("cmd-input");
const cmdList = document.getElementById("cmd-list");

const paletteActions = [
  { label: "Go to About", cat: "Section", run: () => { location.hash = "#about"; } },
  { label: "Go to Education & Coursework", cat: "Section", run: () => { location.hash = "#education"; } },
  { label: "Go to Skills & Tech Stack", cat: "Section", run: () => { location.hash = "#skills"; } },
  { label: "Go to Featured Projects", cat: "Section", run: () => { location.hash = "#projects"; } },
  { label: "Go to Live Coding Activity", cat: "Section", run: () => { location.hash = "#activity"; } },
  { label: "Go to Certifications & Leadership", cat: "Section", run: () => { location.hash = "#certifications"; } },
  { label: "Go to Contact", cat: "Section", run: () => { location.hash = "#contact"; } },
  ...(d.resumeUrl
    ? [
        { label: "Preview Resume PDF", cat: "Action", run: () => previewResumeBtn.click() },
        { label: "Download Resume PDF", cat: "Action", run: () => resumeBtn.click() }
      ]
    : []),
  {
    label: "Copy Email Address",
    cat: "Action",
    run: async () => {
      try {
        await navigator.clipboard.writeText(d.email);
        showToast(`Copied: ${d.email}`);
      } catch {
        showToast(d.email);
      }
    }
  },
  {
    label: "Toggle Dark / Light Theme",
    cat: "Action",
    run: () => document.getElementById("theme-toggle").click()
  },
  { label: "Open GitHub Profile", cat: "Link", run: () => window.open(d.socials.github, "_blank", "noopener") },
  { label: "Open LinkedIn Profile", cat: "Link", run: () => window.open(d.socials.linkedin, "_blank", "noopener") },
  { label: "Open LeetCode Profile", cat: "Link", run: () => window.open(d.socials.leetcode, "_blank", "noopener") },
  ...d.projects
    .filter((p) => p.demo)
    .map((p) => ({
      label: `Open ${p.title} Live Demo`,
      cat: "Live Demo",
      run: () => window.open(p.demo, "_blank", "noopener")
    }))
];

let selectedCmd = 0;
let filteredCmds = paletteActions;

function renderCmdList() {
  cmdList.innerHTML = filteredCmds.length
    ? filteredCmds
        .map(
          (item, i) => `
          <button type="button" class="cmd-item ${i === selectedCmd ? "selected" : ""}" data-cmd-idx="${i}" role="option">
            <span>${esc(item.label)}</span>
            <span class="cmd-item-cat">${esc(item.cat)}</span>
          </button>`
        )
        .join("")
    : `<div class="cmd-item" style="color:var(--text-muted);cursor:default;">No matching commands</div>`;
}

function openCmdPalette() {
  closeAllModals();
  cmdInput.value = "";
  filteredCmds = paletteActions;
  selectedCmd = 0;
  renderCmdList();
  openModal(cmdModal);
  setTimeout(() => cmdInput.focus(), 20);
}

document.getElementById("cmd-trigger").addEventListener("click", openCmdPalette);

cmdInput.addEventListener("input", () => {
  const q = cmdInput.value.trim().toLowerCase();
  filteredCmds = paletteActions.filter(
    (a) => a.label.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q)
  );
  selectedCmd = 0;
  renderCmdList();
});

cmdList.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cmd-idx]");
  if (!btn) return;
  const action = filteredCmds[Number(btn.dataset.cmdIdx)];
  closeAllModals();
  if (action) action.run();
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdModal.hidden) openCmdPalette();
    else closeAllModals();
    return;
  }
  if (e.key === "Escape") {
    closeAllModals();
    return;
  }
  if (!cmdModal.hidden && filteredCmds.length) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedCmd = (selectedCmd + 1) % filteredCmds.length;
      renderCmdList();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedCmd = (selectedCmd - 1 + filteredCmds.length) % filteredCmds.length;
      renderCmdList();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const action = filteredCmds[selectedCmd];
      closeAllModals();
      if (action) action.run();
    }
  }
});

// ---------- 18. Subtle 3D Tilt on Profile Card (Desktop Only) ----------
const profileCard = document.querySelector(".profile-card");
if (profileCard && !prefersReduced && window.matchMedia("(pointer: fine)").matches) {
  profileCard.addEventListener("mousemove", (e) => {
    const r = profileCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    profileCard.style.animation = "none";
    profileCard.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  profileCard.addEventListener("mouseleave", () => {
    profileCard.style.transform = "";
    profileCard.style.animation = "";
  });
}

// ---------- 19. Live Local Clock (Delhi, IST) ----------
const clockEl = document.getElementById("live-clock");
function updateClock() {
  if (!clockEl) return;
  try {
    const now = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(new Date());
    clockEl.textContent = `Delhi, IN • ${now} IST`;
  } catch {
    clockEl.textContent = "Delhi, IN • IST";
  }
}
updateClock();
setInterval(updateClock, 1000);

// ---------- 20. Live GitHub & LeetCode Stats ----------
const ghProfileLink = document.getElementById("gh-profile-link");
const lcProfileLink = document.getElementById("lc-profile-link");
if (ghProfileLink) ghProfileLink.href = d.socials.github;
if (lcProfileLink) lcProfileLink.href = d.socials.leetcode;

const ghUser = d.socials.github.replace(/\/+$/, "").split("/").pop();
const lcUser = d.socials.leetcode.replace(/\/+$/, "").split("/").pop();

const LANG_COLORS = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  TypeScript: "#3178c6",
  "C++": "#f34b7d",
  C: "#555555",
  "Jupyter Notebook": "#DA5B0B",
  Dockerfile: "#384d54",
  Batchfile: "#C1F12E"
};

async function fetchWithTimeout(url, ms = 4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function loadGitHubStats() {
  const legendEl = document.getElementById("gh-lang-legend");
  const barEl = document.getElementById("gh-lang-bar");
  try {
    const [profile, repos] = await Promise.all([
      fetchWithTimeout(`https://api.github.com/users/${ghUser}`),
      fetchWithTimeout(`https://api.github.com/users/${ghUser}/repos?per_page=100`)
    ]);

    document.getElementById("gh-repos").textContent = profile.public_repos ?? repos.length;
    document.getElementById("gh-followers").textContent = profile.followers ?? 0;

    const totalStars = Array.isArray(repos)
      ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
      : 0;
    document.getElementById("gh-stars").textContent = totalStars;

    // Tally primary language counts across non-fork repositories
    const counts = {};
    (Array.isArray(repos) ? repos : [])
      .filter((r) => !r.fork && r.language)
      .forEach((r) => { counts[r.language] = (counts[r.language] || 0) + 1; });

    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const total = entries.reduce((sum, [, n]) => sum + n, 0);

    if (total > 0) {
      barEl.innerHTML = entries
        .map(([lang, n]) => {
          const pct = ((n / total) * 100).toFixed(1);
          const color = LANG_COLORS[lang] || "#818cf8";
          return `<span class="lang-bar-seg" style="width:${pct}%;background:${color}" title="${esc(lang)}: ${pct}%"></span>`;
        })
        .join("");

      legendEl.innerHTML = entries
        .map(([lang, n]) => {
          const pct = Math.round((n / total) * 100);
          const color = LANG_COLORS[lang] || "#818cf8";
          return `<span class="lang-dot-item"><span class="lang-dot" style="background:${color}"></span>${esc(lang)} (${pct}%)</span>`;
        })
        .join("");
    } else {
      legendEl.textContent = "No language metadata available yet.";
    }
  } catch {
    // Graceful offline / rate-limit fallback
    legendEl.innerHTML = `Visit <a href="${esc(d.socials.github)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-1)">github.com/${esc(ghUser)}</a> for live repository activity.`;
  }
}

async function loadLeetCodeStats() {
  try {
    const data = await fetchWithTimeout(`https://leetcode-stats.tashif.codes/${lcUser}`, 4500);
    if (data && data.status === "success" && typeof data.totalSolved === "number") {
      document.getElementById("lc-total").textContent = data.totalSolved;
      document.getElementById("lc-easy").textContent = data.easySolved ?? 0;
      document.getElementById("lc-med").textContent = data.mediumSolved ?? 0;
      document.getElementById("lc-hard").textContent = data.hardSolved ?? 0;
      document.getElementById("lc-stats").hidden = false;
    }
  } catch {
    // Silent fallback — keeps clean DSA profile summary without any fake numbers or error box
  }
}

loadGitHubStats();
loadLeetCodeStats();
