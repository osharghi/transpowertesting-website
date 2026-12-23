import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import '@fontsource/lato/latin-300.css';
import '@fontsource/lato/latin-400.css';
import '@fontsource/lato/latin-700.css';
import '@fontsource/open-sans/latin-300.css';
import '@fontsource/open-sans/latin-400.css';
import '@fontsource/open-sans/latin-600.css';
import '@fontsource/open-sans/latin-700.css';
import './styles/normalize.min.css';
import './styles/main.css';
import './styles/overrides.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Only hydrate when the prerendered HTML is for the address being viewed. The 404 page can be
// served for any address, and the dev server sends no prerendered HTML at all.
const path = window.location.pathname.slice(import.meta.env.BASE_URL.length - 1);
if (root.dataset.path === path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
