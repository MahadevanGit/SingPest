(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const selector = '.pest-tile, .service-card, .service-detail, .section-heading, .gallery-heading, .gallery-bottom, .hero-content, .hero-side, .help-image, .help-copy, .contact-inner, .services-intro-inner > *, .service-enquiry, .methods .container, .contact-hero-inner > *, .contact-layout > *, .footer-grid > *';
  const elements = document.querySelectorAll(selector);
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  elements.forEach(element => {
    const siblings = [...element.parentElement.children].filter(sibling => sibling.matches(selector));
    element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element) % 3, 2) * 200}ms`);
    element.classList.add('reveal');
    observer.observe(element);
  });
  document.documentElement.classList.add('reveal-ready');
})();
