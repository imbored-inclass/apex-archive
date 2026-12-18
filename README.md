# Apex Archive

A searchable motorsport encyclopedia and racing-history game room, built with
Next.js, TypeScript, and Supabase.

## What is here

- Linked article pages for drivers, teams, circuits, seasons, and cars, with
  related-entry navigation and reference sources.
- Search across archive titles, categories, summaries, and article text.
- A daily fact and a date-matched history item when one is available. On dates
  without a matching event, the homepage labels its selection as an archive
  pick rather than implying it happened on that date.
- Four games: world champions roll call, driver portrait quiz, original team
  mark quiz, and a linked-page WikiRace. Each offers Easy, Medium, Hard, and
  Extreme modes with different targets, question counts, or time limits.
- Browser-saved scores for everyone, plus optional Supabase accounts and
  cross-device progress sync.

The archive is an initial, sourced collection—not a complete record of every
driver, season, circuit, car, or constructor. Its data model and article links
are designed to grow. Pages use original summaries and link to references;
they do not reproduce Wikipedia article text.

The starter catalog and season-by-season champions are maintained as typed
records in `src/lib/data.ts`. Supabase currently stores accounts and game
progress; archive content can be moved into a managed catalog as its scope and
editorial workflow grow.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Search, article browsing,
and the games work without account credentials. Driver portraits are requested
from the English Wikipedia REST summary API when a photo quiz question loads;
the game links to the source article and uses an original, locally rendered
illustration if the photo request is unavailable.

## Enable accounts and synced progress

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and
   `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the project API settings. Never put a
   service-role key in the browser or commit credentials.
3. Run `supabase/migrations/20261218000000_game_progress.sql` in the
   Supabase SQL editor (or with the Supabase CLI).
4. Configure the Supabase Auth site URL and email confirmation settings for
   the local or deployed app.

The migration enables row-level security and limits every progress operation
to the signed-in player's own records. Guest scores remain in local browser
storage and are merged into the account the next time a player signs in.

## Data sourcing and attribution

Article pages include links to their public reference sources. Historical facts
and season champions are based on the cited pages and should be checked against
official FIA/F1 records before expanding or republishing the dataset. Driver
portrait thumbnails are served by Wikipedia; the quiz links to each article.
Team game marks are original text-and-color illustrations, not official team
logos. Before adding bundled photography, logos, or third-party datasets, check
the individual asset's license and attribution requirements and record its
source alongside the content.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```
