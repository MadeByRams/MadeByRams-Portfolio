// Dynamic year in footer
(function setFooterYear() {
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
})();

// Smooth scrolling for internal links with .js-scroll
(function enableSmoothScroll() {
  const links = document.querySelectorAll('a.js-scroll[href^="#"]');
  if (!links.length) return;

  links.forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      const header = document.querySelector('.site-header');
      if (header && header.classList.contains('nav-open')) {
        header.classList.remove('nav-open');
        const toggle = header.querySelector('.nav-toggle');
        if (toggle) {
          toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });
})();

// Mobile navigation toggle
(function setupMobileNav() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('primary-nav');

  if (!header || !toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    header.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
})();

// Scroll reveal for elements with .reveal
(function setupScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('reveal--visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealEls.forEach(el => observer.observe(el));
})();
