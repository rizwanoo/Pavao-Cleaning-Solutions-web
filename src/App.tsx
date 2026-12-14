import { useCallback, useEffect, useState } from 'react';
import { PAGE_META, PageRoute } from './lib/brand';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ResidentialPage } from './pages/ResidentialPage';
import { CommercialPage } from './pages/CommercialPage';
import { ContactPage } from './pages/ContactPage';

function normalizeRoute(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/residential') return '/residential';
  if (cleaned === '/commercial') return '/commercial';
  if (cleaned === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );

  const syncDocumentMeta = useCallback((nextRoute: PageRoute) => {
    const meta = PAGE_META[nextRoute];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, []);

  useEffect(() => {
    syncDocumentMeta(route);
  }, [route, syncDocumentMeta]);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizeRoute(window.location.pathname);
      setRoute(next);
      syncDocumentMeta(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [syncDocumentMeta]);

  const navigate = useCallback((targetRoute: PageRoute, hash?: string) => {
    const url = hash ? `${targetRoute}#${hash}` : targetRoute;
    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState({}, '', url);
    }
    setRoute(targetRoute);

    window.setTimeout(() => {
      if (hash) {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F4] text-[#26352F]">
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/residential' && <ResidentialPage onNavigate={navigate} />}
        {route === '/commercial' && <CommercialPage onNavigate={navigate} />}
        {route === '/contact' && <ContactPage />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
