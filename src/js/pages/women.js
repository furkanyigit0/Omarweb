import '../../styles/main.css';
import '../../styles/components/women.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  
  // Select all elements that should reveal on scroll
  const revealElements = document.querySelectorAll('.gsap-reveal');

  revealElements.forEach(el => {
    // Determine the animation type based on the element
    const isVideo = el.classList.contains('women-hero');
    const isProduct = el.classList.contains('product-item');
    
    // Initial state
    gsap.set(el, {
      opacity: 0,
      y: isVideo ? 0 : (isProduct ? 30 : 50) // Less movement for products, no movement for hero
    });

    // Animate to visible when in viewport
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%', // Trigger when top of element hits 85% down the viewport
        toggleActions: 'play none none none' // Only play once
      },
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out'
    });
  });

});
