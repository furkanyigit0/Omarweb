/* ============================================================
   Main Entry — Omar Capalbo Portfolio
   ============================================================ */

import './styles/main.css';
import './styles/components/homepage.css';

import { initSmoothScroll } from './js/modules/smooth-scroll.js';
import { initScrollAnimations } from './js/modules/scroll-animations.js';

function init() {
  // 1. Initialize Lenis smooth scroll
  initSmoothScroll();

  // 2. Scroll-triggered reveal animations (Fade-out effect)
  initScrollAnimations();

  console.log('✦ Omar Capalbo Portfolio — Initialized');
}

// Boot when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
