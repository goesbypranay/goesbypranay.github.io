import { mkdirSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import MarkdownIt from 'markdown-it';
import { parse as parseYaml } from 'yaml';

const postsPerPage = 8;
const markdown = new MarkdownIt({ html: false, breaks: true });
const escape = markdown.utils.escapeHtml;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

markdown.renderer.rules.table_open = () => '<div class="blog-table"><table>\n';
markdown.renderer.rules.table_close = () => '</table></div>\n';

function splitPost(source, filename) {
  const opening = source.match(/^---[ \t]*\n/);
  if (!opening) return { fields: {}, body: source };

  const afterOpening = source.slice(opening[0].length);
  const closing = /^---[ \t]*(?:\n|$)/m.exec(afterOpening);
  if (!closing) {
    throw new Error(`${filename} needs a closing --- after its post details.`);
  }

  let fields;
  try {
    fields = parseYaml(afterOpening.slice(0, closing.index)) ?? {};
  } catch (error) {
    throw new Error(`Check the post details at the top of ${filename}. ${error.message}`);
  }

  if (typeof fields !== 'object' || Array.isArray(fields)) {
    throw new Error(`${filename} needs named fields such as title and description between the --- lines.`);
  }

  for (const key of ['title', 'description', 'permalink', 'date', 'image', 'imageAlt']) {
    if (fields[key] != null && typeof fields[key] !== 'string') {
      throw new Error(`The ${key} in ${filename} should be text. Put it in quotes.`);
    }
  }

  return { fields, body: afterOpening.slice(closing.index + closing[0].length) };
}

function inlineText(tokens) {
  return tokens
    .map(token => token.type === 'softbreak' || token.type === 'hardbreak' ? ' ' : token.content)
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

function excerptFrom(tokens) {
  const firstParagraph = tokens.findIndex(token => token.type === 'paragraph_open');
  if (firstParagraph === -1) return '';

  const text = inlineText(tokens[firstParagraph + 1].children);
  return text.length > 200 ? `${text.slice(0, 197).trimEnd()}…` : text;
}

function validateImage(value, filename) {
  if (!value) return '';
  if (!/^\/blog-images\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\.(?:webp|png|jpe?g|avif|gif)$/i.test(value)) {
    throw new Error(`${filename}: use /blog-images/name.webp (or png, jpg, avif, gif).`);
  }
  const root = resolve('public/blog-images');
  const target = resolve('public', '.' + value);
  if (!target.startsWith(root + sep) || !statSync(target, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`${filename}: missing image public${value}. Upload it before publishing.`);
  }
  return value;
}

function readPost(filename) {
  const stem = filename.slice(0, -3);
  const fileDate = stem.match(/^\d{4}-\d{2}-\d{2}(?=-)/)?.[0] ?? '';
  const name = fileDate ? stem.slice(11) : stem;
  const source = readFileSync(`posts/${filename}`, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const { fields, body } = splitPost(source, filename);
  const fallbackSlug = name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const permalink = fields.permalink?.trim();
  const slug = permalink
    ? permalink.replace(/^\/?blog\//, '').replace(/^\//, '').replace(/(?:\.html|\/)$/, '')
    : fallbackSlug;

  if (!slugPattern.test(slug)) {
    throw new Error(`Use a permalink like "my-first-post" in ${filename}.`);
  }

  const date = fields.date?.trim() || fileDate;
  const parsedDate = date ? new Date(`${date}T00:00:00Z`) : null;
  if (parsedDate && (!datePattern.test(date) || Number.isNaN(parsedDate.valueOf()) || parsedDate.toISOString().slice(0, 10) !== date)) {
    throw new Error(`Use a valid date in YYYY-MM-DD format in ${filename}.`);
  }

  const heading = body.match(/^(?:[ \t]*\n)*#[ \t]+([^\n]+)(?:\n|$)/);
  const configuredTitle = fields.title?.trim();
  const headingMarkdown = heading?.[1].trim();
  const headingTokens = headingMarkdown ? markdown.parseInline(headingMarkdown, {})[0].children : [];
  const title = configuredTitle || inlineText(headingTokens) || name.replace(/[-_]+/g, ' ');
  const titleMarkup = configuredTitle || !headingMarkdown ? escape(title) : markdown.renderInline(headingMarkdown);
  const useFirstHeading = heading && (!configuredTitle || headingMarkdown === configuredTitle);
  const text = useFirstHeading ? body.slice(heading[0].length) : body;

  const image = validateImage(fields.image?.trim(), filename);
  const imageAlt = fields.imageAlt?.trim() || '';
  if (image && !imageAlt) throw new Error(`${filename}: add imageAlt describing the featured image.`);
  if (!image && imageAlt) throw new Error(`${filename}: imageAlt requires an image.`);
  if (!text.trim()) throw new Error(`${filename}: article body is empty.`);
  const environment = {};
  const tokens = markdown.parse(text, environment);
  for (const token of tokens) {
    for (const child of token.children || []) {
      if (child.type === 'image') {
        const src = child.attrGet('src');
        if (src?.startsWith('/blog-images/')) validateImage(src, filename);
        else if (!/^https:\/\//i.test(src || '')) throw new Error(`${filename}: inline images must use /blog-images/... or an HTTPS URL.`);
        child.attrSet('loading', 'lazy');
        child.attrSet('decoding', 'async');
      }
    }
  }
  return {
    filename,
    image,
    imageAlt,
    slug,
    date,
    formattedDate: parsedDate ? dateFormat.format(parsedDate) : '',
    title,
    titleMarkup,
    description: fields.description?.trim() || excerptFrom(tokens),
    body: markdown.renderer.render(tokens, markdown.options, environment),
  };
}

function renderPage(title, content, description = '', post = null) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <meta name="theme-color" content="#f4f2ec" />
    ${description ? `<meta name="description" content="${escape(description)}" />` : ''}
    ${post ? `<meta property="og:type" content="article" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="https://goesbypranay.github.io/blog/${post.slug}.html" />
    <meta name="twitter:card" content="${post.image ? 'summary_large_image' : 'summary'}" />
    ${post.image ? `<meta property="og:image" content="https://goesbypranay.github.io${escape(post.image)}" />
    <meta property="og:image:alt" content="${escape(post.imageAlt)}" />` : ''}` : ''}
    <link rel="icon" type="image/png" href="/bench-mark.png" />
    <title>${escape(title)} | Pranay</title>
  </head>
  <body>
    <div id="root"></div>
    <template id="blog-content">${content}</template>
    <noscript>Enable JavaScript to read Pranay’s blog.</noscript>
    <script type="module" src="/src/blog.jsx"></script>
  </body>
</html>
`;
}

function renderDate(post) {
  return post.date ? `<time datetime="${post.date}">${post.formattedDate}</time>` : '';
}

function archiveFile(page) {
  return page === 1 ? 'blog.html' : `blog/pages/${page}.html`;
}

function renderPagination(page, total) {
  if (total === 1) return '';

  const numbers = [1];
  const start = Math.max(2, Math.min(page - 2, total - 5));
  const end = Math.min(total - 1, Math.max(page + 2, 6));
  for (let number = start; number <= end; number += 1) numbers.push(number);
  numbers.push(total);

  const links = numbers.map((number, index) => {
    const gap = index > 0 && number - numbers[index - 1] > 1
      ? '<li class="blog-page-gap" aria-hidden="true">…</li>'
      : '';
    const control = number === page
      ? `<span aria-current="page" aria-label="Page ${number}">${number}</span>`
      : `<a href="/${archiveFile(number)}" aria-label="Page ${number}">${number}</a>`;
    return `${gap}<li>${control}</li>`;
  }).join('');

  return `<nav class="blog-pagination" aria-label="Blog pages">
    <ul>
      ${page > 1 ? `<li><a href="/${archiveFile(page - 1)}" rel="prev">Previous</a></li>` : ''}
      ${links}
      ${page < total ? `<li><a href="/${archiveFile(page + 1)}" rel="next">Next</a></li>` : ''}
    </ul>
  </nav>`;
}

function renderArchive(posts, page, total) {
  const cards = posts.map(post => `
    <li>
      <a class="blog-card" href="/blog/${post.slug}.html">
        ${post.image ? `<div class="blog-card-media"><img src="${escape(post.image)}" alt="${escape(post.imageAlt)}" loading="lazy" decoding="async" /></div>` : '<div class="blog-card-media blog-card-placeholder" aria-hidden="true"><span>Workbench / Blog</span></div>'}
        <div class="blog-card-copy">
        <h2>${escape(post.title)}</h2>
        ${post.description ? `<p>${escape(post.description)}</p>` : ''}
        ${renderDate(post)}
        </div>
      </a>
    </li>`).join('');

  return renderPage(page === 1 ? 'Blog' : `Blog, page ${page}`, `
    <section class="blog-index wrap" aria-labelledby="blog-heading">
      <header class="journey-header"><h1 id="blog-heading">Blog</h1></header>
      ${cards ? `<ul class="blog-list">${cards}</ul>` : '<p class="blog-empty">I’ll write here about what I build and what I learn along the way.</p>'}
      ${renderPagination(page, total)}
    </section>
  `);
}

export function createBlogPages() {
  const files = readdirSync('posts', { withFileTypes: true });
  for (const file of files) {
    if (file.isFile() && !file.name.startsWith('.') && !/\.md$/i.test(file.name)) {
      throw new Error(`Unexpected file posts/${file.name}. Save articles with a .md extension (not .md.txt).`);
    }
  }
  const posts = files
    .filter(file => file.isFile() && /\.md$/i.test(file.name))
    .map(file => readPost(file.name))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title) || a.slug.localeCompare(b.slug));

  const slugs = new Map();
  for (const post of posts) {
    if (slugs.has(post.slug)) {
      throw new Error(`${post.filename} and ${slugs.get(post.slug)} share the permalink "${post.slug}". Give each post its own permalink.`);
    }
    slugs.set(post.slug, post.filename);
  }

  const total = Math.max(1, Math.ceil(posts.length / postsPerPage));
  if (posts.length) mkdirSync('blog', { recursive: true });
  if (total > 1) mkdirSync('blog/pages', { recursive: true });

  const entries = [];
  for (let page = 1; page <= total; page += 1) {
    const filename = archiveFile(page);
    const start = (page - 1) * postsPerPage;
    writeFileSync(filename, renderArchive(posts.slice(start, start + postsPerPage), page, total));
    entries.push(filename);
  }

  for (const post of posts) {
    const filename = `blog/${post.slug}.html`;
    writeFileSync(filename, renderPage(post.title, `
      <article class="journey wrap" aria-labelledby="post-heading">
        <header class="journey-header">
          <a class="eyebrow blog-home" href="/blog.html">Blog</a>
          <h1 id="post-heading">${post.titleMarkup}</h1>
          ${renderDate(post)}
        </header>
        ${post.image ? `<figure class="blog-featured"><img src="${escape(post.image)}" alt="${escape(post.imageAlt)}" decoding="async" /></figure>` : ''}
        <div class="journey-story blog-story">${post.body}</div>
      </article>
    `, post.description, post));
    entries.push(filename);
  }

  return entries;
}
