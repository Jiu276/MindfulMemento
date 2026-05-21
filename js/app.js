/** Shared MindfulMemento UI */
const MindfulMementoApp = {
  getActivePage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    if (path === '' || path === '/') return 'home';
    if (path.startsWith('blog')) return 'blog';
    if (path.startsWith('article')) return 'blog';
    if (path.startsWith('product')) return path.includes('-') && !path.endsWith('products.html') ? 'product' : 'products';
    if (path === 'products.html') return 'products';
    if (path === 'about.html') return 'about';
    if (path === 'contact.html') return 'contact';
    return 'home';
  },

  renderHeader(active) {
    const el = document.getElementById('site-header');
    if (!el) return;
    const pages = [
      { id: 'home', label: 'Home', href: 'index.html' },
      { id: 'blog', label: 'Blog', href: 'blog.html' },
      { id: 'products', label: 'Products', href: 'products.html' },
      { id: 'about', label: 'About', href: 'about.html' },
      { id: 'contact', label: 'Contact', href: 'contact.html' },
    ];
    el.innerHTML = `
      <header class="header" id="main-header">
        <nav class="nav">
          <div class="nav-container">
            <a href="index.html" class="nav-logo" aria-label="MindfulMemento Home">
              <img src="assets/mindfulmemento-logo.svg" alt="MindfulMemento" class="logo">
            </a>
            <ul class="nav-menu" id="nav-menu">
              ${pages.map((p) => `<li><a href="${p.href}" class="nav-link ${active === p.id ? 'active' : ''}">${p.label}</a></li>`).join('')}
            </ul>
            <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      </header>`;
    this.initNav();
  },

  renderFooter() {
    const el = document.getElementById('site-footer');
    if (!el) return;
    if (typeof MINDFUL_MEMENTO_DATA === 'undefined') {
      el.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-content">
            <div class="footer-section"><h3>MindfulMemento</h3><p>Expert product reviews and buying guides.</p></div>
            <div class="footer-section">
              <h4>Categories</h4>
              <ul>
                <li><a href="blog.html?category=product-review">Product Reviews</a></li>
                <li><a href="technology.html">Technology</a></li>
                <li><a href="home-living.html">Home & Living</a></li>
              </ul>
            </div>
            <div class="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="about.html">About Us</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="privacy-policy.html">Privacy Policy</a></li>
                <li><a href="terms-of-service.html">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom"><p>&copy; ${new Date().getFullYear()} MindfulMemento. All rights reserved.</p></div>
        </div>
      </footer>`;
      return;
    }
    const social = MINDFUL_MEMENTO_DATA.social
      .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.name}"><i class="${s.icon}"></i></a>`)
      .join('');
    el.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-content">
            <div class="footer-section">
              <h3>MindfulMemento</h3>
              <p>Expert product reviews, platform recommendations, and buying guides to help you make smarter decisions.</p>
              <div class="social-links">${social}</div>
            </div>
            <div class="footer-section">
              <h4>Categories</h4>
              <ul>
                <li><a href="blog.html?category=product-review">Product Reviews</a></li>
                <li><a href="technology.html">Technology</a></li>
                <li><a href="home-living.html">Home & Living</a></li>
              </ul>
            </div>
            <div class="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="about.html">About Us</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="privacy-policy.html">Privacy Policy</a></li>
                <li><a href="terms-of-service.html">Terms of Service</a></li>
              </ul>
            </div>
            <div class="footer-section">
              <h4>Contact</h4>
              <ul>
                <li><i class="fas fa-envelope"></i> hello@mindfulmemento.com</li>
                <li><i class="fas fa-map-marker-alt"></i> New York, NY</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} MindfulMemento. All rights reserved.</p>
          </div>
        </div>
      </footer>`;
  },

  renderBackToTop() {
    if (document.getElementById('back-to-top')) return;
    const btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(btn);
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    });
  },

  initNav() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('active');
    });
    menu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('active');
      });
    });
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 60);
    });
  },

  initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  },

  formatDate(iso) {
    return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  },

  embedImages(html, images) {
    if (!images) return html;
    return html.replace(/\{\{IMG:(\d+)\}\}/g, (_, n) => {
      const img = images[Number(n)];
      if (!img) return '';
      return `
        <figure class="article-figure">
          <img src="${img.src}" alt="${img.alt}" loading="lazy">
          <figcaption>${img.caption}</figcaption>
        </figure>`;
    });
  },

  getArticleBySlug(slug) {
    return MINDFUL_MEMENTO_DATA.articles.find((a) => a.slug === slug);
  },

  getProductBySlug(slug) {
    return MINDFUL_MEMENTO_DATA.products.find((p) => p.slug === slug);
  },

  init() {
    if (typeof MMUtils !== 'undefined') MMUtils.initImageFallback();
    this.renderFooter();
    this.renderBackToTop();
    this.initReveal();
  },
};

document.addEventListener('DOMContentLoaded', () => MindfulMementoApp.init());
