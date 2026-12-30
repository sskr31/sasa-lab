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
              <rect x="2" y="2" width="32" height="32" rx="9.5" fill="#D4652A" />
              <path
                d="M9.5 12.5C16.8 8.8 25.2 10.6 29.4 17.0C29.8 17.7 29.1 18.5 28.3 18.2C22.8 16.2 16.4 15.0 9.5 12.5Z"
                fill="#F5F3EF"
                opacity="0.88"
              />
              <path
                d="M9.5 12.5C14.8 16.2 16.8 22.8 14.6 28.8C14.3 29.6 13.2 29.6 12.8 28.8C11.2 23.8 10.0 18.6 9.5 12.5Z"
                fill="#F5F3EF"
                opacity="0.88"
              />
              <path
                d="M9.5 12.5C19.2 12.0 26.2 17.8 27.4 27.6C27.5 28.6 26.4 29.2 25.6 28.5C20.4 24.0 15.2 18.8 9.5 12.5Z"
                fill="#FFFFFF"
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
