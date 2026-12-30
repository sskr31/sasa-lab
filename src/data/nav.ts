export type PageId = 'games' | 'about';

export interface NavItem {
  id: PageId;
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'games', label: 'ゲーム', path: '/' },
  { id: 'about', label: 'プロフィール', path: '/about' },
];

export function pathToPageId(pathname: string): PageId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const found = NAV_ITEMS.find((item) => item.path === normalized);
  return found ? found.id : 'games';
}
