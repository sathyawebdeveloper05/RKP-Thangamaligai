/* ══════════════════════════════════════════════════
   RKP THANGAMALIGAI – script.js
   ══════════════════════════════════════════════════ */

/* ── 1. LIVE DATE & TIME ── */
function updateDateTime() {
  const el = document.getElementById('live-datetime');
  if (!el) return;
  const now = new Date();
  const lang = document.documentElement.getAttribute('data-lang') || 'en';

  const options = {
    weekday: 'short', year: 'numeric', month: 'short',
    day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: true
  };
  const locale = lang === 'ta' ? 'ta-IN' : 'en-IN';
  el.textContent = now.toLocaleString(locale, options);
}
updateDateTime();
setInterval(updateDateTime, 1000);

/* ── 2. THEME TOGGLE ── */
function toggleTheme() {
  const html = document.documentElement;
  const icon = document.getElementById('themeIcon');
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  icon.className = isDark ? 'fa fa-moon' : 'fa fa-sun';
  localStorage.setItem('rkp-theme', isDark ? 'light' : 'dark');
}

// Load saved theme
(function() {
  const saved = localStorage.getItem('rkp-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.className = saved === 'dark' ? 'fa fa-sun' : 'fa fa-moon';
  }
})();

/* ── 3. LANGUAGE TOGGLE ── */
const translations = {
  en: {
    'Live Gold Rate Available': 'Live Gold Rate Available',
  },
  ta: {
    'Live Gold Rate Available': 'நேரடி தங்க விலை கிடைக்கிறது',
  }
};

function toggleLang() {
  const html = document.documentElement;
  const current = html.getAttribute('data-lang') || 'en';
  const next = current === 'en' ? 'ta' : 'en';
  html.setAttribute('data-lang', next);
  document.getElementById('langLabel').textContent = next === 'en' ? 'தமிழ்' : 'English';
  applyLanguage(next);
  localStorage.setItem('rkp-lang', next);
}

function applyLanguage(lang) {
  const elements = document.querySelectorAll('[data-en][data-ta]');
  elements.forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) el.textContent = text;
  });
  // Also update attributes (like placeholder, title)
  updateDateTime(); // refresh datetime with new locale
}

// Load saved language
(function() {
  const saved = localStorage.getItem('rkp-lang');
  if (saved && saved !== 'en') {
    document.documentElement.setAttribute('data-lang', saved);
    document.getElementById('langLabel').textContent = 'English';
    setTimeout(() => applyLanguage(saved), 100);
  }
})();

/* ── 4. MOBILE MENU ── */
function toggleMenu() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('open');
}

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

/* ── 5. HERO SLIDER ── */
(function() {
  const slides = document.querySelectorAll('.hero-slide');
  let current = 0;
  function nextSlide() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }
  setInterval(nextSlide, 5000);
})();

/* ── 6. GOLD PARTICLE CANVAS ── */
(function() {
  const container = document.getElementById('particles');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'particle-canvas';
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let particles = [];
  const W = () => canvas.width = container.offsetWidth;
  const H = () => canvas.height = container.offsetHeight;
  W(); H();

  window.addEventListener('resize', () => { W(); H(); });

  const GOLD_COLORS = ['rgba(212,175,55,0.7)','rgba(244,208,111,0.6)','rgba(255,235,150,0.5)','rgba(183,110,121,0.4)'];

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(Math.random() * 1.2 + 0.4),
      r: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.8 + 0.2,
      color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)],
      life: 1,
      decay: Math.random() * 0.003 + 0.001,
    };
  }

  for (let i = 0; i < 50; i++) {
    const p = createParticle();
    p.y = Math.random() * canvas.height;
    p.life = Math.random();
    particles.push(p);
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (particles.length < 80) particles.push(createParticle());

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      p.vy -= 0.002; // slight upward acceleration

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color.replace(/[\d.]+\)$/, `${p.life * p.opacity})`);
      ctx.fill();

      // sparkle cross
      if (p.r > 1.8) {
        ctx.strokeStyle = p.color.replace(/[\d.]+\)$/, `${p.life * 0.5})`);
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(p.x - p.r * 2.5, p.y);
        ctx.lineTo(p.x + p.r * 2.5, p.y);
        ctx.moveTo(p.x, p.y - p.r * 2.5);
        ctx.lineTo(p.x, p.y + p.r * 2.5);
        ctx.stroke();
      }

      if (p.life <= 0) particles.splice(i, 1);
    });

    requestAnimationFrame(animate);
  }
  animate();
})();

/* ── 7. MOUSE SPARKLE ── */
(function() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (Math.random() > 0.65) {
      const spark = document.createElement('div');
      spark.style.cssText = `
        position:absolute;
        left:${x}px; top:${y}px;
        width:6px; height:6px;
        border-radius:50%;
        background:${Math.random() > .5 ? '#D4AF37' : '#F4D06F'};
        pointer-events:none;
        z-index:5;
        transform:translate(-50%,-50%);
        animation:sparkFade .6s forwards;
      `;
      hero.appendChild(spark);
      setTimeout(() => spark.remove(), 700);
    }
  });

  // Inject sparkle animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes sparkFade {
      0%{opacity:1;transform:translate(-50%,-50%) scale(1)}
      100%{opacity:0;transform:translate(-50%,-50%) scale(0) translateY(-20px)}
    }
  `;
  document.head.appendChild(style);
})();

/* ── 8. SIMULATED GOLD RATE (with counting animation) ── */
(function() {
  const baseRates = { k22: 14810, k24: 16167, silver: 270 };

  function animateCount(el, target, prefix = '₹', suffix = '') {
    const start = parseInt(el.textContent.replace(/[^0-9]/g, '')) || 0;
    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      el.textContent = prefix + current.toLocaleString('en-IN') + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  function updateRates() {
    // Simulate slight price fluctuation ±0.3%
    const k22 = baseRates.k22 /* + Math.round((Math.random() - 0.5) * 40) */;
    const k24 = baseRates.k24 /* + Math.round((Math.random() - 0.5) * 50) */;
    const silver = baseRates.silver /* + Math.round((Math.random() - 0.5) * 2) */;

    const els = {
      'price-22k': k22, 'price-24k': k24, 'price-silver': silver,
      'sgb-22k': k22, 'sgb-24k': k24, 'sgb-silver': silver
    };

    Object.entries(els).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) animateCount(el, val, '₹', '');
    });
  }

  // Initial run after page loads
  setTimeout(updateRates, 1000);
  // Update every 5 minutes
  setInterval(updateRates, 5 * 60 * 1000);
})();

/* ── 9. AOS (Animate On Scroll) ── */
(function() {
  const elements = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();

/* ── 10. SCROLL: NAVBAR SHRINK + BACK TO TOP ── */
(function() {
  const navbar = document.getElementById('navbar');
  const floatTop = document.getElementById('floatTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;

    // Navbar compact
    if (navbar) {
      if (y > 80) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }

    // Back to top
    if (floatTop) {
      floatTop.style.display = y > 400 ? 'flex' : 'none';
    }
  });
})();

// Inject navbar scrolled style
const ns = document.createElement('style');
ns.textContent = '.navbar.scrolled .nav-inner{height:58px;} .navbar.scrolled{box-shadow:0 4px 32px rgba(212,175,55,.2);}';
document.head.appendChild(ns);

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── 11. EXIT POPUP ── */
(function() {
  let shown = sessionStorage.getItem('popup-shown');
  if (shown) return;

  // Show on mouse leave (desktop)
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 50 && !shown) {
      shown = true;
      sessionStorage.setItem('popup-shown', '1');
      document.getElementById('exitPopup').classList.add('active');
    }
  });

  // Show on mobile after 35 seconds
  setTimeout(() => {
    if (!shown) {
      shown = true;
      sessionStorage.setItem('popup-shown', '1');
      document.getElementById('exitPopup').classList.add('active');
    }
  }, 35000);
})();

function closePopup() {
  document.getElementById('exitPopup').classList.remove('active');
}

// Close on backdrop click
document.getElementById('exitPopup').addEventListener('click', function(e) {
  if (e.target === this) closePopup();
});

/* ── 12. SMOOTH SCROLL FOR ANCHOR LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const navH = document.getElementById('navbar').offsetHeight;
      const stickyH = document.querySelector('.sticky-gold-bar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - stickyH - 10;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── 13. GOLD RATE CARD HOVER GLOW ── */
document.querySelectorAll('.gold-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(212,175,55,0.12), var(--card-bg) 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

/* ── 14. LAZY IMAGE LOADING ── */
document.querySelectorAll('img').forEach(img => {
  img.setAttribute('loading', 'lazy');
});

/* ── 15. STICKY GOLD BAR SCROLLING TICKER (mobile) ── */
(function() {
  function checkMobile() {
    if (window.innerWidth <= 768) {
      document.querySelectorAll('.sgb-divider').forEach(d => d.style.display = 'block');
    }
  }
  checkMobile();
  window.addEventListener('resize', checkMobile);
})();

/* ── 16. COLLECTION CARD TILT EFFECT ── */
document.querySelectorAll('.coll-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    card.style.transform = `perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── 17. FOOTER CURRENT YEAR ── */
document.querySelectorAll('.footer-bottom p').forEach(el => {
  el.innerHTML = el.innerHTML.replace('2025', new Date().getFullYear());
});

/* ── 18. INSTAGRAM GRID HOVER PARALLAX ── */
document.querySelectorAll('.insta-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const img = item.querySelector('img');
    img.style.transform = `scale(1.12) translate(${x * 8}px,${y * 8}px)`;
  });
  item.addEventListener('mouseleave', () => {
    const img = item.querySelector('img');
    img.style.transform = '';
  });
});

console.log('%c💎 RKP Thangamaligai – Premium Jewellery Website', 'color:#D4AF37;font-size:16px;font-weight:bold;');
console.log('%c📞 Contact: +91 96552 97522', 'color:#888;font-size:12px;');
