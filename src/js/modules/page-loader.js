/* ============================================================
   Page Loader — Omar Capalbo Portfolio
   Luxury-style intro animation on page load
   ============================================================ */

import gsap from 'gsap';

export function initPageLoader() {
  const loader = document.querySelector('.page-loader');
  const loaderText = document.querySelector('.page-loader__text');
  
  if (!loader) return Promise.resolve();

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      onComplete: () => {
        loader.style.pointerEvents = 'none';
        resolve();
      },
    });

    // Text fades in
    tl.fromTo(
      loaderText,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    // Hold
    tl.to({}, { duration: 0.6 });

    // Loader slides up
    tl.to(loader, {
      yPercent: -100,
      duration: 1,
      ease: 'power4.inOut',
    });

    // Text fades during slide
    tl.to(
      loaderText,
      { opacity: 0, duration: 0.3, ease: 'power2.in' },
      '-=0.8'
    );
  });
}

/**
 * Intro animation after loader — animate hero elements
 */
export function initHeroAnimation() {
  const heroTitle = document.querySelector('.hero__title');
  const heroSubtitle = document.querySelector('.hero__subtitle');
  const heroImage = document.querySelector('.hero__background img');
  const scrollIndicator = document.querySelector('.hero__scroll-indicator');

  const tl = gsap.timeline({ delay: 0.2 });

  // Hero image zoom out
  if (heroImage) {
    tl.fromTo(
      heroImage,
      { scale: 1.15 },
      { scale: 1, duration: 2, ease: 'power2.out' },
      0
    );
  }

  // Title reveal
  if (heroTitle) {
    tl.fromTo(
      heroTitle,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      0.3
    );
  }

  // Subtitle reveal
  if (heroSubtitle) {
    tl.fromTo(
      heroSubtitle,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.6
    );
  }

  // Scroll indicator
  if (scrollIndicator) {
    tl.fromTo(
      scrollIndicator,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'power2.out' },
      1.2
    );

    // Infinite pulse on scroll line
    const scrollLine = scrollIndicator.querySelector('.hero__scroll-line');
    if (scrollLine) {
      gsap.to(scrollLine, {
        scaleY: 0.4,
        transformOrigin: 'top center',
        duration: 1.2,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
        delay: 2,
      });
    }
  }
}
