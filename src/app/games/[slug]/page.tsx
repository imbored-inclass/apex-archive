import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GamePlayer } from "@/components/game-player";
import { gameCards } from "@/lib/data";

export function generateStaticParams() {
  return gameCards.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = gameCards.find((item) => item.slug === slug);
  return { title: game?.title ?? "Game" };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = gameCards.find((item) => item.slug === slug);
  if (!game) notFound();

  return (
    <main className="page-width game-page">
      <div className="breadcrumbs">
        <Link href="/games">Games room</Link>
        <span>/</span>
        <span>{game.title}</span>
      </div>
      <GamePlayer game={game} />
    </main>
  );
}
