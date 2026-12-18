import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { articles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Search the archive",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q: rawQuery } = await searchParams;
  const q = Array.isArray(rawQuery) ? rawQuery[0] ?? "" : rawQuery ?? "";
  const query = q.trim().toLowerCase();
  const results = query
    ? articles.filter((article) =>
        `${article.title} ${article.eyebrow} ${article.summary} ${article.paragraphs.join(" ")}`
          .toLocaleLowerCase()
          .includes(query),
      )
    : [];

  return (
    <main className="page-width archive-page">
      <div className="page-intro">
        <p className="eyebrow">SEARCH / ARCHIVE</p>
        <h1>Find your next rabbit hole.</h1>
        <p>Search article titles, categories and summaries.</p>
      </div>
      <form className="archive-filter search-page-form" action="/search">
        <label>
          <span className="sr-only">Search query</span>
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Driver, team, circuit, car or season..."
            autoFocus
          />
        </label>
        <button className="button button-dark" type="submit">Search ↗</button>
      </form>
      {query ? (
        <>
          <div className="results-meta">
            <span>
              {results.length} {results.length === 1 ? "result" : "results"} for “{q}”
            </span>
            <span>Search covers {articles.length} starter articles</span>
          </div>
          {results.length ? (
            <div className="article-grid archive-results">
              {results.map((article) => (
                <ArticleCard article={article} key={article.slug} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>NO MATCH FOUND</span>
              <h2>We haven’t added that entry yet.</h2>
              <p>Try another name, or browse what’s already in the archive.</p>
              <Link className="text-link" href="/encyclopedia">Browse articles ↗</Link>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">
          <span>START EXPLORING</span>
          <h2>Who or what are you looking for?</h2>
          <p>Search for a driver, team, circuit, car or season.</p>
        </div>
      )}
    </main>
  );
}

function SearchFallback() {
  return (
    <main className="page-width archive-page">
      <div className="page-intro">
        <p className="eyebrow">SEARCH / ARCHIVE</p>
        <h1>Find your next rabbit hole.</h1>
        <p>Loading search…</p>
      </div>
    </main>
  );
}
