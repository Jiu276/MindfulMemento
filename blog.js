/** Blog listing: filter, search, pagination, sort */
const BlogPage = {
  perPage: 6,
  currentPage: 1,
  category: 'all',
  search: '',
  pageFile: 'blog.html',

  articleHref(slug) {
    if (typeof MMUtils !== 'undefined' && MMUtils.articleUrl) return MMUtils.articleUrl(slug);
    return `articles/${slug}.html`;
  },

  init() {
    try {
      MindfulMementoApp.renderHeader('blog');
    } catch (e) {
      console.error(e);
    }
    if (typeof MINDFUL_MEMENTO_DATA === 'undefined') {
      return;
    }
    this.parseUrl();
    this.renderFilters();
    this.bindEvents();
    try {
      this.render();
    } catch (e) {
      console.error('Blog render failed:', e);
    }
  },

  parseUrl() {
    const params = new URLSearchParams(window.location.search);
    if (window.PAGE_CATEGORY?.id) {
      this.category = window.PAGE_CATEGORY.id;
    } else {
      this.category = params.get('category') || 'all';
    }
    this.search = params.get('q') || '';
    const page = parseInt(params.get('page'), 10);
    if (page > 0) this.currentPage = page;
  },

  getFilteredArticles() {
    let list = [...MINDFUL_MEMENTO_DATA.articles];
    if (this.category !== 'all') {
      list = list.filter((a) => a.category === this.category);
    }
    if (this.search.trim()) {
      const q = this.search.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.categoryLabel.toLowerCase().includes(q)
      );
    }
    return list;
  },

  renderFilters() {
    const wrap = document.getElementById('category-filters');
    if (!wrap) return;
    wrap.innerHTML = MINDFUL_MEMENTO_DATA.categories
      .map(
        (c) =>
          `<button type="button" class="filter-btn ${this.category === c.id ? 'active' : ''}" data-category="${c.id}">${c.label}</button>`
      )
      .join('');
  },

  bindEvents() {
    const searchInput = document.getElementById('blog-search');
    const searchBtn = document.getElementById('blog-search-btn');
    if (searchInput) {
      searchInput.value = this.search;
      const run = () => {
        this.search = searchInput.value.trim();
        this.currentPage = 1;
        this.updateUrl();
        this.render();
      };
      searchBtn?.addEventListener('click', run);
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') run();
      });
    }

    document.getElementById('category-filters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      this.category = btn.dataset.category;
      this.currentPage = 1;
      document.querySelectorAll('#category-filters .filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      this.updateUrl();
      this.render();
    });
  },

  updateUrl() {
    const params = new URLSearchParams();
    if (this.category !== 'all') params.set('category', this.category);
    if (this.search) params.set('q', this.search);
    if (this.currentPage > 1) params.set('page', this.currentPage);
    const qs = params.toString();
    const base = this.pageFile || 'blog.html';
    history.replaceState(null, '', qs ? `${base}?${qs}` : base);
  },

  render() {
    const list = this.getFilteredArticles();
    const totalPages = Math.max(1, Math.ceil(list.length / this.perPage));
    if (this.currentPage > totalPages) this.currentPage = totalPages;
    const start = (this.currentPage - 1) * this.perPage;
    const pageItems = list.slice(start, start + this.perPage);

    const grid = document.getElementById('blog-grid');
    const countEl = document.getElementById('results-count');
    if (countEl) countEl.textContent = `${list.length} article${list.length !== 1 ? 's' : ''}`;

    if (!grid) return;

    if (pageItems.length === 0) {
      grid.innerHTML = `<div class="empty-state"><i class="fas fa-search" style="font-size:2rem;margin-bottom:1rem;"></i><p>No articles match your search. Try another keyword or category.</p></div>`;
    } else {
      grid.innerHTML = pageItems
        .map(
          (a, i) => `
        <article class="blog-card reveal" style="animation-delay:${i * 0.05}s">
          <a class="blog-card__link" href="${this.articleHref(a.slug)}">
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
    }

    this.renderPagination(totalPages);
    MindfulMementoApp.initReveal();
  },

  renderPagination(totalPages) {
    const el = document.getElementById('pagination');
    if (!el) return;
    if (totalPages <= 1) {
      el.innerHTML = '';
      return;
    }
    let nums = '';
    for (let i = 1; i <= totalPages; i++) {
      nums += `<button type="button" class="pagination-num ${i === this.currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    el.innerHTML = `
      <button type="button" class="pagination-btn" id="prev-page" ${this.currentPage === 1 ? 'disabled' : ''}>&laquo; Previous</button>
      <span class="pagination-numbers">${nums}</span>
      <button type="button" class="pagination-btn" id="next-page" ${this.currentPage === totalPages ? 'disabled' : ''}>Next &raquo;</button>`;

    document.getElementById('prev-page')?.addEventListener('click', () => this.goPage(this.currentPage - 1));
    document.getElementById('next-page')?.addEventListener('click', () => this.goPage(this.currentPage + 1));
    el.querySelectorAll('.pagination-num').forEach((btn) => {
      btn.addEventListener('click', () => this.goPage(parseInt(btn.dataset.page, 10)));
    });
  },

  goPage(n) {
    this.currentPage = n;
    this.updateUrl();
    this.render();
    window.scrollTo({ top: document.getElementById('blog-grid')?.offsetTop - 100 || 0, behavior: 'smooth' });
  },
};

document.addEventListener('DOMContentLoaded', () => {
  if (!window.PAGE_CATEGORY) BlogPage.init();
});
