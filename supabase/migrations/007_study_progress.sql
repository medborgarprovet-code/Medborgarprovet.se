-- Sync study read-progress across web and native for the same user account.

create table if not exists public.study_progress (
  user_id uuid references auth.users on delete cascade not null,
  topic_id text not null,
  sub_index integer not null check (sub_index >= 0),
  read boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, topic_id, sub_index)
);

alter table public.study_progress enable row level security;

create policy "Users can view own study progress"
  on public.study_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own study progress"
  on public.study_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own study progress"
  on public.study_progress for update
  using (auth.uid() = user_id);

create trigger study_progress_updated_at
  before update on public.study_progress
  for each row execute procedure public.handle_updated_at();
