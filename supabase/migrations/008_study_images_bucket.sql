-- Run this in Supabase SQL Editor (Dashboard → SQL)
-- Creates a public Storage bucket for study material images so admins can
-- upload their own pictures from the in-app content editor.
--
--   Read:   public (anyone can view images in study material)
--   Write:  admins only (uses existing public.has_role(app_role, uuid))

-- ---------------------------------------------------------------------------
-- Bucket
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('study-images', 'study-images', true)
on conflict (id) do update set public = true;

-- ---------------------------------------------------------------------------
-- Policies on storage.objects (scoped to the study-images bucket)
-- ---------------------------------------------------------------------------
drop policy if exists "Study images are publicly readable" on storage.objects;
create policy "Study images are publicly readable"
  on storage.objects for select
  using (bucket_id = 'study-images');

drop policy if exists "Admins upload study images" on storage.objects;
create policy "Admins upload study images"
  on storage.objects for insert
  with check (
    bucket_id = 'study-images' and public.has_role('admin', auth.uid())
  );

drop policy if exists "Admins update study images" on storage.objects;
create policy "Admins update study images"
  on storage.objects for update
  using (bucket_id = 'study-images' and public.has_role('admin', auth.uid()))
  with check (bucket_id = 'study-images' and public.has_role('admin', auth.uid()));

drop policy if exists "Admins delete study images" on storage.objects;
create policy "Admins delete study images"
  on storage.objects for delete
  using (bucket_id = 'study-images' and public.has_role('admin', auth.uid()));
