// ===== 1. INTRO VIDEO & MUSIC =====
const introScreen = document.getElementById('intro-screen');
const introVideo = document.getElementById('intro-video');
const videoFallback = document.getElementById('video-fallback');
const enterBtn = document.getElementById('enter-btn');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const musicIcon = document.getElementById('music-icon');

function tryPlayIntroVideo() {
  if (!introVideo) return;
  introVideo.muted = true;
  introVideo.play().catch(() => {
    if (videoFallback) videoFallback.classList.remove('hidden');
  });
}

if (introVideo) {
  introVideo.addEventListener('error', () => {
    if (videoFallback) {
      videoFallback.textContent = 'Intro video unavailable — tap “Click Here” to continue';
      videoFallback.classList.remove('hidden');
    }
  });
  window.addEventListener('DOMContentLoaded', tryPlayIntroVideo);
}

enterBtn.addEventListener('click', () => {
  introScreen.style.opacity = '0';
  setTimeout(() => {
    introScreen.classList.add('hidden');
    mainContent.classList.remove('hidden');
    musicToggle.classList.remove('hidden');
    handleScrollAnimations();
  }, 750);

  bgMusic.volume = 0.5;
  bgMusic.play().catch(() => {});
});

musicToggle.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicIcon.textContent = '🔊';
  } else {
    bgMusic.pause();
    musicIcon.textContent = '🔇';
  }
});

// ===== 2. FALLING LOTUS PETALS =====
const petalsCanvas = document.getElementById('petals-canvas');
const pCtx = petalsCanvas.getContext('2d');
let petals = [];

function resizePetals() {
  petalsCanvas.width = window.innerWidth;
  petalsCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizePetals);
resizePetals();

const petalColors = ['rgba(244, 182, 194, 0.78)', 'rgba(232, 145, 168, 0.7)', 'rgba(255, 224, 232, 0.8)'];

for (let i = 0; i < 28; i++) {
  petals.push({
    x: Math.random() * petalsCanvas.width,
    y: Math.random() * petalsCanvas.height,
    r: 6 + Math.random() * 8,
    speedY: 0.7 + Math.random() * 1.1,
    speedX: Math.random() * 0.8 - 0.4,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    color: petalColors[Math.floor(Math.random() * petalColors.length)]
  });
}

function drawPetals() {
  pCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
  petals.forEach((p) => {
    pCtx.save();
    pCtx.translate(p.x, p.y);
    pCtx.rotate(p.angle);
    pCtx.beginPath();
    pCtx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
    pCtx.fillStyle = p.color;
    pCtx.fill();
    pCtx.restore();

    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.y * 0.015) * 0.35;
    p.angle += p.spin;

    if (p.y > petalsCanvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * petalsCanvas.width;
    }
  });
  requestAnimationFrame(drawPetals);
}
drawPetals();

// ===== 3. THREE LOTUSES DATE REVEAL =====
const lotusTiles = document.querySelectorAll('.lotus-tile');
const revealAllBtn = document.getElementById('reveal-all-lotuses');

lotusTiles.forEach((tile) => {
  tile.addEventListener('click', () => {
    tile.classList.add('revealed');
    tile.dataset.revealed = 'true';
  });
});

if (revealAllBtn) {
  revealAllBtn.addEventListener('click', () => {
    lotusTiles.forEach((tile) => {
      tile.classList.add('revealed');
      tile.dataset.revealed = 'true';
    });
  });
}

// ===== 4. COUNTDOWN TIMER =====
const weddingDate = new Date('2027-03-12T08:00:00+05:30').getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = weddingDate - now;

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<h4>Today is the day! 💍</h4>';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ===== 5. SCROLL REVEAL & SLIDING LOTUS ON TIMELINE POLE =====
function handleScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal, .reveal-item');
  const triggerBottom = window.innerHeight * 0.86;

  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) {
      el.classList.add('visible');
    }
  });

  const container = document.getElementById('timeline-container');
  const progress = document.getElementById('timeline-progress');
  const lotusRunner = document.getElementById('timeline-lotus-runner');

  if (container && progress) {
    const rect = container.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.55;
    const pct = Math.min(100, Math.max(0, ((viewMid - rect.top) / rect.height) * 100));

    progress.style.height = pct + '%';
    if (lotusRunner) {
      lotusRunner.style.top = pct + '%';
      lotusRunner.style.transform = `translate(-50%, -50%) rotate(${pct * 1.8}deg)`;
    }

    container.querySelectorAll('.timeline-item').forEach((item) => {
      const itemTop = item.getBoundingClientRect().top;
      item.classList.toggle('active', itemTop < viewMid);
    });
  }
}

window.addEventListener('scroll', handleScrollAnimations, { passive: true });