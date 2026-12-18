import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import {
  articles,
  kindLabels,
  type ArchiveKind,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Encyclopedia",
  description: "Browse the Apex Archive motorsport encyclopedia.",
};

const kinds = Object.keys(kindLabels) as ArchiveKind[];

export default async function EncyclopediaPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string | string[]; q?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<EncyclopediaFallback />}>
      <EncyclopediaResults searchParams={searchParams} />
    </Suspense>
  );
}

async function EncyclopediaResults({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string | string[]; q?: string | string[] }>;
}) {
  const { kind: rawKind, q: rawQuery } = await searchParams;
  const kindValue = Array.isArray(rawKind) ? rawKind[0] : rawKind;
  const q = Array.isArray(rawQuery) ? rawQuery[0] ?? "" : rawQuery ?? "";
  const kind = kinds.includes(kindValue as ArchiveKind)
    ? (kindValue as ArchiveKind)
    : undefined;
  const normalizedQuery = q.trim().toLowerCase();
  const results = articles.filter((article) => {
    const matchesKind = !kind || article.kind === kind;
    const matchesQuery =
      !normalizedQuery ||
      `${article.title} ${article.eyebrow} ${article.summary}`
        .toLocaleLowerCase()
        .includes(normalizedQuery);
    return matchesKind && matchesQuery;
  });

  return (
    <main className="page-width archive-page">
      <div className="page-intro">
        <p className="eyebrow">KNOWLEDGE / INDEX</p>
        <h1>The encyclopedia.</h1>
        <p>
          Follow the connections between the people, places, teams and
          machines that make up Formula One.
        </p>
      </div>
      <form className="archive-filter" action="/encyclopedia">
        <label>
          <span className="sr-only">Filter articles by name</span>
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search within the archive"
          />
        </label>
        <label>
          <span className="sr-only">Filter by category</span>
          <select name="kind" defaultValue={kind ?? ""}>
            <option value="">All categories</option>
            {kinds.map((item) => (
              <option value={item} key={item}>
                {kindLabels[item]}
              </option>
            ))}
          </select>
        </label>
        <button className="button button-dark" type="submit">Filter ↗</button>
      </form>
      <div className="results-meta">
        <span>{results.length} {results.length === 1 ? "article" : "articles"}</span>
        <span>Historical coverage is expanding</span>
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
          <h2>That entry isn’t in the archive yet.</h2>
          <p>Try a different spelling or browse another category.</p>
          <Link className="text-link" href="/encyclopedia">Clear filters ↗</Link>
        </div>
      )}
    </main>
  );
}

function EncyclopediaFallback() {
  return (
    <main className="page-width archive-page">
      <div className="page-intro">
        <p className="eyebrow">KNOWLEDGE / INDEX</p>
        <h1>The encyclopedia.</h1>
        <p>Loading the archive index…</p>
      </div>
    </main>
  );
}
