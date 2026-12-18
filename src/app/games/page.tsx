import type { Metadata } from "next";
import Link from "next/link";
import { gameCards } from "@/lib/data";

export const metadata: Metadata = {
  title: "Games room",
  description: "Test your Formula One memory with four archive minigames.",
};

export default function GamesPage() {
  return (
    <main className="page-width games-page">
      <div className="page-intro games-page-intro">
        <p className="eyebrow">THE PADDOCK / GAMES ROOM</p>
        <h1>Put your F1 memory on the clock.</h1>
        <p>
          Four ways to race through the archive. Every game has four
          difficulty levels — pick your pace and chase a personal best.
        </p>
      </div>
      <div className="difficulty-legend">
        <span>AVAILABLE LEVELS</span>
        <div>
          <i className="easy-dot" /> Easy <i className="medium-dot" /> Medium
          <i className="hard-dot" /> Hard <i className="extreme-dot" /> Extreme
        </div>
      </div>
      <div className="games-grid">
        {gameCards.map((game) => (
          <Link className={`game-card game-card-${game.slug}`} href={`/games/${game.slug}`} key={game.slug}>
            <div className="game-card-art">
              <span>{game.icon}</span>
              <i>↗</i>
            </div>
            <div className="game-card-copy">
              <p className="eyebrow">{game.tag}</p>
              <h2>{game.title}</h2>
              <p>{game.description}</p>
              <div className="difficulty-pills">
                <span>Easy</span><span>Medium</span><span>Hard</span><span>Extreme</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <section className="games-note">
        <strong>Good to know</strong>
        <p>
          The current games use Apex Archive&apos;s starter collection. Driver
          portraits are fetched from Wikipedia&apos;s public article summaries
          with original offline illustrations as a fallback. Team marks are
          original text-and-color illustrations, not official logos. More
          questions will unlock as the archive grows.
        </p>
      </section>
    </main>
  );
}
