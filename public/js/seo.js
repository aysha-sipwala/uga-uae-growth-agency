// Enhancement only. The native form controls and disclosures work without this.
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const once = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('seo-illustrate');
      once.unobserve(entry.target);
    }
  }, { threshold: 0.25 });
  document.querySelectorAll('.seo-system .seo-art').forEach(art => once.observe(art));
})();
