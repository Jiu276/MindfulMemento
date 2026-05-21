/** Products listing & detail */
const ProductsPage = {
  initList() {
    MindfulMementoApp.renderHeader('products');
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    grid.innerHTML = MINDFUL_MEMENTO_DATA.products
      .map(
        (p, i) => `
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
          <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0.5rem;">${p.excerpt}</p>
        </div>
      </a>`
      )
      .join('');
    MindfulMementoApp.initReveal();
  },

  initDetail() {
    MindfulMementoApp.renderHeader('products');
    const slug = MMUtils.getProductSlug();
    const product = slug ? MindfulMementoApp.getProductBySlug(slug) : null;
    const root = document.getElementById('product-root');
    if (!product || !root) {
      if (root) root.innerHTML = '<div class="container empty-state" style="padding:120px 0;"><p>Product not found.</p><a href="products.html">Back to Products</a></div>';
      return;
    }
    document.title = `${product.name} | MindfulMemento`;
    const stars = '<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating));
    const gallery = (product.gallery || [])
      .map((src) => `<img src="${src}" alt="${product.name}" loading="lazy">`)
      .join('');
    const related = product.relatedArticle
      ? MINDFUL_MEMENTO_DATA.articles.find((a) => a.slug === product.relatedArticle)
      : null;

    root.innerHTML = `
      <div class="article-detail">
        <div class="container">
          <nav class="breadcrumb">
            <a href="index.html">Home</a>
            <i class="fas fa-chevron-right"></i>
            <a href="products.html">Products</a>
            <i class="fas fa-chevron-right"></i>
            <span>${product.category}</span>
          </nav>
          <header class="article-header-block reveal">
            <span class="product-badge">${product.badge}</span>
            <h1>${product.name}</h1>
            <p class="article-subtitle">${product.excerpt}</p>
            <p class="product-price" style="font-size:1.5rem;margin-bottom:0.5rem;">${product.price}</p>
            <div class="product-rating">${stars}<span>${product.rating} / 5</span></div>
          </header>
          <div class="featured-image-wrap reveal">
            <img src="${product.heroImage}" alt="${product.name}">
          </div>
          <div class="content-wrapper">
            <div class="article-body reveal">
              <p class="lead">${product.description}</p>
              <div class="pros-cons">
                <div class="pros">
                  <h3>Pros</h3>
                  <ul>${product.pros.map((x) => `<li>${x}</li>`).join('')}</ul>
                </div>
                <div class="cons">
                  <h3>Cons</h3>
                  <ul>${product.cons.map((x) => `<li>${x}</li>`).join('')}</ul>
                </div>
              </div>
              ${gallery ? `<div class="product-gallery">${gallery}</div>` : ''}
              <h2>Our verdict</h2>
              <p>${product.verdict}</p>
              ${related ? `<p><a href="article.html?slug=${related.slug}" class="btn btn-gradient">Read full review: ${related.title}</a></p>` : ''}
            </div>
            <aside>
              <div class="sidebar-widget">
                <h3>Quick specs</h3>
                <ul class="takeaways-list">
                  <li>Category: ${product.category}</li>
                  <li>Rating: ${product.rating}/5</li>
                  <li>Price: ${product.price}</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>`;
    MindfulMementoApp.initReveal();
  },
};
