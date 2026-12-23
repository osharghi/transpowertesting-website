import { useEffect, useLayoutEffect } from 'react';
import { Route, Routes, matchPath, useLocation } from 'react-router';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import { notFound, routes } from './routes.jsx';
import { SITE_URL } from './site.js';

export default function App() {
  const { pathname } = useLocation();
  const page = routes.find((route) => matchPath(route.path, pathname)) ?? notFound;

  // The build writes these into each page's HTML; keep them in step when navigating in the browser.
  useLayoutEffect(() => {
    document.body.className = page.bodyClass;
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && page.path) canonical.href = SITE_URL + page.path;
  }, [page]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar key={pathname} />
      <Routes>
        {routes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
        <Route path="*" element={<notFound.Component />} />
      </Routes>
      <Footer />
    </>
  );
}
