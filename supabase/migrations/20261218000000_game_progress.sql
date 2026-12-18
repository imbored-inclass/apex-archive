create table if not exists public.game_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  game_slug text not null check (
    game_slug in ('champions', 'driver-photo', 'team-mark', 'wiki-race')
  ),
  difficulty text not null check (
    difficulty in ('easy', 'medium', 'hard', 'extreme')
  ),
  best_score integer not null default 0 check (best_score >= 0),
  games_played integer not null default 0 check (games_played >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, game_slug, difficulty)
);

alter table public.game_progress enable row level security;

create policy "Players can read their own game progress"
  on public.game_progress
  for select
  using (auth.uid() = user_id);

create policy "Players can insert their own game progress"
  on public.game_progress
  for insert
  with check (auth.uid() = user_id);

create policy "Players can update their own game progress"
  on public.game_progress
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
