/* ============================================================
   Scroll Animations — GSAP ScrollTrigger
   ============================================================ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  // The core overlapping & fade-out effect requested
  // As .content-overlay scrolls up, .hero-container fades out

  const heroContainer = document.querySelector('.hero-container');
  const contentOverlay = document.querySelector('.content-overlay');

  if (heroContainer && contentOverlay) {
    gsap.to(heroContainer, {
      opacity: 0.4,
      scrollTrigger: {
        trigger: contentOverlay,
        start: 'top bottom', // When the top of the white overlay hits the bottom of the viewport
        end: 'top 20%',      // When the top of the white overlay reaches 20% from the top of the viewport
        scrub: 0.5,          // Smooth scrubbing linked to scroll position
      }
    });
  }
}
