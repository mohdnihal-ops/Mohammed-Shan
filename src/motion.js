import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wraps each reveal target in an overflow mask so Apple display headlines slide up smoothly.
 */
function initHeadlineReveals() {
  const targets = document.querySelectorAll('[data-reveal-line]');
  targets.forEach((el) => {
    if (el.closest('#about')) return;
    const inner = document.createElement('span');
    inner.className = 'reveal-line-inner';
    while (el.firstChild) {
      inner.appendChild(el.firstChild);
    }
    el.classList.add('reveal-line-mask');
    el.appendChild(inner);

    gsap.from(inner, {
      yPercent: 105,
      opacity: 0,
      duration: 0.95,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true,
      },
    });
  });
}

/**
 * Physical depth scale-in on portrait, showreel screen, and gallery frames.
 */
function initMediaScaling() {
  const portrait = document.querySelector('.about-portrait');
  if (portrait && !portrait.closest('#about')) {
    gsap.from(portrait, {
      scale: 0.88,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: portrait,
        start: 'top 86%',
        once: true,
      },
    });
  }

  const mediaTargets = document.querySelectorAll('[data-scale-reveal]');
  mediaTargets.forEach((media) => {
    if (media.classList.contains('about-portrait')) return;
    gsap.fromTo(
      media,
      { scale: 1.08 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: media,
          start: 'top 95%',
          end: 'bottom 25%',
          scrub: true,
        },
      }
    );
  });
}

/**
 * Staggered entrance for About columns, Credits rows, Experience rows, and Toolkit lists.
 */
function initListReveals() {
  const groups = document.querySelectorAll('[data-reveal-group]');
  groups.forEach((group) => {
    if (group.closest('#about')) return;
    const items = group.querySelectorAll('[data-reveal-item]');
    if (!items.length) return;

    gsap.from(items, {
      opacity: 0,
      y: 26,
      duration: 0.8,
      stagger: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 84%',
        once: true,
      },
    });
  });
}

/**
 * Wires smooth anchor scrolling via Lenis (falling back to native anchor jumps).
 */
export function initSmoothLinks(getLenis) {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const lenis = getLenis?.();
      if (lenis) {
        lenis.scrollTo(targetEl, { duration: 1.2 });
      } else {
        targetEl.scrollIntoView({ behavior: 'auto' });
      }
    });
  });
}

function initHeaderContrast(getLenis) {
  const header = document.querySelector('.site-header');
  const creamSections = Array.from(document.querySelectorAll('.surface-cream'));
  if (!header || !creamSections.length) return;

  const heroStage = document.querySelector('.hero-stage');
  const heroTrack = document.querySelector('.hero-track');
  const lightSurfaces = heroTrack ? [heroTrack, ...creamSections] : creamSections;

  const updateContrast = () => {
    const headerHeight = header.getBoundingClientRect().height || 60;
    const probeY = headerHeight * 0.5;
    const heroOpacity = heroStage ? Number.parseFloat(getComputedStyle(heroStage).opacity || '1') : 0;
    const onCream =
      heroOpacity < 0.45 &&
      lightSurfaces.some((sec) => {
        const rect = sec.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom >= probeY;
      });
    header.classList.toggle('is-light-bg', onCream);
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };

  ScrollTrigger.addEventListener('scrollEnd', updateContrast);
  ScrollTrigger.addEventListener('refresh', updateContrast);
  window.addEventListener('scroll', updateContrast, { passive: true });
  getLenis?.()?.on?.('scroll', updateContrast);
  updateContrast();
}

export function initSectionMotion(getLenis) {
  initHeaderContrast(getLenis);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  initHeadlineReveals();
  initMediaScaling();
  initListReveals();
}
