// VISHU — 365 Days of Us
// Personalise the anniversary date below. Format: YYYY-MM-DD.
// The counter starts at 365 until you enter your real date.
const ANNIVERSARY_DATE = ""; // Example: "2025-11-27"

const $ = (selector) => document.querySelector(selector);

// Smooth reveal on scroll
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Mobile navigation
const menuToggle = $("#menuToggle");
const nav = $("#nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

// Anniversary counter. Set ANNIVERSARY_DATE near the top of this file.
function updateCounter() {
  if (!ANNIVERSARY_DATE) return;
  const start = new Date(`${ANNIVERSARY_DATE}T00:00:00`);
  if (Number.isNaN(start.getTime())) return;
  const elapsed = Math.max(0, Date.now() - start.getTime());
  const days = Math.floor(elapsed / 86400000);
  const hours = Math.floor((elapsed % 86400000) / 3600000);
  const minutes = Math.floor((elapsed % 3600000) / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);
  $("#days").textContent = days;
  $("#hours").textContent = String(hours).padStart(2, "0");
  $("#minutes").textContent = String(minutes).padStart(2, "0");
  $("#seconds").textContent = String(seconds).padStart(2, "0");
}
updateCounter();
setInterval(updateCounter, 1000);

// Envelope interaction and accessible letter reveal
const envelope = $("#openLetter");
const paper = $("#letterPaper");
const hint = $("#envelopeHint");
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  hint.textContent = "A little note, just for you ♡";
  window.setTimeout(() => {
    paper.style.display = "block";
    requestAnimationFrame(() => paper.classList.add("show"));
    paper.setAttribute("aria-hidden", "false");
    paper.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 650);
});
$("#closeLetter").addEventListener("click", () => {
  paper.classList.remove("show");
  paper.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { paper.style.display = "none"; }, 450);
  envelope.classList.remove("open");
  hint.textContent = "Tap the envelope to open your letter";
  envelope.scrollIntoView({ behavior: "smooth", block: "center" });
});

// One last surprise
$("#surpriseButton").addEventListener("click", () => {
  $("#surpriseMessage").classList.toggle("visible");
  burstHearts(18);
});

// Floating hearts
const heartLayer = $("#heart-layer");
function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${10 + Math.random() * 15}px`;
  heart.style.animationDuration = `${9 + Math.random() * 8}s`;
  heartLayer.appendChild(heart);
  window.setTimeout(() => heart.remove(), 18000);
}
const heartTimer = window.setInterval(createHeart, 1800);
function burstHearts(count) {
  for (let i = 0; i < count; i++) {
    window.setTimeout(createHeart, i * 75);
  }
}

// Subtle twinkling canvas particles
const canvas = $("#particles");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(75, Math.floor(window.innerWidth / 16)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.5 + 0.35,
    a: Math.random() * 0.5 + 0.12,
    speed: Math.random() * 0.012 + 0.003
  }));
}
function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach((star) => {
    star.a += star.speed;
    const opacity = 0.18 + (Math.sin(star.a) + 1) * 0.22;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(183, 135, 166, ${opacity})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
drawStars();

// Back-to-top control
const backTop = $("#backTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
