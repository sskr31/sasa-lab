import type { GameItem } from '../data/games';

interface GameCardProps {
  game: GameItem;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <a
      href={game.url}
      target="_blank"
      rel="noopener noreferrer"
      className="game-card"
      style={{ '--card-accent': game.accent } as React.CSSProperties}
    >
      <div className="game-card-stage">
        <img
          src={game.icon}
          alt={`${game.title} のアイコン`}
          className="game-card-icon"
          loading="lazy"
          decoding="async"
          width={96}
          height={96}
        />
        <span className="game-card-badge">
          {game.category === '3d' ? '3D' : '2D'}
        </span>
      </div>

      <div className="game-card-body">
        <div className="game-card-heading">
          <h2 className="game-card-title">{game.title}</h2>
          {game.subtitle && (
            <p className="game-card-subtitle">{game.subtitle}</p>
          )}
        </div>
        <p className="game-card-desc">{game.description}</p>
      </div>

      <div className="game-card-footer">
        <span className="game-card-tag">{game.tag}</span>
        <span className="game-card-cta">
          あそぶ
          <svg
            className="game-card-arrow"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </a>
  );
}
