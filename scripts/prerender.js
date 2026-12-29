// Runs after `vite build`: writes a finished HTML file for every page, redirect pages for the old
// website's addresses, 404.html and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { SITE_URL, notFound, redirects, render, routes } from '../.ssr/entry-server.js';

const DIST = 'dist';
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const template = await readFile(join(DIST, 'index.html'), 'utf8');

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function write(file, content) {
  const target = join(DIST, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
}

// Tells search engines and social sites that the page is an article.
function articleTags({ path, article }) {
  const organization = { '@type': 'Organization', name: 'TransPower Testing Inc.', url: SITE_URL };
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    mainEntityOfPage: SITE_URL + path,
    author: organization,
    publisher: organization,
  };
  return [
    '<meta property="og:type" content="article" />',
    `<meta property="og:title" content="${escape(article.title)}" />`,
    `<meta property="og:description" content="${escape(article.description)}" />`,
    `<meta property="og:url" content="${SITE_URL}${path}" />`,
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
  ];
}

function pageHtml(page, path) {
  const head = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    page.path
      ? `<link rel="canonical" href="${SITE_URL}${page.path}" />`
      : '<meta name="robots" content="noindex" />',
    ...(page.article ? articleTags(page) : []),
  ].join('\n    ');
  const replacements = {
    '<!--head-->': head,
    '<body>': `<body class="${page.bodyClass}">`,
    '<div id="root"></div>': `<div id="root" data-path="${path}">${render(path)}</div>`,
  };
  let html = template;
  for (const [marker, value] of Object.entries(replacements)) {
    if (!html.includes(marker)) throw new Error(`index.html is missing ${marker}`);
    html = html.replace(marker, () => value);
  }
  return html;
}

for (const page of routes) {
  await write(page.path === '/' ? 'index.html' : `${page.path}.html`, pageHtml(page, page.path));
}
await write('404.html', pageHtml(notFound, '/404'));

for (const [from, to] of Object.entries(redirects)) {
  // GitHub Pages can't serve .php files as pages, but it does serve a folder's index.html.
  const file = from.endsWith('.php') ? `${from}/index.html` : from;
  await write(
    file,
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting…</title>
    <link rel="canonical" href="${SITE_URL}${to}" />
    <meta http-equiv="refresh" content="0; url=${base}${to}" />
  </head>
  <body><a href="${base}${to}">This page has moved.</a></body>
</html>
`,
  );
}

const urls = routes
  .map(({ path, article }) => {
    const lastmod = article ? `<lastmod>${article.date}</lastmod>` : '';
    return `  <url><loc>${SITE_URL}${path}</loc>${lastmod}</url>`;
  })
  .join('\n');
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
);

await rm('.ssr', { recursive: true });
console.log(`Prerendered ${routes.length} pages and ${Object.keys(redirects).length} redirects.`);
