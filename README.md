# transpowertesting.com

The TransPower Testing Inc. website, built with React and Vite and hosted on GitHub Pages.

## Working on the site

Needs Node 22.22 or newer.

```bash
npm install
npm run dev      # local site that updates as you edit
npm run build    # production build in dist/
```

- `src/pages/` – one file per page
- `src/routes.jsx` – page addresses, titles, descriptions, and redirects from the old site's addresses
- `src/components/` – menu, footer, banner, contact form, map, tabs
- `src/assets/img/` – images
- `src/site.js` – phone number and email address
- `src/styles/main.css` – the original stylesheet; newer additions are in `overrides.css`

The build writes a finished HTML file for every page, so search engines see the full content.

## Articles

Each file in `content/articles/` is an article, listed on the Resources page. The file name is its
address (`my-article.md` → `/resources/my-article`). An article starts with a block like this, followed by the text in Markdown:

```
---
title: The headline
description: One or two sentences for search results and the Resources page.
date: 2026-12-31
fieldNote: Optional. A comment from our engineers, shown in a box at the top.
---
```

## Publishing

Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`). In the
repository settings, **Pages → Source** must be set to **GitHub Actions**.

## Contact form

GitHub Pages can't send email, so the form posts to a form service. Create a form at a service such
as [Formspree](https://formspree.io), then add its URL as a repository variable named
`CONTACT_ENDPOINT` (**Settings → Secrets and variables → Actions → Variables**) and re-run the
deploy workflow. Until then the form opens the visitor's email app with the message filled in.

## Moving the domain from GoDaddy hosting

1. In the repository, set **Settings → Pages → Custom domain** to `transpowertesting.com`, then
   re-run the deploy workflow so the site is built for the domain.
2. In GoDaddy's DNS settings for the domain, replace the `@` A record (`198.12.217.245`) with four A
   records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. Point the `www` CNAME record at `osharghi.github.io`.
4. **Leave the MX and TXT records alone.** They run the company's Google email.
5. When GitHub has issued the certificate, turn on **Enforce HTTPS**.
6. Cancel the GoDaddy hosting plan only after the new site works. Keep the domain registration.
