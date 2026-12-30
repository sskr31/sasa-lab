import type { PageId } from '../data/nav';

interface PlaceholderPageProps {
  page: Exclude<PageId, 'games'>;
  onBackToGames: () => void;
}

const PAGE_COPY: Record<
  Exclude<PageId, 'games'>,
  { title: string; lead: string; note: string; accent: string }
> = {
  notes: {
    title: 'メモ',
    lead: '開発の気づきやアイデア、技術メモをまとめていく予定です。',
    note: 'ただいま準備中です。',
    accent: '#3A66B0',
  },
  diary: {
    title: '日記',
    lead: '日々の制作記録やちょっとした出来事をゆるく書く予定です。',
    note: 'ただいま準備中です。',
    accent: '#E27D3B',
  },
  about: {
    title: 'プロフィール',
    lead: 'sasa-lab についてや、自己紹介・リンクなどを載せる予定です。',
    note: 'ただいま準備中です。',
    accent: '#2E8B63',
  },
};

export function PlaceholderPage({ page, onBackToGames }: PlaceholderPageProps) {
  const copy = PAGE_COPY[page];

  return (
    <section className="page-section" aria-labelledby="placeholder-heading">
      <div className="placeholder-card">
        <span
          className="placeholder-dot"
          style={{ backgroundColor: copy.accent }}
          aria-hidden="true"
        />
        <span className="placeholder-badge">Coming Soon</span>
        <h1 id="placeholder-heading" className="placeholder-title">
          {copy.title}
        </h1>
        <p className="placeholder-lead">{copy.lead}</p>
        <p className="placeholder-note">{copy.note}</p>
        <button
          type="button"
          className="primary-button"
          onClick={onBackToGames}
        >
          ゲーム一覧へもどる
        </button>
      </div>
    </section>
  );
}
