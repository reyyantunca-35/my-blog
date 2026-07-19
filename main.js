// ==========================================
//  Reyyan Blog - main.js
// ==========================================

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// --- Hamburger menu ---
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
// Close nav when link clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// --- Smooth scroll active link highlight ---
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navItems.forEach(a => {
    a.classList.remove('active-nav');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active-nav');
  });
});

// --- Scroll reveal ---
const revealEls = document.querySelectorAll(
  '.interest-card, .blog-card, .timeline-item, .skill-item, .stat-item, ' +
  '.contact-card, .about-text-col, .python-intro-card, .quote-card, .about-img-frame'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
      }
    });
  },
  { threshold: 0.1 }
);
revealEls.forEach(el => observer.observe(el));

// --- Contact form ---
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.querySelector('#contact-form .btn');
  btn.textContent = 'Gönderiliyor... 🌿';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById('form-success').classList.add('show');
    document.getElementById('contact-form').reset();
    btn.textContent = 'Gönder 🌿';
    btn.disabled = false;
    setTimeout(() => document.getElementById('form-success').classList.remove('show'), 5000);
  }, 1200);
}

// --- Typing effect on hero name ---
(function () {
  const taglines = [
    'Hayatı Renklerle, Seslerle ve Doğayla Hissediyorum',
    'Resim Çiziyorum, Müzik Dinliyorum, Keşfediyorum',
    '32 Ders Python Tamamlandı! 🐍',
    'Doğayı Seviyorum, Dünyayı Keşfediyorum ✈️',
  ];
  let tlIdx = 0, charIdx = 0, deleting = false;
  const el = document.querySelector('.hero-tagline');
  if (!el) return;

  function type() {
    const current = taglines[tlIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 2800);
        return;
      }
      setTimeout(type, 45);
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        tlIdx = (tlIdx + 1) % taglines.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 22);
    }
  }
  setTimeout(type, 1500);
})();

// --- Cursor glow effect ---
(function () {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px;
    background: radial-gradient(circle, rgba(74,222,128,0.06) 0%, transparent 70%);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);
  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();

// --- Chip click sparkle ---
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.style.transform = 'scale(1.2)';
    chip.style.background = 'rgba(74,222,128,0.3)';
    setTimeout(() => {
      chip.style.transform = '';
      chip.style.background = '';
    }, 300);
  });
});

// --- Counter animation for stats ---
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const isNum = !isNaN(parseInt(target));
  if (!isNum) return;
  const end = parseInt(target);
  const duration = 1500;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * end) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const txt = el.textContent;
      if (txt === '32') animateCounter(el, '32');
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => statsObserver.observe(el));
