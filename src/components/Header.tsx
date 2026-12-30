import { NAV_ITEMS, type PageId } from '../data/nav';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, path: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="/"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('games', '/');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none">
              <rect x="2" y="2" width="12.5" height="12.5" rx="3.8" fill="#3A66B0" />
              <rect x="17.5" y="2" width="12.5" height="12.5" rx="3.8" fill="#E8BF46" />
              <rect x="2" y="17.5" width="12.5" height="12.5" rx="3.8" fill="#E27D3B" />
              <path
                d="M17.6 17.6C22.4 15.2 28.4 16.8 31.5 22.0C31.9 22.7 31.3 23.5 30.5 23.2C26.4 21.4 22.2 20.4 17.6 17.6Z"
                fill="#44A379"
              />
              <path
                d="M17.6 17.6C21.6 20.4 23.2 25.6 21.4 30.8C21.1 31.6 20.1 31.7 19.7 30.9C18.4 27.0 17.6 22.8 17.6 17.6Z"
                fill="#44A379"
              />
              <path
                d="M17.6 17.6C24.6 17.4 29.8 22.0 30.8 29.8C30.9 30.8 29.9 31.5 29.1 30.9C25.4 27.4 21.8 23.2 17.6 17.6Z"
                fill="#2E8B63"
              />
            </svg>
          </span>
          <span className="brand-name">sasa-lab</span>
        </a>

        <nav className="site-nav" aria-label="メインナビゲーション">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                className={`nav-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id, item.path);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
