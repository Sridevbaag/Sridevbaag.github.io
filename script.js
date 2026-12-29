// ================================================================
//  SRIDEV BAG — PORTFOLIO  |  script.js
// ================================================================
'use strict';

// ── Preloader ────────────────────────────────────────────────────
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (pre) setTimeout(() => pre.classList.add('hidden'), 600);
});

// ── EmailJS init ─────────────────────────────────────────────────
if (window.emailjs) emailjs.init('_EFUuHM3aoLfX2hL1');

// ── Scroll Progress Bar ──────────────────────────────────────────
const scrollBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total    = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollBar) scrollBar.style.width = `${total > 0 ? (scrolled / total) * 100 : 0}%`;
}, { passive: true });

// ── Header — shrink on scroll ────────────────────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Active nav link on scroll ────────────────────────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${target.id}`);
      });
    });
  },
  { threshold: 0.4 }
);
sections.forEach((s) => sectionObserver.observe(s));

// ── Mobile Menu ──────────────────────────────────────────────────
const menuBtn    = document.getElementById('menu-btn');
const mobileNav  = document.getElementById('mobile-nav');
const mobileClose= document.getElementById('mobile-close');
const mobLinks   = document.querySelectorAll('.mob-link');

function openMenu()  {
  if (!mobileNav) return;
  mobileNav.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  if (!mobileNav) return;
  mobileNav.classList.remove('open');
  document.body.style.overflow = '';
}

menuBtn?.addEventListener('click', openMenu);
mobileClose?.addEventListener('click', closeMenu);
mobLinks.forEach((l) => l.addEventListener('click', closeMenu));

// ── Theme Toggle ─────────────────────────────────────────────────
const themeBtn = document.getElementById('theme-toggle');
const body     = document.body;

// Restore saved preference
if (themeBtn && localStorage.getItem('theme') === 'light') {
  body.classList.add('light');
  themeBtn.querySelector('i').className = 'fas fa-moon';
}

themeBtn?.addEventListener('click', () => {
  body.classList.toggle('light');
  const isDark = !body.classList.contains('light');
  const icon   = themeBtn.querySelector('i');
  icon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ── Typing Animation ─────────────────────────────────────────────
const words   = [
  'Chrome Extensions.',
  'Android Apps.',
  'Web Experiences.',
  'Full Stack Projects.',
  'AI-powered Tools.',
  'Things that matter.',
];
let wIndex = 0, cIndex = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  if (!typedEl) return;
  const word = words[wIndex];

  if (!deleting) {
    typedEl.textContent = word.slice(0, cIndex + 1);
    cIndex++;
    if (cIndex === word.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
    setTimeout(type, 75);
  } else {
    typedEl.textContent = word.slice(0, cIndex - 1);
    cIndex--;
    if (cIndex === 0) {
      deleting = false;
      wIndex   = (wIndex + 1) % words.length;
      setTimeout(type, 300);
      return;
    }
    setTimeout(type, 40);
  }
}
setTimeout(type, 800);

// ── Reveal on Scroll ─────────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add('visible');
        revealObserver.unobserve(target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ── Custom Cursor ─────────────────────────────────────────────────
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  if (cursor) {
    cursor.style.left = `${mx}px`;
    cursor.style.top  = `${my}px`;
  }
});

function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  if (cursorFollower) {
    cursorFollower.style.left = `${fx}px`;
    cursorFollower.style.top  = `${fy}px`;
  }
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Scale cursor on interactive elements
document.querySelectorAll('a, button, .project-card, .contact-item').forEach((el) => {
  el.addEventListener('mouseenter', () => {
    if (!cursorFollower) return;
    cursorFollower.style.transform = 'translate(-50%,-50%) scale(1.8)';
    cursorFollower.style.borderColor = 'rgba(240,165,0,0.7)';
  });
  el.addEventListener('mouseleave', () => {
    if (!cursorFollower) return;
    cursorFollower.style.transform = 'translate(-50%,-50%) scale(1)';
    cursorFollower.style.borderColor = 'rgba(240,165,0,0.4)';
  });
});

// ── Smooth anchor scroll (offset for fixed header) ───────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = (header?.offsetHeight || 0) + 16;
    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: 'smooth',
    });
  });
});

// ── Contact Form — EmailJS ───────────────────────────────────────
const form       = document.getElementById('contact-form');
const statusEl   = document.getElementById('form-status');
const submitBtn  = form?.querySelector('.form-submit');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!submitBtn || !statusEl || !window.emailjs) {
    if (statusEl) { statusEl.textContent = 'Contact form is temporarily unavailable. Please email me directly.'; statusEl.className = 'error'; }
    return;
  }
  const btnText = submitBtn.querySelector('.btn-text');
  if (!btnText) return;
  const origText = btnText.textContent;

  // Loading state
  btnText.textContent = 'Sending…';
  submitBtn.disabled  = true;
  statusEl.textContent = '';
  statusEl.className   = '';

  const params = {
    user_name:  document.getElementById('user_name').value.trim(),
    user_email: document.getElementById('user_email').value.trim(),
    message:    document.getElementById('message').value.trim(),
    time:       new Date().toLocaleString(),
  };

  try {
    await emailjs.send('service_pvz4gue', 'template_qw3qgg6', params);
    statusEl.textContent = '✅ Message sent! I\'ll reply within 24 hours.';
    statusEl.className   = 'success';
    form.reset();
  } catch (err) {
    console.error('EmailJS error:', err);
    statusEl.textContent = '❌ Something went wrong. Try emailing directly.';
    statusEl.className   = 'error';
  } finally {
    btnText.textContent = origText;
    submitBtn.disabled  = false;
    setTimeout(() => {
      statusEl.textContent = '';
      statusEl.className   = '';
    }, 6000);
  }
});

// ── Stats counter animation ──────────────────────────────────────
function animateCounter(el, target, duration = 1200) {
  const isSymbol = isNaN(parseInt(target));
  if (isSymbol) return;

  const end   = parseInt(target);
  const step  = end / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= end) {
      el.textContent = target; // Keep original (e.g. "3+" or "6")
      clearInterval(timer);
      return;
    }
    el.textContent = Math.floor(current);
  }, 16);
}

// Trigger counters when About section enters view
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.querySelectorAll('.stat-num').forEach((el) => {
        animateCounter(el, el.textContent);
      });
      statsObserver.unobserve(target);
    });
  },
  { threshold: 0.4 }
);

const aboutSection = document.getElementById('about');
if (aboutSection) statsObserver.observe(aboutSection);


// ── Command palette (Ctrl/Cmd + K) ───────────────────────────────
(() => {
  const overlay = document.getElementById('command-overlay');
  const trigger = document.getElementById('quick-open');
  const input = document.getElementById('command-input');
  const list = document.getElementById('command-list');
  if (!overlay || !trigger || !input || !list) return;

  let previousFocus = null;
  const getItems = () => [...list.querySelectorAll('.command-item')]
    .filter(item => !item.hidden);

  function openPalette() {
    previousFocus = document.activeElement;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('palette-open');
    input.value = '';
    filterItems('');
    window.setTimeout(() => input.focus(), 30);
  }
  function closePalette() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('palette-open');
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  }
  function filterItems(query) {
    const q = query.trim().toLowerCase();
    [...list.querySelectorAll('.command-item')].forEach(item => {
      item.hidden = !item.textContent.toLowerCase().includes(q);
      item.classList.remove('selected');
    });
    const first = getItems()[0];
    if (first) first.classList.add('selected');
  }
  function selectItem(item) {
    if (!item) return;
    const target = item.dataset.target;
    const action = item.dataset.action;
    const href = item.getAttribute('href');
    closePalette();
    if (target) document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    if (action === 'theme') document.getElementById('theme-toggle')?.click();
    if (href) window.open(href, '_blank', 'noopener');
  }

  trigger.addEventListener('click', openPalette);
  overlay.addEventListener('click', event => {
    if (event.target === overlay) closePalette();
  });
  input.addEventListener('input', () => filterItems(input.value));
  list.addEventListener('click', event => {
    const item = event.target.closest('.command-item');
    if (item) selectItem(item);
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      overlay.classList.contains('open') ? closePalette() : openPalette();
    }
    if (!overlay.classList.contains('open')) return;
    if (event.key === 'Escape') closePalette();
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const items = getItems();
      if (!items.length) return;
      let index = items.findIndex(item => item.classList.contains('selected'));
      index = (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach(item => item.classList.remove('selected'));
      items[index].classList.add('selected');
      items[index].scrollIntoView({ block: 'nearest' });
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      selectItem(getItems().find(item => item.classList.contains('selected')));
    }
  });
})();

// ── Project filters ──────────────────────────────────────────────
(() => {
  const filters = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card[data-category]');
  if (!filters.length || !cards.length) return;

  filters.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filters.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(card => {
        const visible = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('filtered-out', !visible);
        card.setAttribute('aria-hidden', String(!visible));
      });
    });
  });
})();

// ── Back to top ──────────────────────────────────────────────────
(() => {
  const button = document.getElementById('back-to-top');
  if (!button) return;
  const update = () => button.classList.toggle('visible', window.scrollY > 520);
  window.addEventListener('scroll', update, { passive: true });
  update();
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
