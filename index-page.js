/** Landing page */
const IndexPage = {
  init() {
    MindfulMementoApp.renderHeader('home');
    const grid = document.getElementById('featured-articles');
    if (!grid) return;
    const featured = MINDFUL_MEMENTO_DATA.articles.slice(0, 6);
    grid.innerHTML = featured
      .map(
        (a) => `
      <article class="blog-card reveal">
        <a class="blog-card__link" href="articles/${a.slug}.html">
          <div class="blog-card__image">
            <img src="${a.cardImage}" alt="${a.title}" loading="lazy">
          </div>
          <div class="blog-card__body">
            <span class="blog-category">${a.categoryLabel}</span>
            <h3>${a.title}</h3>
            <p>${a.excerpt}</p>
            <div class="blog-meta">
              <span>${MindfulMementoApp.formatDate(a.date)}</span>
              <span>${a.readTime}</span>
            </div>
          </div>
        </a>
      </article>`
      )
      .join('');

    const products = document.getElementById('featured-products');
    if (products) {
      products.innerHTML = MINDFUL_MEMENTO_DATA.products
        .slice(0, 3)
        .map(
          (p) => `
        <a class="product-card reveal product-card__link" href="${MMUtils.productUrl(p.slug)}">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="product-card__body">
            <span class="product-badge">${p.badge}</span>
            <h3>${p.name}</h3>
            <p class="product-price">${p.price}</p>
            <div class="product-rating">
              ${'<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating))}
              <span>${p.rating}</span>
            </div>
          </div>
        </a>`
        )
        .join('');
    }

    const heroSearch = document.getElementById('hero-search');
    const heroSearchBtn = document.getElementById('hero-search-btn');
    const goSearch = () => {
      const q = heroSearch?.value.trim();
      window.location.href = q ? `blog.html?q=${encodeURIComponent(q)}` : 'blog.html';
    };
    heroSearchBtn?.addEventListener('click', goSearch);
    heroSearch?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') goSearch();
    });

    MindfulMementoApp.initReveal();
  },
};

document.addEventListener('DOMContentLoaded', () => IndexPage.init());
