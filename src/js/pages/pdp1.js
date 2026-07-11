import '../../styles/main.css';
import '../../styles/components/pdp1.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  
  // Select all elements that should reveal on scroll in the gallery
  const revealElements = document.querySelectorAll('.gsap-reveal');

  revealElements.forEach(el => {
    // Initial state
    gsap.set(el, {
      opacity: 0,
      y: 40 // Slide up effect
    });

    // Animate to visible when in viewport
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 90%', // Trigger when top of element hits 90% down the viewport
        toggleActions: 'play none none none' // Only play once
      },
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out'
    });
  });

});
