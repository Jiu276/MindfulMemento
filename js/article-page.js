/** Article detail page */
const ArticlePage = {
  init() {
    MindfulMementoApp.renderHeader('blog');
    const root = document.getElementById('article-root');

    if (typeof MINDFUL_MEMENTO_DATA === 'undefined') {
      if (root) {
        root.innerHTML = `<div class="container empty-state" style="padding:120px 0;">
          <p>Could not load site data. Please run via a local server (e.g. <code>npx serve .</code>) and ensure <code>js/data.js</code> is reachable.</p>
          <a href="blog.html">Back to Blog</a></div>`;
      }
      return;
    }

    const slug = MMUtils.getArticleSlug();
    const article = slug ? MindfulMementoApp.getArticleBySlug(slug) : null;

    if (!article || !root) {
      if (root) {
        root.innerHTML = `<div class="container empty-state" style="padding:120px 0;">
          <p>Article not found${slug ? ` (“${slug}”)` : ''}.</p>
          <p style="margin-top:0.5rem;font-size:0.9rem;color:var(--text-muted);">Pick a post from the <a href="blog.html">blog listing</a>.</p>
        </div>`;
      }
      return;
    }

    document.title = `${article.title} | MindfulMemento`;
    const bodyHtml = MindfulMementoApp.embedImages(article.content, article.images);
    const takeaways = (article.sidebar || []).map((t) => `<li>${t}</li>`).join('');

    root.innerHTML = `
      <article class="article-detail">
        <div class="container">
          <nav class="breadcrumb">
            <a href="index.html">Home</a>
            <i class="fas fa-chevron-right"></i>
            <a href="blog.html">Blog</a>
            <i class="fas fa-chevron-right"></i>
            <span>${article.categoryLabel}</span>
          </nav>
          <header class="article-header-block reveal">
            <span class="article-category">${article.categoryLabel}</span>
            <h1>${article.title}</h1>
            <p class="article-subtitle">${article.excerpt}</p>
            <div class="article-meta blog-meta" style="margin-bottom:1.25rem;">
              <span>${MindfulMementoApp.formatDate(article.date)}</span>
              <span>${article.readTime}</span>
            </div>
            <div class="article-author">
              <img src="${article.authorAvatar}" alt="${article.author}" loading="lazy">
              <div>
                <span class="author-name">${article.author}</span>
                <span class="author-role">${article.authorRole}</span>
              </div>
            </div>
          </header>
          <div class="featured-image-wrap reveal">
            <img src="${article.heroImage}" alt="${article.title}" loading="lazy">
          </div>
          <div class="content-wrapper">
            <div class="article-body reveal">${bodyHtml}</div>
            <aside>
              <div class="sidebar-widget">
                <h3>Key takeaways</h3>
                <ul class="takeaways-list">${takeaways}</ul>
              </div>
              <div class="sidebar-widget">
                <h3>Explore products</h3>
                <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:1rem;">See our certified picks with full reviews.</p>
                <a href="products.html" class="btn btn-gradient" style="width:100%;justify-content:center;">View Products</a>
              </div>
            </aside>
          </div>
        </div>
      </article>`;
    MindfulMementoApp.initReveal();
  },
};

document.addEventListener('DOMContentLoaded', () => ArticlePage.init());
