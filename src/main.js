import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './styles/tokens.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/sections.css';

import { siteContent } from './content.js';
import { renderHeader, initHeader } from './components/header.js';
import { renderHero, initHero } from './components/hero.js';
import {
  renderAbout,
  renderShowreel,
  renderReelFrames,
  renderCredits,
  renderExperienceAndToolkit,
  renderContact,
  initShowreel,
  initBreakdownSlider,
} from './components/sections.js';
import { initSectionMotion, initSmoothLinks } from './motion.js';

gsap.registerPlugin(ScrollTrigger);

const app = document.getElementById('app');

app.innerHTML = `
  ${renderHeader(siteContent)}
  <main id="main-content">
    ${renderHero(siteContent)}
    ${renderAbout(siteContent)}
    ${renderShowreel(siteContent)}
    ${renderReelFrames(siteContent)}
    ${renderCredits(siteContent)}
    ${renderExperienceAndToolkit(siteContent)}
    ${renderContact(siteContent)}
  </main>
`;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;

if (!prefersReducedMotion) {
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
}

initHeader({ getLenis: () => lenis });
initHero(siteContent);
initShowreel();
initBreakdownSlider();
initSmoothLinks(() => lenis);
initSectionMotion(() => lenis);

// Ensure ScrollTrigger recalculates once web fonts settle
if (document.fonts?.ready) {
  document.fonts.ready.then(() => {
    ScrollTrigger.refresh();
  });
}
