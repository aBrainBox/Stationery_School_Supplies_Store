/* ==========================================================================
   Stationery Store - GSAP & Scroll Reveal Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Fallback Scroll Observer for Reveal Animations
  const revealElements = document.querySelectorAll('.reveal-fade-up, .product-card, .category-card');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          if (window.gsap) {
            gsap.fromTo(entry.target, 
              { opacity: 0, y: 30 }, 
              { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
            );
          }
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }

  // GSAP Counter Animation for Stats
  const statNumbers = document.querySelectorAll('.stat-counter');
  if (statNumbers.length > 0 && window.gsap) {
    statNumbers.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target') || '100');
      gsap.to(counter, {
        innerText: target,
        duration: 2.5,
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: counter,
          start: 'top 85%'
        }
      });
    });
  }
});
