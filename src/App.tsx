import { useEffect, useState } from 'react';
import { pathToPageId, type PageId } from './data/nav';
import { Header } from './components/Header';
import { GamesPage } from './components/GamesPage';
import { PlaceholderPage } from './components/PlaceholderPage';
import { SasaBackground } from './components/SasaBackground';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    pathToPageId(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(pathToPageId(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: PageId, path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <SasaBackground />
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="site-main container">
        {currentPage === 'games' ? (
          <GamesPage />
        ) : (
          <PlaceholderPage
            page={currentPage}
            onBackToGames={() => handleNavigate('games', '/')}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-copy">© {new Date().getFullYear()} sasa-lab</p>
        </div>
      </footer>
    </div>
  );
}
