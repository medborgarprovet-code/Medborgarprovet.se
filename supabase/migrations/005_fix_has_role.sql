-- Kör denna fil i Supabase SQL Editor om 004 failade på has_role
-- Skapar roller + has_role() och slutför RLS-policies

-- Enum för roller (hoppar över om den redan finns)
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Roller-tabell (forum-admin använder samma)
CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own roles" ON public.user_roles;
CREATE POLICY "Users can read own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

-- Kontrollera om användaren har en viss roll
CREATE OR REPLACE FUNCTION public.has_role(_role public.app_role, _user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;

-- RLS för studiematerial (tabellerna skapades troligen redan av 004)
ALTER TABLE public.society_subtopics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.society_quiz_questions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Published society subtopics are readable" ON public.society_subtopics;
CREATE POLICY "Published society subtopics are readable"
  ON public.society_subtopics FOR SELECT
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins manage society subtopics" ON public.society_subtopics;
CREATE POLICY "Admins manage society subtopics"
  ON public.society_subtopics FOR ALL
  USING (public.has_role('admin'::public.app_role, auth.uid()))
  WITH CHECK (public.has_role('admin'::public.app_role, auth.uid()));

DROP POLICY IF EXISTS "Society quiz questions are readable" ON public.society_quiz_questions;
CREATE POLICY "Society quiz questions are readable"
  ON public.society_quiz_questions FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Admins manage society quiz questions" ON public.society_quiz_questions;
CREATE POLICY "Admins manage society quiz questions"
  ON public.society_quiz_questions FOR ALL
  USING (public.has_role('admin'::public.app_role, auth.uid()))
  WITH CHECK (public.has_role('admin'::public.app_role, auth.uid()));
