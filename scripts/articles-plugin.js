import { basename } from 'node:path';
import { Marked } from 'marked';

const REQUIRED = ['title', 'description', 'date'];

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const marked = new Marked({
  // Articles can be drafted by an automated job, so show raw HTML as text and only allow normal links.
  renderer: { html: ({ text }) => escape(text) },
  walkTokens(token) {
    if (
      (token.type === 'link' || token.type === 'image') &&
      !/^(https?:\/\/|\/)/.test(token.href)
    ) {
      throw new Error(`Link not allowed in an article: ${token.href}`);
    }
  },
});

/** Turns content/articles/<slug>.md into { slug, title, description, date, fieldNote, html }. */
export default function articles() {
  return {
    name: 'articles',
    transform(source, id) {
      if (!id.endsWith('.md')) return null;
      const slug = basename(id, '.md');
      const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
      if (!match) this.error(`${slug}.md must start with a --- block`);
      const article = { slug };
      for (const line of match[1].split(/\r?\n/)) {
        const split = line.indexOf(':');
        if (split > 0) article[line.slice(0, split).trim()] = line.slice(split + 1).trim();
      }
      for (const key of REQUIRED) {
        if (!article[key]) this.error(`${slug}.md is missing "${key}"`);
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(article.date)) {
        this.error(`${slug}.md: date must look like 2026-12-31`);
      }
      if (!/^[a-z0-9-]+$/.test(slug)) {
        this.error(`${slug}.md: use only lowercase letters, numbers and hyphens in the file name`);
      }
      article.html = marked.parse(match[2]);
      return { code: `export default ${JSON.stringify(article)};`, map: null };
    },
  };
}
