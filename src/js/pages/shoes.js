import '../../styles/main.css';
import '../../styles/components/shoes.css';

import gsap from 'gsap';

function initShoesPage() {
  const panes = document.querySelectorAll('.split-pane');

  panes.forEach(pane => {
    const bg = pane.querySelector('.split-pane__bg');
    const overlay = pane.querySelector('.split-pane__overlay');

    pane.addEventListener('mouseenter', () => {
      gsap.to(bg, {
        scale: 1.04,
        duration: 1.2,
        ease: 'power2.out'
      });
      gsap.to(overlay, {
        backgroundColor: 'rgba(0,0,0,0.05)',
        duration: 0.8,
        ease: 'power2.out'
      });
    });

    pane.addEventListener('mouseleave', () => {
      gsap.to(bg, {
        scale: 1,
        duration: 1.2,
        ease: 'power2.out'
      });
      gsap.to(overlay, {
        backgroundColor: 'rgba(0,0,0,0.15)',
        duration: 0.8,
        ease: 'power2.out'
      });
    });
  });

  console.log('✦ Shoes Page Initialized');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initShoesPage);
} else {
  initShoesPage();
}
