// ===== NAVBAR SCROLL EFFECT =====
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});


// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);

  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

// Run counters when hero is visible
const counters = document.querySelectorAll('.stat-num[data-count]');
let countersStarted = false;

const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        animateCounter(counter, target);
      });
    }
  });
}, { threshold: 0.4 });

const heroSection = document.querySelector('.hero');
if (heroSection) heroObserver.observe(heroSection);


// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll(
  '.service-card, .work-card, .section-label, .section-title, .section-sub, .contact-form'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));


// ===== SERVICE CARD MOUSE GLOW =====
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(201,245,66,0.07), #16161f 60%)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});


// ===== SMOOTH NAV SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ===== CONTACT FORM SUBMIT =====
const submitBtn = document.getElementById('submitBtn');
const toast = document.getElementById('toast');

submitBtn.addEventListener('click', () => {
  const inputs = document.querySelectorAll('.form-input, .form-textarea');
  let allFilled = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      allFilled = false;
      input.style.borderColor = 'rgba(255,80,80,0.5)';
      setTimeout(() => { input.style.borderColor = ''; }, 2000);
    }
  });

  if (!allFilled) return;

  // Show toast
  toast.classList.add('show');
  inputs.forEach(input => { input.value = ''; });

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
});


// ===== TYPING EFFECT in Hero =====
const phrases = [
  'Digital Experiences',
  'Creative Websites',
  'Bold Interfaces',
  'Modern Products'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.querySelector('h1 span');

function typeEffect() {
  if (!typingEl) return;

  const current = phrases[phraseIndex];

  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

// Start typing after hero animation
setTimeout(typeEffect, 1800);


// ===== CURSOR GLOW (desktop only) =====
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,245,66,0.04) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}