import { useState } from 'react';
import { GAMES, type GameCategory } from '../data/games';
import { GameCard } from './GameCard';

type FilterValue = 'all' | GameCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: '3d', label: '3D パズル' },
  { value: '2d', label: '2D ゲーム' },
];

export function GamesPage() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleGames =
    filter === 'all'
      ? GAMES
      : GAMES.filter((game) => game.category === filter);

  return (
    <section className="page-section" aria-labelledby="games-heading">
      <div className="section-header">
        <div className="section-title-group">
          <div className="section-title-row">
            <h1 id="games-heading" className="page-title">
              つくったゲーム
            </h1>
            <span className="count-pill">{GAMES.length} 作品</span>
          </div>
          <p className="page-lead">
            ブラウザですぐ遊べる自作パズル・ミニゲームのポータルです。
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="カテゴリ絞り込み">
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={filter === item.value}
              className={`filter-chip${filter === item.value ? ' is-active' : ''}`}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="games-grid">
        {visibleGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
}
