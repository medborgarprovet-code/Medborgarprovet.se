-- =============================================================================
-- Kör denna fil EN gång i Supabase → SQL Editor
-- Skapar tabeller + seedar Landet Sverige + gör dig till admin (byt e-post nedan)
-- =============================================================================

-- Säkerställ updated_at-trigger (om den inte redan finns)
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Roller + has_role (krävs för admin-RLS och forum-admin)
-- ---------------------------------------------------------------------------
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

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

-- ---------------------------------------------------------------------------
-- Tabeller (002)
-- ---------------------------------------------------------------------------
create table if not exists public.society_subtopics (
  id uuid primary key default gen_random_uuid(),
  topic_id text not null,
  sub_index int not null,
  title text not null,
  sections jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (topic_id, sub_index)
);

create index if not exists society_subtopics_topic_idx
  on public.society_subtopics (topic_id, sub_index);

create table if not exists public.society_quiz_questions (
  id uuid primary key default gen_random_uuid(),
  topic_id text not null,
  sub_index int not null,
  sort_order int not null default 0,
  question text not null,
  options jsonb not null default '[]'::jsonb,
  correct_index int not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists society_quiz_questions_topic_idx
  on public.society_quiz_questions (topic_id, sub_index, sort_order);

drop trigger if exists society_subtopics_updated_at on public.society_subtopics;
create trigger society_subtopics_updated_at
  before update on public.society_subtopics
  for each row execute procedure public.handle_updated_at();

drop trigger if exists society_quiz_questions_updated_at on public.society_quiz_questions;
create trigger society_quiz_questions_updated_at
  before update on public.society_quiz_questions
  for each row execute procedure public.handle_updated_at();

alter table public.society_subtopics enable row level security;
alter table public.society_quiz_questions enable row level security;

drop policy if exists "Published society subtopics are readable" on public.society_subtopics;
create policy "Published society subtopics are readable"
  on public.society_subtopics for select
  using (is_published = true);

drop policy if exists "Admins manage society subtopics" on public.society_subtopics;
create policy "Admins manage society subtopics"
  on public.society_subtopics for all
  using (public.has_role('admin'::public.app_role, auth.uid()))
  with check (public.has_role('admin'::public.app_role, auth.uid()));

drop policy if exists "Society quiz questions are readable" on public.society_quiz_questions;
create policy "Society quiz questions are readable"
  on public.society_quiz_questions for select
  using (true);

drop policy if exists "Admins manage society quiz questions" on public.society_quiz_questions;
create policy "Admins manage society quiz questions"
  on public.society_quiz_questions for all
  using (public.has_role('admin'::public.app_role, auth.uid()))
  with check (public.has_role('admin'::public.app_role, auth.uid()));
begin;

-- Study content (society_subtopics)
insert into public.society_subtopics (topic_id, sub_index, title, sections, is_published) values ('landet-sverige', 0, 'Geografi, klimat och natur', '[{"heading":"Sveriges läge","blocks":[{"type":"p","text":"Sverige ligger i Norden i norra Europa. Norden är en del av Europa och består av fem länder: Sverige, Norge, Danmark, Finland och Island. Sverige är det största landet i Norden."},{"type":"p","text":"Den nordligaste delen av Sverige ligger norr om polcirkeln. Det området kallas för det arktiska området. Där är vintrarna långa och kalla och på vissa platser går solen inte upp under en del av vintern."},{"type":"p","text":"Sverige är ett långt och smalt land. Från Sveriges nordligaste punkt, Treriksröset, till den sydligaste punkten, Smygehuk, är det ungefär 1 600 kilometer. Treriksröset ligger där Sverige, Norge och Finland möts."},{"type":"image","src":"/src/assets/study/norden-map.png","alt":"Karta över Norden med Sverige, Norge, Danmark, Finland och Island samt polcirkeln markerad.","caption":"Norden består av Sverige, Norge, Danmark, Finland och Island. Den streckade linjen visar polcirkeln."}]},{"heading":"Sveriges kust och hav","blocks":[{"type":"p","text":"Sverige har en lång kust eftersom landet ligger nära flera hav."},{"type":"p","text":"Vid Sveriges östra kust ligger Östersjön. I Östersjön ligger också Sveriges två största öar:"},{"type":"ul","items":["Gotland","Öland"]},{"type":"p","text":"Vid Sveriges västra kust ligger haven Skagerrak och Kattegatt. De haven leder vidare ut mot Atlanten."},{"type":"p","text":"Många människor i Sverige bor nära vatten, hav eller sjöar."},{"type":"image","src":"/src/assets/study/sveriges-kust-hav.png","alt":"Karta över Sveriges kust och hav med Skagerrak och Kattegatt på västkusten samt Östersjön på östkusten där Gotland och Öland ligger.","caption":"Sveriges västra kust gränsar till Skagerrak och Kattegatt, östra kusten till Östersjön där Gotland och Öland ligger."}]},{"heading":"Klimatet i Sverige","blocks":[{"type":"p","text":"Trots att Sverige ligger långt norrut har landet ett mildare klimat än många andra områden som ligger på samma breddgrad."},{"type":"p","text":"Det beror på Golfströmmen och den Nordatlantiska strömmen. De transporterar varmt vatten från Mexikanska golfen över Atlanten mot Europa."},{"type":"p","text":"Det varma vattnet gör att luften över havet blir varmare. Vindarna för sedan in den mildare och fuktigare luften över Sverige."},{"type":"p","text":"Därför blir klimatet i Sverige inte lika kallt som i andra länder långt norrut."},{"type":"p","text":"Klimatet skiljer sig också mellan olika delar av Sverige:"},{"type":"ul","items":["I norra Sverige är det kallare och snön ligger ofta kvar länge.","I södra Sverige är vintrarna mildare och somrarna längre."]}]},{"heading":"Sveriges natur och istiden","blocks":[{"type":"p","text":"För ungefär 10 000 år sedan var nästan hela Sverige täckt av flera kilometer tjock is. Den perioden kallas för istiden."},{"type":"p","text":"När isen långsamt började smälta förändrades landskapet i Sverige. Isen formade marken och lämnade tydliga spår efter sig."},{"type":"p","text":"Istiden skapade:"},{"type":"ul","items":["Många sjöar","Skärgårdar med tusentals öar","Slätter där det går att odla","Dalar och fjäll"]},{"type":"p","text":"Det är därför Sverige idag har så mycket vatten och så många sjöar."},{"type":"p","text":"Istiden har också påverkat hur fjällen ser ut idag."},{"type":"image","src":"/src/assets/study/sverige-istiden.jpg","alt":"Snötäckt fjällandskap som påminner om istiden","caption":"Snö och is har format Sveriges landskap sedan istiden."}]},{"heading":"Fjällen","blocks":[{"type":"p","text":"Längs gränsen mellan Sverige och Norge ligger en lång bergskedja som heter Skanderna. Bergskedjan kallas oftast för fjällen."},{"type":"p","text":"I fjällen är klimatet kallt och det blåser mycket. Därför kan nästan inga träd växa högt uppe på fjällen."},{"type":"p","text":"Naturen i fjällen består mest av:"},{"type":"ul","items":["Sten","Gräs","Mossa","Låga växter"]},{"type":"p","text":"Fjällen är populära för vandring, skidåkning och turism."},{"type":"p","text":"Sveriges högsta berg heter Kebnekaise och är cirka 2 000 meter högt."}]},{"heading":"Skogar i Sverige","blocks":[{"type":"p","text":"Mer än hälften av Sveriges yta är täckt av skog."},{"type":"p","text":"I norra Sverige är klimatet kallare. Där växer mest barrträd, till exempel:"},{"type":"ul","items":["Gran","Tall"]},{"type":"p","text":"Barrträd klarar kyla bättre än många andra träd."},{"type":"p","text":"I södra Sverige är klimatet mildare. Där finns fler lövträd, till exempel:"},{"type":"ul","items":["Björk","Ek","Bok"]},{"type":"p","text":"Skogen är en viktig naturresurs i Sverige och används bland annat till:"},{"type":"ul","items":["Papper","Trä","Möbler","Byggmaterial"]},{"type":"image","src":"/src/assets/study/skogar-sverige.png","alt":"Vanliga svenska träd: tall, gran, björk, ek och bok.","caption":"Vanliga träd i Sverige: barrträden tall och gran samt lövträden björk, ek och bok."}]},{"heading":"Sjöar och älvar","blocks":[{"type":"p","text":"Sverige har väldigt många sjöar som finns över hela landet."},{"type":"p","text":"De tre största sjöarna är:"},{"type":"ul","items":["Vänern","Vättern","Mälaren"]},{"type":"p","text":"Många människor bor nära sjöarna och använder dem till:"},{"type":"ul","items":["Dricksvatten","Fiske","Båtliv","Bad"]},{"type":"p","text":"I Sverige finns också många vattendrag, alltså:"},{"type":"ul","items":["Åar","Älvar"]},{"type":"p","text":"De största älvarna finns i norra Sverige. De rinner från fjällen ner mot havet."},{"type":"p","text":"Vattnet från älvarna används bland annat till vattenkraft och elektricitet."}]},{"heading":"Skärgård","blocks":[{"type":"p","text":"En skärgård är ett område i havet med många öar nära land."},{"type":"p","text":"Sverige har flera stora skärgårdar:"},{"type":"ul","items":["Längs norra kusten","Längs östkusten","Runt Stockholm","I Bohuslän","Utanför Göteborg"]},{"type":"p","text":"I Sverige finns ungefär 250 000 öar. Det är fler öar än i något annat land i världen."},{"type":"p","text":"Många öar är små och obebodda, medan andra har hus, vägar och människor som bor där året runt."},{"type":"image","src":"/src/assets/study/skargard.jpg","alt":"Svensk skärgård med klippor, tallar och en liten röd stuga"}]}]'::jsonb, true)
on conflict (topic_id, sub_index) do update set title = excluded.title, sections = excluded.sections, is_published = true, updated_at = now();
insert into public.society_subtopics (topic_id, sub_index, title, sections, is_published) values ('landet-sverige', 1, 'Sveriges indelning och befolkning', '[{"heading":"Sveriges indelning","blocks":[{"type":"p","text":"Sverige delas ofta in i tre stora landsdelar:"},{"type":"ul","items":["Götaland","Svealand","Norrland"]},{"type":"p","text":"De tre landsdelarna har olika natur och klimat."},{"type":"image","src":"/src/assets/study/sverige-landsdelar.png","alt":"Karta över Sveriges tre landsdelar: Norrland i norr (blått), Svealand i mitten (vitt) och Götaland i söder (gult), med större städer markerade.","caption":"Sveriges tre landsdelar – Norrland, Svealand och Götaland – med några av de större städerna utmarkerade."}]},{"heading":"Götaland","blocks":[{"type":"p","text":"Götaland ligger i södra Sverige."},{"type":"p","text":"Här finns många av Sveriges största städer och mest befolkade områden."},{"type":"p","text":"Några större städer i Götaland är:"},{"type":"ul","items":["Göteborg","Malmö","Jönköping","Linköping","Helsingborg"]},{"type":"p","text":"I Götaland finns mycket jordbruk eftersom klimatet är mildare och marken passar bra för odling."}]},{"heading":"Svealand","blocks":[{"type":"p","text":"Svealand ligger i mellersta Sverige."},{"type":"p","text":"Här ligger Sveriges huvudstad Stockholm."},{"type":"p","text":"Andra större städer i Svealand är:"},{"type":"ul","items":["Uppsala","Västerås","Örebro","Karlstad"]},{"type":"p","text":"Svealand har både stora skogar, sjöar och många människor som bor i städer."},{"type":"p","text":"I Svealand ligger också flera viktiga sjöar, bland annat Mälaren."}]},{"heading":"Norrland","blocks":[{"type":"p","text":"Norrland ligger i norra Sverige och är den största landsdelen."},{"type":"p","text":"Norrland täcker mer än hälften av Sveriges yta, men där bor färre människor än i södra Sverige."},{"type":"p","text":"Några större städer i Norrland är:"},{"type":"ul","items":["Umeå","Sundsvall","Luleå","Östersund","Gävle"]},{"type":"p","text":"I Norrland finns:"},{"type":"ul","items":["Stora skogar","Många älvar","Fjäll","Naturresurser som järnmalm och vattenkraft"]},{"type":"p","text":"Vintrarna är ofta längre och kallare än i södra Sverige."}]},{"heading":"Landskap","blocks":[{"type":"p","text":"Sverige är också indelat i 25 landskap."},{"type":"p","text":"Förr i tiden hade landskapen egna lagar och stor betydelse för hur människor levde och styrdes."},{"type":"p","text":"Idag används landskapen mest som kulturella och historiska områden. De används inte längre för att styra Sverige."},{"type":"p","text":"Trots det känner många människor en stark koppling till sitt landskap, särskilt om de är födda där eller bor där."},{"type":"p","text":"Exempel på landskap är:"},{"type":"ul","items":["Skåne","Småland","Dalarna","Lappland","Värmland"]}]},{"heading":"Län och kommuner","blocks":[{"type":"p","text":"Sverige är också indelat i:"},{"type":"ul","items":["21 län","290 kommuner"]},{"type":"p","text":"Länen och kommunerna används för att organisera och styra olika delar av samhället."},{"type":"p","text":"Kommunerna ansvarar bland annat för:"},{"type":"ul","items":["Skolor","Äldreomsorg","Vatten och avlopp","Räddningstjänst","Vissa vägar och lokaltrafik"]},{"type":"p","text":"Länen ansvarar bland annat för:"},{"type":"ul","items":["Sjukvård","Kollektivtrafik","Regional utveckling"]}]},{"heading":"Befolkning i Sverige","blocks":[{"type":"p","text":"I Sverige bor nästan 11 miljoner människor."},{"type":"p","text":"Befolkningen är inte jämnt fördelad över landet."},{"type":"p","text":"De flesta människor bor:"},{"type":"ul","items":["I södra Sverige","Nära kusterna","I eller nära städer"]},{"type":"p","text":"Ungefär 85 procent av Sveriges befolkning bor i städer."},{"type":"p","text":"Många människor flyttar till större städer för:"},{"type":"ul","items":["Arbete","Studier","Utbildning","Bättre kommunikationer"]}]},{"heading":"Sveriges största städer","blocks":[{"type":"p","text":"De tre största städerna i Sverige är:"},{"type":"ul","items":["Stockholm","Göteborg","Malmö"]},{"type":"p","text":"I och omkring dessa tre städer bor ungefär fyra miljoner människor."},{"type":"p","text":"Stockholm är Sveriges huvudstad och ligger i Svealand."},{"type":"p","text":"Göteborg ligger på västkusten i Götaland."},{"type":"p","text":"Malmö ligger längst ner i södra Sverige, nära Danmark."}]}]'::jsonb, true)
on conflict (topic_id, sub_index) do update set title = excluded.title, sections = excluded.sections, is_published = true, updated_at = now();

-- Quiz questions (society_quiz_questions) — replace per topic
delete from public.society_quiz_questions where topic_id = 'landet-sverige';
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 0, 'Hur många länder ingår i Norden?', '["Tre","Fyra","Fem","Sex"]'::jsonb, 2);
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 1, 'Vilket land är störst i Norden?', '["Norge","Finland","Danmark","Sverige"]'::jsonb, 3);
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 2, 'Vad heter Sveriges nordligaste punkt?', '["Smygehuk","Kebnekaise","Treriksröset","Gotland"]'::jsonb, 2);
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 3, 'Hur långt är det från Sveriges nordligaste till sydligaste punkt?', '["800 kilometer","1 200 kilometer","1 600 kilometer","2 000 kilometer"]'::jsonb, 2);
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 4, 'Vilket hav ligger vid Sveriges östra kust?', '["Kattegatt","Atlanten","Skagerrak","Östersjön"]'::jsonb, 3);
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 5, 'Varför har Sverige ett mildare klimat än andra länder på samma breddgrad?', '["För att Sverige har mycket skog","För att Golfströmmen för varmt vatten mot Europa","För att Sverige ligger nära ekvatorn","För att fjällen skyddar mot kall luft"]'::jsonb, 1);
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 6, 'Vad kallas den period när Sverige var täckt av tjock is?', '["Snötiden","Kalla perioden","Istiden","Glacialtiden"]'::jsonb, 2);
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 7, 'Vad heter de tre största sjöarna i Sverige?', '["Mälaren, Hjälmaren och Siljan","Vänern, Vättern och Mälaren","Vänern, Mälaren och Storsjön","Vättern, Bolmen och Hjälmaren"]'::jsonb, 1);
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 8, 'Vad heter Sveriges högsta berg?', '["Sarek","Sylarna","Akka","Kebnekaise"]'::jsonb, 3);
insert into public.society_quiz_questions (topic_id, sub_index, sort_order, question, options, correct_index) values ('landet-sverige', 0, 9, 'Ungefär hur många öar finns det i Sverige?', '["10 000","100 000","250 000","500 000"]'::jsonb, 2);

commit;

-- ---------------------------------------------------------------------------
-- Admin: byt e-post nedan till din inloggningsadress, kör sedan hela filen
-- ---------------------------------------------------------------------------
insert into public.user_roles (user_id, role)
select id, 'admin'::public.app_role
from auth.users
where lower(email) = lower('meryem.khemiri@hotmail.com')
  and not exists (
    select 1 from public.user_roles ur
    where ur.user_id = auth.users.id and ur.role = 'admin'
  );
