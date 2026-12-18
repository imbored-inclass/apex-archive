import Link from "next/link";
import type { ArchiveArticle } from "@/lib/data";

export function ArticleCard({ article }: { article: ArchiveArticle }) {
  return (
    <Link
      href={`/encyclopedia/${article.slug}`}
      className={`article-card card-${article.kind}`}
    >
      <span className="card-kicker">{article.eyebrow}</span>
      <h3>{article.title}</h3>
      <p>{article.summary}</p>
      <span className="card-arrow" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}
