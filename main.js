// Live Animated Arcane Particle Background (Auto-injected on every page)
(function initLiveBackground() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.id = "liveBgCanvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const colors = [
    "rgba(56, 189, 248, 0.55)",
    "rgba(251, 191, 36, 0.50)",
    "rgba(129, 140, 248, 0.45)"
  ];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = width < 768 ? 28 : 55;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.45 + 0.15),
      color: colors[Math.floor(Math.random() * colors.length)],
      pulse: Math.random() * Math.PI * 2
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.02;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const glowRadius = p.radius + Math.sin(p.pulse) * 0.5;

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.6, glowRadius), 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Method 1: Add an optional `image` URL to any hero below.
// Any hero without `image` falls back to `assets/images/heroes/<slug>.jpg` and then the SVG badge.
const MLBB_HEROES = [
  { name: "Aamon", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "https://mlbbcore.com/assets/images/heroes-portrait/aamon.webp?v=231d83789a" },
  { name: "Akai", role: "tank", roleLabel: "Tank", lane: "Roam", image: "" },
  { name: "Aldous", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Alice", role: "tank", roleLabel: "Tank / Mage", lane: "EXP Lane / Jungle", image: "" },
  { name: "Alpha", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "" },
  { name: "Alucard", role: "fighter", roleLabel: "Fighter / Assassin", lane: "Jungle", image: "" },
  { name: "Angela", role: "support", roleLabel: "Support", lane: "Roam", image: "" },
  { name: "Argus", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Arlott", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane", image: "" },
  { name: "Atlas", role: "tank", roleLabel: "Tank", lane: "Roam", image: "" },
  { name: "Aulus", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "" },
  { name: "Aurora", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Badang", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "" },
  { name: "Balmond", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "" },
  { name: "Bane", role: "fighter", roleLabel: "Fighter / Mage", lane: "EXP Lane / Jungle", image: "" },
  { name: "Barats", role: "tank", roleLabel: "Tank / Fighter", lane: "Jungle / EXP Lane", image: "" },
  { name: "Baxia", role: "tank", roleLabel: "Tank", lane: "Jungle / Roam", image: "" },
  { name: "Beatrix", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Belerick", role: "tank", roleLabel: "Tank", lane: "Roam", image: "" },
  { name: "Benedetta", role: "assassin", roleLabel: "Assassin / Fighter", lane: "EXP Lane", image: "" },
  { name: "Brody", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Bruno", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Carmilla", role: "support", roleLabel: "Support / Tank", lane: "Roam", image: "" },
  { name: "Cecilion", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Chang'e", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Chip", role: "support", roleLabel: "Support / Tank", lane: "Roam", image: "" },
  { name: "Chou", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "" },
  { name: "Cici", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Claude", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Clint", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Cyclops", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Diggie", role: "support", roleLabel: "Support", lane: "Roam", image: "" },
  { name: "Dyrroth", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "" },
  { name: "Edith", role: "tank", roleLabel: "Tank / Marksman", lane: "EXP Lane / Roam", image: "" },
  { name: "Esmeralda", role: "tank", roleLabel: "Tank / Mage", lane: "EXP Lane", image: "" },
  { name: "Estes", role: "support", roleLabel: "Support", lane: "Roam", image: "" },
  { name: "Eudora", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Fanny", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "" },
  { name: "Faramis", role: "support", roleLabel: "Support / Mage", lane: "Mid Lane / Roam", image: "" },
  { name: "Floryn", role: "support", roleLabel: "Support", lane: "Roam", image: "" },
  { name: "Franco", role: "tank", roleLabel: "Tank", lane: "Roam", image: "" },
  { name: "Fredrinn", role: "fighter", roleLabel: "Fighter / Tank", lane: "Jungle / EXP Lane", image: "" },
  { name: "Freya", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "" },
  { name: "Gatotkaca", role: "tank", roleLabel: "Tank / Fighter", lane: "Roam / EXP Lane", image: "" },
  { name: "Gloo", role: "tank", roleLabel: "Tank", lane: "Roam / EXP Lane", image: "" },
  { name: "Gord", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Granger", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane / Jungle", image: "" },
  { name: "Grock", role: "tank", roleLabel: "Tank / Fighter", lane: "Roam / EXP Lane", image: "" },
  { name: "Guinevere", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "" },
  { name: "Gusion", role: "assassin", roleLabel: "Assassin", lane: "Jungle / Mid Lane", image: "" },
  { name: "Hanabi", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Hanzo", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "" },
  { name: "Harith", role: "mage", roleLabel: "Mage", lane: "Gold Lane / Mid Lane", image: "" },
  { name: "Harley", role: "assassin", roleLabel: "Assassin / Mage", lane: "Jungle / Mid Lane", image: "" },
  { name: "Hayabusa", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "" },
  { name: "Helcurt", role: "assassin", roleLabel: "Assassin", lane: "Jungle / Roam", image: "" },
  { name: "Hilda", role: "fighter", roleLabel: "Fighter / Tank", lane: "Roam / EXP Lane", image: "" },
  { name: "Hirara", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "" },
  { name: "Hylos", role: "tank", roleLabel: "Tank", lane: "Roam / EXP Lane", image: "" },
  { name: "Irithel", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Ixia", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Jawhead", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "" },
  { name: "Johnson", role: "tank", roleLabel: "Tank / Support", lane: "Roam", image: "" },
  { name: "Joy", role: "assassin", roleLabel: "Assassin", lane: "Jungle / EXP Lane", image: "" },
  { name: "Julian", role: "assassin", roleLabel: "Assassin / Fighter", lane: "Jungle / EXP Lane", image: "" },
  { name: "Kadita", role: "mage", roleLabel: "Mage / Assassin", lane: "Mid Lane / Roam", image: "" },
  { name: "Kagura", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Kaja", role: "support", roleLabel: "Support / Fighter", lane: "Roam / EXP Lane", image: "" },
  { name: "Kalea", role: "support", roleLabel: "Support / Fighter", lane: "Roam / EXP Lane", image: "" },
  { name: "Karina", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "" },
  { name: "Karrie", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Khaleed", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Khufra", role: "tank", roleLabel: "Tank", lane: "Roam", image: "" },
  { name: "Kimmy", role: "marksman", roleLabel: "Marksman / Mage", lane: "Gold Lane / Mid Lane", image: "" },
  { name: "Lancelot", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "" },
  { name: "Lapu-Lapu", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Layla", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Leomord", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "" },
  { name: "Lesley", role: "marksman", roleLabel: "Marksman / Assassin", lane: "Gold Lane", image: "" },
  { name: "Ling", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "" },
  { name: "Lolita", role: "support", roleLabel: "Support / Tank", lane: "Roam", image: "" },
  { name: "Lukas", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "" },
  { name: "Lunox", role: "mage", roleLabel: "Mage", lane: "Mid Lane / Gold Lane", image: "" },
  { name: "Luo Yi", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Lylia", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Marcel", role: "support", roleLabel: "Support", lane: "Roam", image: "" },
  { name: "Martis", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "" },
  { name: "Masha", role: "fighter", roleLabel: "Fighter / Tank", lane: "EXP Lane", image: "" },
  { name: "Mathilda", role: "support", roleLabel: "Support / Assassin", lane: "Roam", image: "" },
  { name: "Melissa", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Minotaur", role: "tank", roleLabel: "Tank / Support", lane: "Roam", image: "" },
  { name: "Minsitthar", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "" },
  { name: "Miya", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Moskov", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Nana", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Natalia", role: "assassin", roleLabel: "Assassin", lane: "Roam / Jungle", image: "" },
  { name: "Natan", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Nolan", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "" },
  { name: "Novaria", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Obsidia", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "Odette", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Paquito", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane", image: "" },
  { name: "Pharsa", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Phoveus", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Popol and Kupa", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane / Jungle", image: "" },
  { name: "Rafaela", role: "support", roleLabel: "Support", lane: "Roam", image: "" },
  { name: "Roger", role: "fighter", roleLabel: "Fighter / Marksman", lane: "Jungle / Gold Lane", image: "" },
  { name: "Ruby", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "" },
  { name: "Saber", role: "assassin", roleLabel: "Assassin", lane: "Jungle / Roam", image: "" },
  { name: "Selena", role: "assassin", roleLabel: "Assassin / Mage", lane: "Mid Lane / Roam", image: "" },
  { name: "Silvanna", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Sora", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane", image: "" },
  { name: "Sun", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "" },
  { name: "Suyou", role: "assassin", roleLabel: "Assassin / Fighter", lane: "Jungle", image: "" },
  { name: "Thamuz", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Terizla", role: "fighter", roleLabel: "Fighter / Tank", lane: "EXP Lane", image: "" },
  { name: "Tigreal", role: "tank", roleLabel: "Tank", lane: "Roam", image: "" },
  { name: "Uranus", role: "tank", roleLabel: "Tank", lane: "EXP Lane", image: "" },
  { name: "Vale", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Valentina", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Valir", role: "mage", roleLabel: "Mage", lane: "Mid Lane / Roam", image: "" },
  { name: "Vexana", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Wanwan", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "" },
  { name: "X.Borg", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Xavier", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Yin", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane / Jungle", image: "" },
  { name: "Yi Sun-shin", role: "assassin", roleLabel: "Assassin / Marksman", lane: "Jungle", image: "" },
  { name: "Yu Zhong", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "" },
  { name: "Yve", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Zetian", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Zhask", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Zhuxin", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "" },
  { name: "Zilong", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane", image: "" }
];

const ROLE_PALETTE = {
  tank: { bg1: "#f59e0b", bg2: "#78350f", ring: "#fbbf24" },
  fighter: { bg1: "#f97316", bg2: "#7c2d12", ring: "#fdba74" },
  assassin: { bg1: "#ec4899", bg2: "#500724", ring: "#f472b6" },
  mage: { bg1: "#38bdf8", bg2: "#0c4a6e", ring: "#7dd3fc" },
  marksman: { bg1: "#34d399", bg2: "#064e3b", ring: "#6ee7b7" },
  support: { bg1: "#a78bfa", bg2: "#3b0764", ring: "#c4b5fd" }
};

function toHeroSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getInitials(name) {
  return name
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();
}

function createHeroPortraitDataUrl(hero) {
  const palette = ROLE_PALETTE[hero.role] || ROLE_PALETTE.mage;
  const initials = getInitials(hero.name);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${palette.bg1}" stop-opacity="0.45" />
          <stop offset="100%" stop-color="${palette.bg2}" stop-opacity="0.95" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="20" fill="#0b1222" />
      <rect x="4" y="4" width="112" height="112" rx="17" fill="url(#g)" stroke="${palette.ring}" stroke-width="2.5" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="${palette.ring}" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65" />
      <text x="60" y="69" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="30" font-weight="800" letter-spacing="1">${initials}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const heroGrid = document.getElementById("heroGrid");
const heroCount = document.getElementById("heroCount");

if (heroGrid) {
  if (heroCount) heroCount.textContent = String(MLBB_HEROES.length);

  heroGrid.innerHTML = MLBB_HEROES.map((hero) => {
    const slug = toHeroSlug(hero.name);
    const portraitSvg = createHeroPortraitDataUrl(hero);
    const customUrl = hero.image && hero.image.trim() ? hero.image.trim() : "";
    const imgSrc = customUrl || `assets/images/heroes/${slug}.jpg`;

    return `
      <article class="card hero-card" data-role="${hero.role}">
        <div class="hero-header">
          <img
            src="${imgSrc}"
            alt="${hero.name} MLBB hero portrait"
            class="hero-avatar"
            referrerpolicy="no-referrer"
            onerror="this.onerror=null; this.src='${portraitSvg}';"
          />
          <div class="hero-meta">
            <span class="badge">${hero.roleLabel}</span>
            <h3>${hero.name}</h3>
            <span class="hero-lane">${hero.lane}</span>
          </div>
        </div>
        <p><strong>Role &amp; Lane:</strong> ${hero.roleLabel} (${hero.lane})</p>
        <p><strong>Guide Focus:</strong> Patch build, emblem setup, core combo &amp; matchups.</p>
        <a href="strategies.html">View Lane &amp; Rotation Guide →</a>
      </article>
    `;
  }).join("");
}

// Homepage Featured Guides Search
const quickSearch = document.getElementById("quickSearch");
const guideCards = document.querySelectorAll("#guidesGrid .card");

if (quickSearch && guideCards.length > 0) {
  quickSearch.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    guideCards.forEach((card) => {
      const text = `${card.textContent} ${card.dataset.tags || ""}`.toLowerCase();
      card.style.display = text.includes(query) ? "" : "none";
    });
  });
}

// Hero Guides Role Filter & Search
const heroSearch = document.getElementById("heroSearch");
const heroFilterBtns = document.querySelectorAll("[data-role]");
const heroCards = document.querySelectorAll(".hero-card");

let activeHeroRole = "all";

function filterHeroes() {
  const query = heroSearch ? heroSearch.value.toLowerCase().trim() : "";
  let visible = 0;
  heroCards.forEach((card) => {
    const matchesRole = activeHeroRole === "all" || card.dataset.role === activeHeroRole;
    const matchesSearch = card.textContent.toLowerCase().includes(query);
    const show = matchesRole && matchesSearch;
    card.style.display = show ? "" : "none";
    if (show) visible++;
  });
  if (heroCount) heroCount.textContent = String(visible);
}

if (heroFilterBtns.length > 0 && heroCards.length > 0) {
  heroFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      heroFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeHeroRole = btn.dataset.role;
      filterHeroes();
    });
  });
}

if (heroSearch) {
  heroSearch.addEventListener("input", filterHeroes);
}

// Tier List Role Filter
const tierFilterBtns = document.querySelectorAll("[data-tier-role]");
const tierCards = document.querySelectorAll(".tier-card");

if (tierFilterBtns.length > 0 && tierCards.length > 0) {
  tierFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tierFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedRole = btn.dataset.tierRole;
      tierCards.forEach((card) => {
        const matchesRole = selectedRole === "all" || card.dataset.role === selectedRole;
        card.style.display = matchesRole ? "" : "none";
      });
    });
  });
}

// FAQ Search
const faqSearch = document.getElementById("faqSearch");
const faqCards = document.querySelectorAll(".faq-card");

if (faqSearch && faqCards.length > 0) {
  faqSearch.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    faqCards.forEach((card) => {
      const matchesSearch = card.textContent.toLowerCase().includes(query);
      card.style.display = matchesSearch ? "" : "none";
    });
  });
}

// Contact Form Confirmation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("senderName");
    const visitorName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Player";
    formStatus.textContent = `Thanks, ${visitorName}! Your message has been noted for MLBB Master Guide Hub.`;
    contactForm.reset();
  });
}