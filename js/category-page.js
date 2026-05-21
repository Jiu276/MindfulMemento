/** Category archive pages (technology, home-living, etc.) */
document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.PAGE_CATEGORY;
  if (!cfg || !cfg.id) return;
  BlogPage.category = cfg.id;
  BlogPage.pageFile = cfg.pageFile || `${cfg.id}.html`;
  BlogPage.init();
});
