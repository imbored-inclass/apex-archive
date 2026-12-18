import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import {
  articles,
  articleBySlug,
  kindLabels,
} from "@/lib/data";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug[slug];
  return article
    ? { title: article.title, description: article.summary }
    : { title: "Article not found" };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articleBySlug[slug];
  if (!article) notFound();

  const related = article.related
    .map((relatedSlug) => articleBySlug[relatedSlug])
    .filter((item) => item !== undefined);

  return (
    <main className="page-width article-page">
      <div className="breadcrumbs">
        <Link href="/encyclopedia">Encyclopedia</Link>
        <span>/</span>
        <span>{kindLabels[article.kind]}</span>
      </div>
      <div className={`article-hero article-hero-${article.kind}`}>
        <div>
          <p className="eyebrow">{article.eyebrow}</p>
          <h1>{article.title}</h1>
          <p>{article.summary}</p>
        </div>
        <div className="article-index-mark" aria-hidden="true">
          <span>AA</span>
          <strong>{article.kind.slice(0, 1).toUpperCase()}</strong>
          <small>REFERENCE FILE</small>
        </div>
      </div>
      <div className="article-layout">
        <article className="article-body">
          <h2>Overview</h2>
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="article-source">
            <span>Sources & further reading</span>
            <p>
              This original summary is compiled from public reference
              information. Verify details and explore further at the source.
            </p>
            <a href={article.source} target="_blank" rel="noreferrer">
              Open reference source ↗
            </a>
          </div>
        </article>
        <aside className="article-aside">
          <div className="stats-panel">
            <div className="panel-title">AT A GLANCE <span>AA / DATA</span></div>
            {article.stats.map(({ label, value }) => (
              <div className="stat-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <div className="related-panel">
            <div className="panel-title">CONNECTED ARTICLES <span>↗</span></div>
            {related.length ? (
              related.map((item) => (
                <Link
                  className="related-link"
                  href={`/encyclopedia/${item.slug}`}
                  key={item.slug}
                >
                  <span><small>{kindLabels[item.kind]}</small>{item.title}</span>
                  <i>↗</i>
                </Link>
              ))
            ) : (
              <p className="muted-copy">Related entries are coming soon.</p>
            )}
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section className="related-section">
          <div className="section-heading section-heading-inline">
            <div>
              <p className="eyebrow">FOLLOW THE THREAD</p>
              <h2>Keep exploring.</h2>
            </div>
            <Link className="text-link" href="/encyclopedia">All articles ↗</Link>
          </div>
          <div className="article-grid">
            {related.slice(0, 3).map((item) => (
              <ArticleCard article={item} key={item.slug} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
