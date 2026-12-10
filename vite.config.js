import { defineConfig } from 'vite';
import { createBlogPages } from './scripts/blog.mjs';

const publicRepository = 'goesbypranay/goesbypranay.github.io';
const siteUrl = 'https://goesbypranay.github.io';

function canonicalUrl(page) {
  return new URL(page.replace(/^\/?index\.html$/, '/'), siteUrl).href;
}

function githubPagesSeo(pages) {
  return {
    name: 'github-pages-seo',
    apply: 'build',
    transformIndexHtml(html, { path }) {
      return html.replace(
        '<meta name="robots" content="noindex, nofollow" />',
        `<link rel="canonical" href="${canonicalUrl(path)}" />`,
      );
    },
    generateBundle() {
      const urls = pages.map(page => `  <url><loc>${canonicalUrl(page)}</loc></url>`);
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          '</urlset>',
          '',
        ].join('\n'),
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig(() => {
  const pages = ['index.html', 'about.html', ...createBlogPages()];
  const isPublicBuild = process.env.GITHUB_REPOSITORY === publicRepository;

  return {
    plugins: isPublicBuild ? [githubPagesSeo(pages)] : [],
    build: { rollupOptions: { input: pages } },
  };
});
