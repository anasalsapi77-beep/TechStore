/* Editorial motion layer: restrained tilt, magnetic actions and scroll reveals.
   Opt-in: adds .js-motion only when fine motion is welcome, and fully no-ops
   under prefers-reduced-motion. Depth stays subtle (max ~3.5deg) so the
   gallery layout and typography remain the stars. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  const root = document.documentElement;
  root.classList.add('js-motion');

  /* Scroll reveals for headings, cards and editorial blocks (never forms or totals). */
  const revealSelector = '.reveal, .section-heading, .category-card, .editorial-inner';
  const revealNodes = new WeakSet();
  let revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  }
  function observeReveals(scope = document) {
    const nodes = scope.matches?.(revealSelector) ? [scope] : [...scope.querySelectorAll(revealSelector)];
    nodes.forEach((node, index) => {
      if (revealNodes.has(node)) return;
      revealNodes.add(node);
      node.classList.add('reveal');
      node.style.transitionDelay = `${(index % 3) * 40}ms`;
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

  /* Fine pointers only from here on. */
  if (!window.matchMedia('(pointer: fine)').matches) return;

  /* Pointer-tracked 3D tilt on cards, product art and the hero stage. */
  const tiltSelector = '.product-card, .category-card, .detail-art, .hero-frame';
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
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const node = event.target.closest?.(tiltSelector);
    if (!node) { if (tiltTarget) { resetTilt(tiltTarget); tiltTarget = null; } return; }
    if (tiltTarget && tiltTarget !== node) resetTilt(tiltTarget);
    tiltTarget = node;
    const rect = node.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    node.style.setProperty('--rx', `${((0.5 - py) * 5).toFixed(2)}deg`);
    node.style.setProperty('--ry', `${((px - 0.5) * 7).toFixed(2)}deg`);
    node.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    node.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    node.style.setProperty('--lift', '-4px');
  }, { passive: true });
  document.addEventListener('pointerleave', () => { if (tiltTarget) { resetTilt(tiltTarget); tiltTarget = null; } });

  /* Subtle magnetic pull for primary actions. */
  const magneticSelector = '.btn, .underlined-link, .hero-text-link, .icon-button, .newsletter-form button';
  let magneticTarget = null;
  function resetMagnetic(node) {
    if (!node) return;
    node.style.setProperty('--mag-x', '0px');
    node.style.setProperty('--mag-y', '0px');
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const node = event.target.closest?.(magneticSelector);
    if (!node) { if (magneticTarget) { resetMagnetic(magneticTarget); magneticTarget = null; } return; }
    if (magneticTarget && magneticTarget !== node) resetMagnetic(magneticTarget);
    magneticTarget = node;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty('--mag-x', `${(px * 5).toFixed(2)}px`);
    node.style.setProperty('--mag-y', `${(py * 3).toFixed(2)}px`);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { if (magneticTarget) { resetMagnetic(magneticTarget); magneticTarget = null; } });
})();
