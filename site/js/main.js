/* Heights Lawn Pros — interactions */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initReveal();
    initCounters();
    initYear();
  });

  // -------- Year stamp --------
  function initYear() {
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  }

  // -------- Nav drawer + scroll style --------
  function initNav() {
    const nav = document.querySelector('.nav');
    const toggle = document.querySelector('.nav-toggle');
    const links = document.getElementById('primary-nav');
    if (!nav || !toggle || !links) return;

    const open = () => {
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
    };

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');
      isOpen ? close() : open();
    });

    // Close on link tap
    links.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a) close();
    });

    // Escape to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) close();
    });

    // Resize above breakpoint => close
    window.addEventListener('resize', () => {
      if (window.innerWidth > 720 && nav.classList.contains('open')) close();
    });

    // Add scrolled style after small offset
    const onScroll = () => {
      if (window.scrollY > 8) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // -------- Reveal-on-scroll, three-layer fallback (Gotcha #11) --------
  function initReveal() {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!els.length) return;

    if (reduceMotion) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    // Layer 1: IntersectionObserver
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: '0px 0px 50px 0px' });
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    // Layer 2: 600ms — reveal anything within 2x viewport
    setTimeout(() => {
      const vh = window.innerHeight;
      els.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 2) el.classList.add('is-visible');
      });
    }, 600);

    // Layer 3: 3s — force-reveal everything
    setTimeout(() => {
      els.forEach((el) => el.classList.add('is-visible'));
    }, 3000);
  }

  // -------- Count-up numbers (Gotcha #12) --------
  function initCounters() {
    const nums = Array.from(document.querySelectorAll('[data-count]'));
    if (!nums.length) return;

    if (reduceMotion) {
      nums.forEach((el) => settle(el));
      return;
    }

    const animate = (el) => {
      if (el.dataset.done === '1') return;
      const target = Number(el.dataset.count);
      if (!isFinite(target)) { settle(el); return; }
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        const v = Math.round(target * eased);
        el.textContent = v + suffix;
        if (t < 1) requestAnimationFrame(step);
        else { el.dataset.done = '1'; }
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      nums.forEach((el) => io.observe(el));
    } else {
      nums.forEach(animate);
    }

    // 2s settle fallback
    setTimeout(() => {
      nums.forEach((el) => { if (el.dataset.done !== '1') settle(el); });
    }, 2000);
  }

  function settle(el) {
    const target = Number(el.dataset.count);
    if (!isFinite(target)) return;
    const suffix = el.dataset.suffix || '';
    el.textContent = target + suffix;
    el.dataset.done = '1';
  }

  // -------- GSAP parallax (loaded async, may not exist yet) --------
  window.addEventListener('load', () => {
    if (reduceMotion) return;
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    // Subtle parallax on the hero visual
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
      gsap.to(heroVisual, {
        y: -40,
        scrollTrigger: {
          trigger: heroVisual,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Founder photo parallax — tiny, premium
    const founder = document.querySelector('.founder-photo');
    if (founder) {
      gsap.to(founder, {
        y: -30,
        scrollTrigger: {
          trigger: founder,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  });
})();
