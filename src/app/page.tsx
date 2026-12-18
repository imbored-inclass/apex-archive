import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ArticleCard } from "@/components/article-card";
import {
  articles,
  championNames,
  dailyFacts,
  gameCards,
  historyEvents,
  kindLabels,
  type ArchiveKind,
} from "@/lib/data";

function dayOfYear(date: Date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  return Math.floor((date.getTime() - start) / 86_400_000);
}

async function DailyContent() {
  await connection();
  const today = new Date();
  const todaysEvent = historyEvents.find(
    (event) =>
      event.month === today.getUTCMonth() + 1 &&
      event.day === today.getUTCDate(),
  );
  const archivePick =
    todaysEvent ??
    historyEvents[dayOfYear(today) % historyEvents.length];
  const fact = dailyFacts[dayOfYear(today) % dailyFacts.length];

  return (
    <section className="daily-section page-width">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{todaysEvent ? "ON THIS DAY" : "TODAY'S ARCHIVE PICK"}</p>
          <h2>{archivePick.title}</h2>
        </div>
        <span className="date-stamp">
          {new Intl.DateTimeFormat("en", {
            month: "short",
            day: "2-digit",
            timeZone: "UTC",
          }).format(today)}
          <i> / {today.getUTCFullYear()}</i>
        </span>
      </div>
      <div className="daily-grid">
        <article className="history-card">
          <div className="history-date">
            <span>{String(archivePick.day).padStart(2, "0")}</span>
            <span>{new Date(Date.UTC(archivePick.year, archivePick.month - 1, 1)).toLocaleString("en", { month: "short", timeZone: "UTC" }).toUpperCase()}</span>
          </div>
          <div className="history-copy">
            <p>{archivePick.description}</p>
            <Link href={`/encyclopedia/${archivePick.link}`}>
              Explore the story <span>↗</span>
            </Link>
          </div>
          <a
            className="source-link"
            href={archivePick.source}
            target="_blank"
            rel="noreferrer"
          >
            Source ↗
          </a>
        </article>
        <article className="fact-card">
          <div className="fact-topline">
            <span className="fact-icon">✳</span>
            <span>FAST FACT / {String(dayOfYear(today)).padStart(3, "0")}</span>
          </div>
          <p>{fact.text}</p>
          <div className="fact-links">
            <Link href={`/encyclopedia/${fact.link}`}>Read the article ↗</Link>
            <a href={fact.source} target="_blank" rel="noreferrer">Source ↗</a>
          </div>
        </article>
      </div>
    </section>
  );
}

function DailyFallback() {
  return (
    <section className="daily-section page-width" aria-live="polite">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DAILY / ARCHIVE</p>
          <h2>Loading today’s place in history.</h2>
        </div>
      </div>
      <div className="daily-grid">
        <div className="history-card"><p>Finding a moment from the archive…</p></div>
        <div className="fact-card"><p>Preparing your daily F1 fact…</p></div>
      </div>
    </section>
  );
}

export default function Home() {
  const featuredArticles = [
    articles.find((article) => article.slug === "ayrton-senna"),
    articles.find((article) => article.slug === "ferrari"),
    articles.find((article) => article.slug === "mclaren-mp4-4"),
  ].filter((article) => article !== undefined);
  const kindCounts = Object.keys(kindLabels).map((kind) => ({
    kind: kind as ArchiveKind,
    count: articles.filter((article) => article.kind === kind).length,
  }));

  return (
    <main>
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="live-dot" /> THE LIVING F1 ENCYCLOPEDIA</p>
            <h1>
              Every era.
              <br />
              <em>One archive.</em>
            </h1>
            <p className="hero-intro">
              Discover the drivers, teams, machines and moments behind
              Formula One — then see how much of it you really know.
            </p>
            <form className="hero-search" action="/search" role="search">
              <label className="sr-only" htmlFor="hero-search">
                Search articles
              </label>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input
                id="hero-search"
                name="q"
                type="search"
                placeholder="Try “Ayrton Senna” or “Monza”"
              />
              <button type="submit">Search archive <span>↗</span></button>
            </form>
            <div className="hero-footnote">
              <span>Start anywhere</span>
              <span className="footnote-line" />
              <span>Follow every link</span>
              <span className="footnote-line" />
              <span>Race your memory</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustration of a racing circuit">
            <div className="hero-art-top">
              <span>AA / 001</span>
              <span>ARCHIVE OPEN</span>
            </div>
            <div className="track-art">
              <div className="track-track track-one" />
              <div className="track-track track-two" />
              <div className="track-track track-three" />
              <div className="track-line" />
              <span className="track-marker marker-one">1950</span>
              <span className="track-marker marker-two">2025</span>
              <span className="track-number">01</span>
              <span className="track-label">THE LONG GAME</span>
            </div>
            <div className="hero-art-bottom">
              <span>75 YEARS OF WORLD CHAMPIONSHIP HISTORY</span>
              <span>EST. 1950</span>
            </div>
          </div>
        </div>
        <div className="hero-metrics">
          <div>
            <strong>{championNames.length}</strong>
            <span>world champions</span>
          </div>
          <div>
            <strong>{articles.length}</strong>
            <span>starter articles</span>
          </div>
          <div>
            <strong>{kindCounts.length}</strong>
            <span>archive categories</span>
          </div>
          <div className="metric-note">A growing archive — not the final grid.</div>
        </div>
      </section>

      <Suspense fallback={<DailyFallback />}>
        <DailyContent />
      </Suspense>

      <section className="explore-section page-width">
        <div className="section-heading section-heading-inline">
          <div>
            <p className="eyebrow">THE ARCHIVE</p>
            <h2>Start your deep dive.</h2>
          </div>
          <Link className="text-link" href="/encyclopedia">
            Browse all articles <span>↗</span>
          </Link>
        </div>
        <div className="category-strip">
          {kindCounts.map(({ kind, count }) => (
            <Link
              className="category-tile"
              href={`/encyclopedia?kind=${kind}`}
              key={kind}
            >
              <span>{kindLabels[kind]}</span>
              <strong>{String(count).padStart(2, "0")}</strong>
              <i>↗</i>
            </Link>
          ))}
        </div>
        <div className="article-grid">
          {featuredArticles.map((article) => (
            <ArticleCard article={article} key={article.slug} />
          ))}
        </div>
      </section>

      <section className="games-band">
        <div className="page-width games-band-inner">
          <div className="games-intro">
            <p className="eyebrow">THE PADDOCK IS YOURS</p>
            <h2>Know your history?</h2>
            <p>
              Put the archive to work. Four ways to test your F1 memory,
              from a quick lap to a full-distance challenge.
            </p>
            <Link className="button button-light" href="/games">
              Enter the games room <span>↗</span>
            </Link>
          </div>
          <div className="game-mini-grid">
            {gameCards.map((game) => (
              <Link className="game-mini-card" href={`/games/${game.slug}`} key={game.slug}>
                <span>{game.icon}</span>
                <div>
                  <small>{game.tag}</small>
                  <strong>{game.title}</strong>
                </div>
                <i>↗</i>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <p className="coverage-note page-width">
        Apex Archive is an independent starter collection. Historical coverage
        is growing; article sources and licensing notes are available on each
        page.
      </p>
    </main>
  );
}
