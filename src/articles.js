// Every file in content/articles/ is an article. Newest first.
const files = import.meta.glob('../content/articles/*.md', { eager: true, import: 'default' });

export const articles = Object.values(files).sort(
  (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
);

export const articlePath = (article) => `/resources/${article.slug}`;

export const formatDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
