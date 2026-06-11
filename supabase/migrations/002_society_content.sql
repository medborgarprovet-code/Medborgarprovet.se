-- Run this in Supabase SQL Editor (Dashboard → SQL)
-- Moves Samhällskunskap study content + quizzes from the app bundle into the database
-- so material can be added/edited without shipping a new app release.
--
-- Mirrors the existing app data shapes:
--   society_subtopics.sections  = ContentSection[]  (see src/data/societyContent.ts)
--   society_quiz_questions.options = string[]        (see src/data/societyQuiz.ts)

-- ---------------------------------------------------------------------------
-- Study content (one row per subtopic / chapter part)
-- ---------------------------------------------------------------------------
create table if not exists public.society_subtopics (
  id uuid primary key default gen_random_uuid(),
  topic_id text not null,            -- e.g. 'landet-sverige'
  sub_index int not null,            -- 0-based position within the topic
  title text not null,               -- Swedish title (source language)
  sections jsonb not null default '[]'::jsonb,  -- array of ContentSection
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (topic_id, sub_index)
);

create index if not exists society_subtopics_topic_idx
  on public.society_subtopics (topic_id, sub_index);

-- ---------------------------------------------------------------------------
-- Quiz questions (one row per question)
-- ---------------------------------------------------------------------------
create table if not exists public.society_quiz_questions (
  id uuid primary key default gen_random_uuid(),
  topic_id text not null,
  sub_index int not null,
  sort_order int not null default 0,
  question text not null,
  options jsonb not null default '[]'::jsonb,   -- array of strings
  correct_index int not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists society_quiz_questions_topic_idx
  on public.society_quiz_questions (topic_id, sub_index, sort_order);

-- ---------------------------------------------------------------------------
-- updated_at triggers (reuses public.handle_updated_at from 001_profiles.sql)
-- ---------------------------------------------------------------------------
drop trigger if exists society_subtopics_updated_at on public.society_subtopics;
create trigger society_subtopics_updated_at
  before update on public.society_subtopics
  for each row execute procedure public.handle_updated_at();

drop trigger if exists society_quiz_questions_updated_at on public.society_quiz_questions;
create trigger society_quiz_questions_updated_at
  before update on public.society_quiz_questions
  for each row execute procedure public.handle_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
--   Read:  anyone (published study content; quiz questions)
--   Write: admins only (uses existing public.has_role(app_role, uuid))
-- ---------------------------------------------------------------------------
alter table public.society_subtopics enable row level security;
alter table public.society_quiz_questions enable row level security;

-- society_subtopics
drop policy if exists "Published society subtopics are readable" on public.society_subtopics;
create policy "Published society subtopics are readable"
  on public.society_subtopics for select
  using (is_published = true);

drop policy if exists "Admins manage society subtopics" on public.society_subtopics;
create policy "Admins manage society subtopics"
  on public.society_subtopics for all
  using (public.has_role('admin', auth.uid()))
  with check (public.has_role('admin', auth.uid()));

-- society_quiz_questions
drop policy if exists "Society quiz questions are readable" on public.society_quiz_questions;
create policy "Society quiz questions are readable"
  on public.society_quiz_questions for select
  using (true);

drop policy if exists "Admins manage society quiz questions" on public.society_quiz_questions;
create policy "Admins manage society quiz questions"
  on public.society_quiz_questions for all
  using (public.has_role('admin', auth.uid()))
  with check (public.has_role('admin', auth.uid()));
