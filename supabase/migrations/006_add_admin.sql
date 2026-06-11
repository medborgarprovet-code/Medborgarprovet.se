-- Lägg till ytterligare en admin.
-- Kontot måste redan finnas (personen måste ha registrerat sig i appen).
-- Kör i Supabase → SQL Editor.

insert into public.user_roles (user_id, role)
select id, 'admin'::public.app_role
from auth.users
where lower(email) = lower('medborgarprovet@gmail.com')
  and not exists (
    select 1 from public.user_roles ur
    where ur.user_id = auth.users.id and ur.role = 'admin'
  );
