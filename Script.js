/* =========================================
   PORTFOLIO SCRIPT
   - Custom cursor
   - Particle canvas
   - Typewriter effect
   - Scroll reveal
   - Sticky nav
   - Language toggle (FR / EN)
   ========================================= */

(function () {
  'use strict';

  // ── STATE ──────────────────────────────────────────────
  let currentLang = 'fr';

  // ── CURSOR ─────────────────────────────────────────────
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // ── STICKY NAV ─────────────────────────────────────────
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── PARTICLE CANVAS ────────────────────────────────────
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const PARTICLE_COUNT = 55;
  const particles = [];

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x  = Math.random() * canvas.width;
      this.y  = init ? Math.random() * canvas.height : canvas.height + 10;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = -(Math.random() * 0.4 + 0.1);
      this.r  = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.life  = 0;
      this.maxLife = Math.random() * 300 + 200;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      if (this.y < -10 || this.life > this.maxLife) this.reset();
    }
    draw() {
      const t = this.life / this.maxLife;
      const fade = t < 0.1 ? t / 0.1 : t > 0.85 ? (1 - t) / 0.15 : 1;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(140, 80, 255, ${this.alpha * fade})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  // Draw connecting lines between close particles
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 90) {
          const alpha = (1 - dist / 90) * 0.12;
          ctx.strokeStyle = `rgba(140, 80, 255, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ── TYPEWRITER ─────────────────────────────────────────
  const typeEl = document.querySelector('.typewriter');
  if (typeEl) {
    let index = 0;
    let charIndex = 0;
    let deleting = false;
    let paused = false;

    function getTexts() {
      const attr = currentLang === 'fr' ? 'data-fr-texts' : 'data-en-texts';
      return typeEl.getAttribute(attr).split(',');
    }

    function type() {
      const texts = getTexts();
      const current = texts[index % texts.length];

      if (paused) { paused = false; setTimeout(type, 1800); return; }

      if (!deleting) {
        typeEl.textContent = current.substring(0, ++charIndex);
        if (charIndex === current.length) { deleting = true; paused = true; }
        setTimeout(type, 80);
      } else {
        typeEl.textContent = current.substring(0, --charIndex);
        if (charIndex === 0) { deleting = false; index++; }
        setTimeout(type, 40);
      }
    }
    setTimeout(type, 1200);
  }

  // ── SCROLL REVEAL ──────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');
  const skillCards = document.querySelectorAll('.skill-card');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) * 120 : 0;
        setTimeout(() => el.classList.add('visible'), delay);
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const delay = parseInt(card.dataset.delay || 0) * 80;
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, delay);
        skillObserver.unobserve(card);
      }
    });
  }, { threshold: 0.2 });

  skillCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.35s ease, box-shadow 0.35s ease';
    skillObserver.observe(card);
  });

  // ── LANGUAGE TOGGLE ────────────────────────────────────
  const langToggle = document.getElementById('langToggle');
  const frLabel    = langToggle.querySelector('.lang-fr');
  const enLabel    = langToggle.querySelector('.lang-en');

  function applyLang(lang) {
    currentLang = lang;

    // Toggle active labels
    frLabel.classList.toggle('active', lang === 'fr');
    enLabel.classList.toggle('active', lang === 'en');

    // Update all elements with data-fr / data-en
    document.querySelectorAll('[data-fr]').forEach(el => {
      const txt = lang === 'fr' ? el.dataset.fr : el.dataset.en;
      if (txt) el.innerHTML = txt;
    });

    // Update html lang
    document.documentElement.lang = lang === 'fr' ? 'fr' : 'en';
  }

  langToggle.addEventListener('click', () => {
    applyLang(currentLang === 'fr' ? 'en' : 'fr');
  });

  // ── SMOOTH NAV LINKS ───────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── PROJECT CARD GLOW ON MOUSE MOVE ────────────────────
  document.querySelectorAll('.project-card').forEach(card => {
    const glow = card.querySelector('.project-glow');
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (glow) {
        glow.style.left = (x - 60) + 'px';
        glow.style.top  = (y - 60) + 'px';
        glow.style.right = 'auto';
        glow.style.bottom = 'auto';
      }
    });
  });

})();