import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';

export { routes, redirects, notFound } from './routes.jsx';
export { SITE_URL } from './site.js';

export function render(path) {
  const base = import.meta.env.BASE_URL;
  return renderToString(
    <StrictMode>
      <StaticRouter basename={base} location={base.replace(/\/$/, '') + path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
