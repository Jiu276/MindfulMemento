/** URL helpers & image fallbacks */
const MMUtils = {
  /** Build a verified Unsplash image URL */
  img(photoId, width = 800, height = null) {
    const h = height ? `&h=${height}` : '';
    return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}${h}&q=80`;
  },

  getArticleSlug() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('slug');
    if (fromQuery) return decodeURIComponent(fromQuery.trim());

    const hash = window.location.hash.replace(/^#\/?/, '').trim();
    if (hash) return decodeURIComponent(hash);

    const pathMatch = window.location.pathname.match(/\/articles?\/([^/]+?)(?:\.html)?\/?$/i);
    if (pathMatch) return decodeURIComponent(pathMatch[1]);

    return null;
  },

  getProductSlug() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('slug');
    if (fromQuery) return decodeURIComponent(fromQuery.trim());
    const hash = window.location.hash.replace(/^#\/?/, '').trim();
    if (hash) return decodeURIComponent(hash);
    return null;
  },

  articleUrl(slug) {
    return `articles/${encodeURIComponent(slug)}.html`;
  },

  productUrl(slug) {
    return `product.html?slug=${encodeURIComponent(slug)}`;
  },

  initImageFallback() {
    const fallback = this.img('1498050108023-c5249f4df085', 800);
    document.addEventListener(
      'error',
      (e) => {
        const el = e.target;
        if (el.tagName !== 'IMG' || el.dataset.fallbackApplied) return;
        el.dataset.fallbackApplied = '1';
        el.src = fallback;
      },
      true
    );
  },
};
