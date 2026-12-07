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

// All 133 MLBB Heroes Roster (supports custom `image` URL per hero)
const MLBB_HEROES = [
  {
    name: "Aamon",
    role: "assassin",
    roleLabel: "Assassin",
    lane: "Jungle",
    image: "https://liquipedia.net/commons/images/1/14/ML_icon_Aamon.png"
  },
  { name: "Akai", role: "tank", roleLabel: "Tank", lane: "Roam", image: "https://liquipedia.net/commons/images/a/a9/ML_icon_Akai_2022.png" },
  { name: "Aldous", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/a/a6/ML_icon_Aldous.png" },
  { name: "Alice", role: "tank", roleLabel: "Tank / Mage", lane: "EXP Lane / Jungle", image: "https://liquipedia.net/commons/images/5/5f/ML_icon_Alice_2025.png" },
  { name: "Alpha", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "https://liquipedia.net/commons/images/c/c1/ML_icon_Alpha_2021.png" },
  { name: "Alucard", role: "fighter", roleLabel: "Fighter / Assassin", lane: "Jungle", image: "https://liquipedia.net/commons/images/f/f0/ML_icon_Alucard.png" },
  { name: "Angela", role: "support", roleLabel: "Support", lane: "Roam", image: "https://liquipedia.net/commons/images/6/6a/ML_icon_Angela_2024_v2.png" },
  { name: "Argus", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/6/60/ML_icon_Argus_2021.png" },
  { name: "Arlott", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/a/ab/ML_icon_Arlott.png" },
  { name: "Atlas", role: "tank", roleLabel: "Tank", lane: "Roam", image: "https://liquipedia.net/commons/images/d/d9/ML_icon_Atlas.png" },
  { name: "Aulus", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "https://liquipedia.net/commons/images/3/3c/ML_icon_Aulus_2026.png" },
  { name: "Aurora", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/b/b5/ML_icon_Aurora_2024.png" },
  { name: "Badang", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "https://liquipedia.net/commons/images/6/68/ML_icon_Badang_2026.png" },
  { name: "Balmond", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "https://liquipedia.net/commons/images/c/ca/ML_icon_Balmond_2025.png" },
  { name: "Bane", role: "fighter", roleLabel: "Fighter / Mage", lane: "EXP Lane / Jungle", image: "https://liquipedia.net/commons/images/5/50/ML_icon_Bane_2021.png" },
  { name: "Barats", role: "tank", roleLabel: "Tank / Fighter", lane: "Jungle / EXP Lane", image: "https://liquipedia.net/commons/images/3/37/ML_icon_Barats.png" },
  { name: "Baxia", role: "tank", roleLabel: "Tank", lane: "Jungle / Roam", image: "https://liquipedia.net/commons/images/1/10/ML_icon_Baxia.png" },
  { name: "Beatrix", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/8/8f/ML_icon_Beatrix.png" },
  { name: "Belerick", role: "tank", roleLabel: "Tank", lane: "Roam", image: "https://liquipedia.net/commons/images/c/c6/ML_icon_Belerick.png" },
  { name: "Benedetta", role: "assassin", roleLabel: "Assassin / Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/d/d0/ML_icon_Benedetta.png" },
  { name: "Brody", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/thumb/a/a3/ML_icon_Brody_2026.png/128px-ML_icon_Brody_2026.png" },
  { name: "Bruno", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/thumb/3/35/ML_icon_Bruno_2026.png/128px-ML_icon_Bruno_2026.png" },
  { name: "Carmilla", role: "support", roleLabel: "Support / Tank", lane: "Roam", image: "https://liquipedia.net/commons/images/8/8c/ML_icon_Carmilla.png" },
  { name: "Cecilion", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/5/55/ML_icon_Cecilion.png" },
  { name: "Chang'e", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/5/55/ML_icon_Chang%27e.png" },
  { name: "Chip", role: "support", roleLabel: "Support / Tank", lane: "Roam", image: "https://liquipedia.net/commons/images/3/32/ML_icon_Chip.png" },
  { name: "Chou", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "https://liquipedia.net/commons/images/7/7f/ML_icon_Chou.png" },
  { name: "Cici", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/6/6b/ML_icon_Cici.png" },
  { name: "Claude", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/3/30/ML_icon_Claude_2024.png" },
  { name: "Clint", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/b/bd/ML_icon_Clint_2026.png" },
  { name: "Cyclops", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/thumb/7/73/ML_icon_Cyclops_2026.jpg/128px-ML_icon_Cyclops_2026.jpg" },
  { name: "Diggie", role: "support", roleLabel: "Support", lane: "Roam", image: "https://liquipedia.net/commons/images/2/2a/ML_icon_Diggie.png" },
  { name: "Dyrroth", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "https://liquipedia.net/commons/images/c/c7/ML_icon_Dyrroth_2025.png" },
  { name: "Edith", role: "tank", roleLabel: "Tank / Marksman", lane: "EXP Lane / Roam", image: "https://liquipedia.net/commons/images/0/01/ML_icon_Edith.png" },
  { name: "Esmeralda", role: "tank", roleLabel: "Tank / Mage", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/1/12/ML_icon_Esmeralda.png" },
  { name: "Estes", role: "support", roleLabel: "Support", lane: "Roam", image: "https://liquipedia.net/commons/images/4/4b/ML_icon_Estes.png" },
  { name: "Eudora", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/8/88/ML_icon_Eudora_2026.png" },
  { name: "Fanny", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "https://liquipedia.net/commons/images/b/be/ML_icon_Fanny.png" },
  { name: "Faramis", role: "support", roleLabel: "Support / Mage", lane: "Mid Lane / Roam", image: "https://liquipedia.net/commons/images/b/bf/ML_icon_Faramis_2022.png" },
  { name: "Floryn", role: "support", roleLabel: "Support", lane: "Roam", image: "https://liquipedia.net/commons/images/6/63/ML_icon_Floryn.png" },
  { name: "Franco", role: "tank", roleLabel: "Tank", lane: "Roam", image: "https://liquipedia.net/commons/images/d/db/ML_icon_Franco.png" },
  { name: "Fredrinn", role: "fighter", roleLabel: "Fighter / Tank", lane: "Jungle / EXP Lane", image: "https://liquipedia.net/commons/images/b/bc/ML_icon_Fredrinn.png" },
  { name: "Freya", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "https://liquipedia.net/commons/images/a/a8/ML_icon_Freya_2025.png" },
  { name: "Gatotkaca", role: "tank", roleLabel: "Tank / Fighter", lane: "Roam / EXP Lane", image: "https://liquipedia.net/commons/images/e/e8/ML_icon_Gatotkaca.png" },
  { name: "Gloo", role: "tank", roleLabel: "Tank", lane: "Roam / EXP Lane", image: "https://liquipedia.net/commons/images/0/09/ML_icon_Gloo_2025.png" },
  { name: "Gord", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/6/6e/ML_icon_Gord_2025.png" },
  { name: "Granger", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane / Jungle", image: "https://liquipedia.net/commons/images/9/99/ML_icon_Granger_2024.png" },
  { name: "Grock", role: "tank", roleLabel: "Tank / Fighter", lane: "Roam / EXP Lane", image: "https://liquipedia.net/commons/images/8/85/ML_icon_Grock_2025.png" },
  { name: "Guinevere", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "https://liquipedia.net/commons/images/0/0d/ML_icon_Guinevere.png" },
  { name: "Gusion", role: "assassin", roleLabel: "Assassin", lane: "Jungle / Mid Lane", image: "https://liquipedia.net/commons/images/b/b2/ML_icon_Gusion_2022.png" },
  { name: "Hanabi", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/1/1c/ML_icon_Hanabi_2022.png" },
  { name: "Hanzo", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "https://liquipedia.net/commons/images/7/72/ML_icon_Hanzo_2025.png" },
  { name: "Harith", role: "mage", roleLabel: "Mage", lane: "Gold Lane / Mid Lane", image: "https://liquipedia.net/commons/images/f/f9/ML_icon_Harith.png" },
  { name: "Harley", role: "assassin", roleLabel: "Assassin / Mage", lane: "Jungle / Mid Lane", image: "https://liquipedia.net/commons/images/a/aa/ML_icon_Harley.png" },
  { name: "Hayabusa", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "https://liquipedia.net/commons/images/6/67/ML_icon_Hayabusa_2021.png" },
  { name: "Helcurt", role: "assassin", roleLabel: "Assassin", lane: "Jungle / Roam", image: "https://liquipedia.net/commons/images/b/bc/ML_icon_Helcurt_2024.png" },
  { name: "Hilda", role: "fighter", roleLabel: "Fighter / Tank", lane: "Roam / EXP Lane", image: "https://liquipedia.net/commons/images/9/99/ML_icon_Hilda.png" },
  { name: "Hirara", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "https://liquipedia.net/commons/images/8/84/ML_icon_Hirara.png" },
  { name: "Hylos", role: "tank", roleLabel: "Tank", lane: "Roam / EXP Lane", image: "https://liquipedia.net/commons/images/6/68/ML_icon_Hylos.png" },
  { name: "Irithel", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/3/3c/ML_icon_Irithel_2026.png" },
  { name: "Ixia", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/1/1a/ML_icon_Ixia.png" },
  { name: "Jawhead", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "https://liquipedia.net/commons/images/9/93/ML_icon_Jawhead.png" },
  { name: "Johnson", role: "tank", roleLabel: "Tank / Support", lane: "Roam", image: "https://liquipedia.net/commons/images/f/f2/ML_icon_Johnson_2023.png" },
  { name: "Joy", role: "assassin", roleLabel: "Assassin", lane: "Jungle / EXP Lane", image: "https://liquipedia.net/commons/images/d/db/ML_icon_Joy.png" },
  { name: "Julian", role: "assassin", roleLabel: "Assassin / Fighter", lane: "Jungle / EXP Lane", image: "https://liquipedia.net/commons/images/e/ec/ML_icon_Julian_dd.png" },
  { name: "Kadita", role: "mage", roleLabel: "Mage / Assassin", lane: "Mid Lane / Roam", image: "https://liquipedia.net/commons/images/thumb/3/37/ML_icon_Kadita_2026.png/128px-ML_icon_Kadita_2026.png" },
  { name: "Kagura", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/b/b7/ML_icon_Kagura_2021.png" },
  { name: "Kaja", role: "support", roleLabel: "Support / Fighter", lane: "Roam / EXP Lane", image: "https://liquipedia.net/commons/images/3/31/ML_icon_Kaja_2026.png" },
  { name: "Kalea", role: "support", roleLabel: "Support / Fighter", lane: "Roam / EXP Lane", image: "https://liquipedia.net/commons/images/3/38/ML_icon_Kalea.png" },
  { name: "Karina", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "https://liquipedia.net/commons/images/7/78/ML_icon_Karina_2021.png" },
  { name: "Karrie", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/d/df/ML_icon_Karrie.png" },
  { name: "Khaleed", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/1/10/ML_icon_Khaleed.png" },
  { name: "Khufra", role: "tank", roleLabel: "Tank", lane: "Roam", image: "https://liquipedia.net/commons/images/6/6e/ML_icon_Khufra.png" },
  { name: "Kimmy", role: "marksman", roleLabel: "Marksman / Mage", lane: "Gold Lane / Mid Lane", image: "https://liquipedia.net/commons/images/7/7d/ML_icon_Kimmy_2025.png" },
  { name: "Lancelot", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "https://liquipedia.net/commons/images/8/8a/ML_icon_Lancelot_2021.png" },
  { name: "Lapu-Lapu", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/3/32/ML_icon_Lapu-Lapu.png" },
  { name: "Layla", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/d/d8/ML_icon_Layla_2023.png" },
  { name: "Leomord", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "https://liquipedia.net/commons/images/d/de/ML_icon_Leomord_2022.png" },
  { name: "Lesley", role: "marksman", roleLabel: "Marksman / Assassin", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/a/a3/ML_icon_Lesley_2022.png" },
  { name: "Ling", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "https://liquipedia.net/commons/images/8/8e/ML_icon_Ling_2024.png" },
  { name: "Lolita", role: "support", roleLabel: "Support / Tank", lane: "Roam", image: "https://liquipedia.net/commons/images/f/fe/ML_icon_Lolita_2023.png" },
  { name: "Lukas", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "https://liquipedia.net/commons/images/8/89/ML_icon_Lukas.png" },
  { name: "Lunox", role: "mage", roleLabel: "Mage", lane: "Mid Lane / Gold Lane", image: "https://liquipedia.net/commons/images/1/17/ML_icon_Lunox.png" },
  { name: "Luo Yi", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/thumb/7/72/ML_icon_Luo_Yi_2026.png/128px-ML_icon_Luo_Yi_2026.png" },
  { name: "Lylia", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/thumb/7/72/ML_icon_Luo_Yi_2026.png/128px-ML_icon_Luo_Yi_2026.png" },
  { name: "Marcel", role: "support", roleLabel: "Support", lane: "Roam", image: "https://liquipedia.net/commons/images/2/24/ML_icon_Lylia.png" },
  { name: "Martis", role: "fighter", roleLabel: "Fighter", lane: "Jungle / EXP Lane", image: "https://liquipedia.net/commons/images/9/9a/ML_icon_Marcel.png" },
  { name: "Masha", role: "fighter", roleLabel: "Fighter / Tank", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/1/18/ML_icon_Martis.png" },
  { name: "Mathilda", role: "support", roleLabel: "Support / Assassin", lane: "Roam", image: "https://liquipedia.net/commons/images/8/88/ML_icon_Mathilda.png" },
  { name: "Melissa", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/d/d4/ML_icon_Melissa.png" },
  { name: "Minotaur", role: "tank", roleLabel: "Tank / Support", lane: "Roam", image: "https://liquipedia.net/commons/images/f/f7/ML_icon_Minotaur_2021.png" },
  { name: "Minsitthar", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "https://liquipedia.net/commons/images/8/84/ML_icon_Minsitthar_2023.png" },
  { name: "Miya", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/9/95/ML_icon_Miya_2023.png" },
  { name: "Moskov", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/f/fc/ML_icon_Moskov_2023.png" },
  { name: "Nana", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/4/41/ML_icon_Nana.png" },
  { name: "Natalia", role: "assassin", roleLabel: "Assassin", lane: "Roam / Jungle", image: "https://liquipedia.net/commons/images/b/b7/ML_icon_Natalia.png" },
  { name: "Natan", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/c/ce/ML_icon_Natan.png" },
  { name: "Nolan", role: "assassin", roleLabel: "Assassin", lane: "Jungle", image: "https://liquipedia.net/commons/images/6/67/ML_icon_Nolan.png" },
  { name: "Novaria", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/f/fe/ML_icon_Novaria.png" },
  { name: "Obsidia", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/f/f5/ML_icon_Obsidia.png" },
  { name: "Odette", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/b/bb/ML_icon_Odette_2021.png" },
  { name: "Paquito", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/thumb/7/77/ML_icon_Paquito_2026.png/128px-ML_icon_Paquito_2026.png" },
  { name: "Pharsa", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/6/68/ML_icon_Pharsa.png" },
  { name: "Phoveus", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/b/b1/ML_icon_Phoveus_2024.png" },
  { name: "Popol and Kupa", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane / Jungle", image: "https://liquipedia.net/commons/images/thumb/c/c0/ML_icon_Popol_and_Kupa_2026.jpg/128px-ML_icon_Popol_and_Kupa_2026.jpg" },
  { name: "Rafaela", role: "support", roleLabel: "Support", lane: "Roam", image: "https://liquipedia.net/commons/images/1/17/ML_icon_Rafaela.png" },
  { name: "Roger", role: "fighter", roleLabel: "Fighter / Marksman", lane: "Jungle / Gold Lane", image: "https://liquipedia.net/commons/images/8/84/ML_icon_Roger.png" },
  { name: "Ruby", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Roam", image: "https://liquipedia.net/commons/images/9/98/ML_icon_Ruby.png" },
  { name: "Saber", role: "assassin", roleLabel: "Assassin", lane: "Jungle / Roam", image: "https://liquipedia.net/commons/images/0/0f/ML_icon_Saber_2020.png" },
  { name: "Selena", role: "assassin", roleLabel: "Assassin / Mage", lane: "Mid Lane / Roam", image: "https://liquipedia.net/commons/images/6/64/ML_icon_Selena.png" },
  { name: "Silvanna", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/4/46/ML_icon_Silvanna.png" },
  { name: "Sora", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/1/10/ML_icon_Sora.png" },
  { name: "Sun", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane / Jungle", image: "https://liquipedia.net/commons/images/8/8a/ML_icon_Sun_2024.png" },
  { name: "Suyou", role: "assassin", roleLabel: "Assassin / Fighter", lane: "Jungle", image: "https://liquipedia.net/commons/images/f/f7/ML_icon_Suyou.png" },
  { name: "Thamuz", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/2/2b/ML_icon_Terizla.png" },
  { name: "Terizla", role: "fighter", roleLabel: "Fighter / Tank", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/1/19/ML_icon_Thamuz_2025.png" },
  { name: "Tigreal", role: "tank", roleLabel: "Tank", lane: "Roam", image: "https://liquipedia.net/commons/images/8/88/ML_icon_Tigreal.png" },
  { name: "Uranus", role: "tank", roleLabel: "Tank", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/8/88/ML_icon_Uranus.png" },
  { name: "Vale", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/0/02/ML_icon_Vale.png" },
  { name: "Valentina", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/4/48/ML_icon_Valentina.png" },
  { name: "Valir", role: "mage", roleLabel: "Mage", lane: "Mid Lane / Roam", image: "https://liquipedia.net/commons/images/8/8f/ML_icon_Valir.png" },
  { name: "Vexana", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/d/de/ML_icon_Vexana_2022.png" },
  { name: "Wanwan", role: "marksman", roleLabel: "Marksman", lane: "Gold Lane", image: "https://liquipedia.net/commons/images/d/dd/ML_icon_Wanwan_2025.png" },
  { name: "X.Borg", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/4/4b/ML_icon_X.Borg_2023.png" },
  { name: "Xavier", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/6/6d/ML_icon_Xavier.png" },
  { name: "Yin", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane / Jungle", image: "https://liquipedia.net/commons/images/1/18/ML_icon_Yi_Sun-Shin.png" },
  { name: "Yi Sun-shin", role: "assassin", roleLabel: "Assassin / Marksman", lane: "Jungle", image: "https://liquipedia.net/commons/images/5/59/ML_icon_Yin_2024.png" },
  { name: "Yu Zhong", role: "fighter", roleLabel: "Fighter", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/b/b6/ML_icon_Yu_Zhong_2024.png" },
  { name: "Yve", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/f/f4/ML_icon_Yve_2024.png" },
  { name: "Zetian", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/c/c8/ML_icon_Wu_Zetian.png" },
  { name: "Zhask", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/c/c7/ML_icon_Zhask.png" },
  { name: "Zhuxin", role: "mage", roleLabel: "Mage", lane: "Mid Lane", image: "https://liquipedia.net/commons/images/2/2c/ML_icon_Zhuxin.png" },
  { name: "Zilong", role: "fighter", roleLabel: "Fighter / Assassin", lane: "EXP Lane", image: "https://liquipedia.net/commons/images/5/55/ML_icon_Zilong_2024.png" }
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
