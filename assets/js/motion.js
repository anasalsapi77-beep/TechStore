/* Optional cinematic motion. No-ops entirely for reduced-motion or touch users. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  const root = document.documentElement;
  root.classList.add('js-motion');

  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const tiltSelector = '.product-card, .category-card, .detail-art, .hero-visual';
  const magneticSelector = '.btn, .underlined-link, .hero-text-link, .icon-button';
  const revealSelector = '.reveal, .section-heading, .category-card, .product-card, .feature-card, .quote-card, .editorial-panel, .summary-card, .checkout-form, .contact-form, .contact-intro, .order-success';

  /* Scroll reveals, including nodes rendered after the initial script pass. */
  const revealNodes = new WeakSet();
  let revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
  }
  function observeReveals(scope = document) {
    const nodes = scope.matches?.(revealSelector) ? [scope] : [...scope.querySelectorAll(revealSelector)];
    nodes.forEach((node, index) => {
      if (revealNodes.has(node)) return;
      revealNodes.add(node);
      node.style.transitionDelay = `${Math.min(index, 6) * 55}ms`;
      if (revealObserver) revealObserver.observe(node);
      else node.classList.add('is-revealed');
    });
  }
  observeReveals();
  if ('MutationObserver' in window) {
    const mutationObserver = new MutationObserver(mutations => {
      mutations.forEach(mutation => mutation.addedNodes.forEach(node => {
        if (node.nodeType === 1) observeReveals(node);
      }));
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
  }

  if (!finePointer) return;

  /* Soft cursor aura. */
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.append(glow);
  let glowX = 0, glowY = 0, glowFrame = 0;
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    glowX = event.clientX; glowY = event.clientY; glow.classList.add('is-active');
    if (glowFrame) return;
    glowFrame = requestAnimationFrame(() => {
      glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      glowFrame = 0;
    });
  }, { passive: true });
  document.addEventListener('pointerleave', () => glow.classList.remove('is-active'));

  /* Pointer-tracked 3D tilt and light on cards/art. */
  let tiltTarget = null;
  function resetTilt(node) {
    if (!node) return;
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
    node.style.setProperty('--mx', '50%');
    node.style.setProperty('--my', '50%');
    node.style.setProperty('--lift', '0px');
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const node = event.target.closest?.(tiltSelector);
    if (!node) { if (tiltTarget) { resetTilt(tiltTarget); tiltTarget = null; } return; }
    if (tiltTarget && tiltTarget !== node) resetTilt(tiltTarget);
    tiltTarget = node;
    const rect = node.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    node.style.setProperty('--rx', `${(0.5 - py) * 9}deg`);
    node.style.setProperty('--ry', `${(px - 0.5) * 12}deg`);
    node.style.setProperty('--mx', `${px * 100}%`);
    node.style.setProperty('--my', `${py * 100}%`);
    node.style.setProperty('--lift', '-4px');
  }, { passive: true });
  document.addEventListener('pointerleave', () => { if (tiltTarget) { resetTilt(tiltTarget); tiltTarget = null; } });

  /* Magnetic buttons. */
  let magneticTarget = null;
  function resetMagnetic(node) {
    if (!node) return;
    node.style.setProperty('--mag-x', '0px');
    node.style.setProperty('--mag-y', '0px');
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const node = event.target.closest?.(magneticSelector);
    if (!node) { if (magneticTarget) { resetMagnetic(magneticTarget); magneticTarget = null; } return; }
    if (magneticTarget && magneticTarget !== node) resetMagnetic(magneticTarget);
    magneticTarget = node;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty('--mag-x', `${px * 7}px`);
    node.style.setProperty('--mag-y', `${py * 5}px`);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { if (magneticTarget) { resetMagnetic(magneticTarget); magneticTarget = null; } });

  /* Hero depth tied to scroll. */
  const grid = document.querySelector('.hero-gridline');
  const orbit = document.querySelector('.orbit-two');
  if (grid || orbit) {
    let scrollFrame = 0;
    const update = () => {
      const y = window.scrollY;
      if (grid) grid.style.setProperty('--parallax', `${Math.min(y * 0.12, 70)}px`);
      if (orbit) orbit.style.setProperty('--spin', `${y * 0.22}deg`);
      scrollFrame = 0;
    };
    window.addEventListener('scroll', () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(update);
    }, { passive: true });
    update();
  }
})();
