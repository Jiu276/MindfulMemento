# MindfulMemento – Comprehensive Review Blog (English)

A static English blog site: landing page, blog with categories/search/pagination, article & product detail pages, about/contact, social links, animations, back-to-top, and responsive layout.

## Quick start

```bash
cd d:\Blog\MindfulMemento
npx serve .
```

Open `http://localhost:3000` (or the port shown).

## Pages

| Page | File | Features |
|------|------|----------|
| Landing (home) | `index.html` | Hero **background image**, stats, latest articles & products |
| Blog listing | `blog.html` | Categories, search, pagination, **newest first** |
| Article detail | `article.html?slug=...` | Long-form review, inline images + hero |
| Products | `products.html` | Cards with image, price, rating, excerpt |
| Product detail | `product.html?slug=...` | Gallery, pros/cons, verdict, related article |
| About | `about.html` | Editorial mission |
| Contact | `contact.html` | Form + email |

**Logo** (`assets/mindfulmemento-logo.svg`) links to `index.html` on every page.

## Content

- **10 articles** (Apr 2025 – May 2026), multiple categories
- **6 products** with MindfulMemento Certified-style badges
- Images from Unsplash (topic-matched)

Edit content in `js/data.js`, then refresh the browser.

## Project structure

```
index.html
blog.html / article.html
products.html / product.html
about.html / contact.html
css/main.css
js/data.js
js/app.js
js/blog.js
js/article-page.js
js/products-page.js
js/index-page.js
assets/mindfulmemento-logo.svg
```
