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
            <svg viewBox="0 0 32 32" fill="none">
              <rect x="2" y="2" width="12.5" height="12.5" rx="3.5" fill="#2E8B63" />
              <rect x="17.5" y="2" width="12.5" height="12.5" rx="3.5" fill="#E8BF46" />
              <rect x="2" y="17.5" width="12.5" height="12.5" rx="3.5" fill="#E27D3B" />
              <rect x="17.5" y="17.5" width="12.5" height="12.5" rx="3.5" fill="#3A66B0" />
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
