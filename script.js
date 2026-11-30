/**
 * Prince Charles Jubilee School
 * Interactive behavior
 */

(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const inquiryForm = document.getElementById('inquiry-form');
  const yearEl = document.getElementById('current-year');

  // ---- Current year ----
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Sticky header shadow ----
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Mobile navigation ----
  const closeNav = () => {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
    navMenu.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  };

  const openNav = () => {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close navigation menu');
    navMenu.classList.add('is-open');
    document.body.classList.add('nav-open');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      expanded ? closeNav() : openNav();
    });

    navLinks.forEach(link => link.addEventListener('click', closeNav));

    document.addEventListener('click', (e) => {
      if (!navMenu.classList.contains('is-open')) return;
      const within = navMenu.contains(e.target) || navToggle.contains(e.target);
      if (!within) closeNav();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) closeNav();
    });
  }

  // ---- Active nav link on scroll ----
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const setActiveLink = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = '';
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isActive = href === `#${currentId}`;
      link.classList.toggle('is-active', isActive);
    });
  };
  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  // ---- Inquiry / Visit form -> WhatsApp ----
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const parentName = document.getElementById('parent-name').value.trim();
      const childInfo = document.getElementById('child-info').value.trim();
      const inquiryType = document.getElementById('inquiry-type').value;
      const preferredDay = document.getElementById('preferred-day').value;
      const message = document.getElementById('additional-message').value.trim();
      const feedback = document.getElementById('form-feedback');

      if (!parentName || !childInfo || !inquiryType || !preferredDay) {
        if (feedback) {
          feedback.textContent = 'Please fill in all required fields so we can assist you properly.';
          feedback.className = 'form-feedback form-feedback--error';
        }
        return;
      }

      const lines = [
        'Hello Prince Charles Jubilee School,',
        '',
        'I would like to make an inquiry.',
        '',
        `*Parent/Guardian Name:* ${parentName}`,
        `*Child's Name & Age/Class Level:* ${childInfo}`,
        `*Inquiry Type:* ${inquiryType}`,
        `*Preferred Day:* ${preferredDay}`
      ];

      if (message) {
        lines.push(`*Additional Message:* ${message}`);
      }

      lines.push('', 'Thank you.');

      const text = lines.join('\n');
      const url = `https://wa.me/233530200388?text=${encodeURIComponent(text)}`;

      if (feedback) {
        feedback.textContent = 'Opening WhatsApp with your inquiry...';
        feedback.className = 'form-feedback form-feedback--success';
      }

      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // ---- Reveal on scroll (subtle) ----
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }
})();