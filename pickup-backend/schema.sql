-- Slug Pickup: the whole backend, for Supabase (PostgreSQL). Paste into the SQL editor of a NEW project.
-- Nothing works until an owner opens it:  update pickup.settings set is_open = true;
--
-- How privacy works here: the tables live in a schema the web API cannot see, row-level security is on for every one of
-- them with no policies (so even a mistake exposes nothing), and people can only do what the functions at the bottom allow.
-- No function returns an email, a user id, or a list of games someone has been to.

create schema if not exists pickup;
revoke all on schema pickup from public;

create table pickup.settings (
  one boolean primary key default true check (one),
  is_open boolean not null default false,              -- the off switch. false = nobody can create or join
  sports text[] not null default '{basketball}'        -- the pilot starts with one sport
);
insert into pickup.settings default values;

-- Only places on an official recreation page. last_start/closes are the latest we allow, not opening hours.
create table pickup.places (
  id text primary key, name text not null, sports text[] not null, closes time not null default '22:00', active boolean not null default true
);
insert into pickup.places (id, name, sports, closes) values
  ('east-courts', 'East Outdoor Basketball Courts', '{basketball}', '22:00'),
  ('east-field',  'East Upper Field', '{soccer,ultimate,spikeball,other}', '20:00'),
  ('east-sand',   'East Sand Volleyball Courts', '{volleyball}', '20:00'),
  ('east-tennis', 'East Tennis Courts', '{tennis}', '20:00'),
  ('east-gym',    'East Gym (open gym hours only)', '{basketball,volleyball,badminton}', '22:00'),
  ('jog-path',    'East Field jogging path', '{running}', '20:00'),
  ('derby',       'Sgt. Derby Park, Santa Cruz', '{pickleball,tennis}', '20:00');

create table pickup.people (
  id uuid primary key references auth.users (id) on delete cascade,
  nickname text check (nickname ~ '^[[:alpha:]][[:alpha:] ''’-]{0,18}$'),   -- letters only: no links, handles or phone numbers
  is_mod boolean not null default false,
  banned_until timestamptz,
  agreed_at timestamptz not null default now()
);
-- If a paused person deletes their account, only a scrambled fingerprint of the address is kept until the pause ends.
create table pickup.paused (fingerprint text primary key, until timestamptz not null);
create table pickup.games (
  id uuid primary key default gen_random_uuid(),
  host uuid not null references pickup.people (id) on delete cascade,
  sport text not null, place text not null references pickup.places (id),
  starts_at timestamptz not null, ends_at timestamptz not null,
  level text not null check (level in ('all','new','some','strong')),
  vibes text[] not null default '{}' check (vibes <@ '{beginners,fun,competitive,friends,firsttime}'::text[] and cardinality(vibes) <= 3),
  need smallint not null check (need between 1 and 21),
  canceled_at timestamptz, hidden_at timestamptz, cleared_at timestamptz,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);
create index on pickup.games (ends_at) where canceled_at is null;
create index on pickup.games (host, created_at);
create table pickup.going (
  game uuid not null references pickup.games (id) on delete cascade,
  person uuid not null references pickup.people (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (game, person)                            -- one RSVP per person, enforced by the database itself
);
create index on pickup.going (person);
create table pickup.blocks (
  blocker uuid not null references pickup.people (id) on delete cascade,
  blocked uuid not null references pickup.people (id) on delete cascade,
  primary key (blocker, blocked), check (blocker <> blocked)
);
create table pickup.reports (
  id bigint generated always as identity primary key,
  game uuid not null references pickup.games (id) on delete cascade,
  reporter uuid references pickup.people (id) on delete set null,
  reason text not null check (reason in ('unsafe','harassment','fake','place','other')),
  created_at timestamptz not null default now(), resolved_at timestamptz,
  unique (game, reporter)
);
create table pickup.actions (                           -- for rate limits only; emptied after a day
  person uuid not null references pickup.people (id) on delete cascade, kind text not null, at timestamptz not null default now()
);
create index on pickup.actions (person, at);

alter table pickup.settings enable row level security;
alter table pickup.places   enable row level security;
alter table pickup.people   enable row level security;
alter table pickup.games    enable row level security;
alter table pickup.going    enable row level security;
alter table pickup.blocks   enable row level security;
alter table pickup.reports  enable row level security;
alter table pickup.actions  enable row level security;
alter table pickup.paused   enable row level security;
revoke all on all tables in schema pickup from public, anon, authenticated;

/* ---------- who may take part ---------- */
-- Turn this on in Authentication > Hooks > Before User Created. It refuses any address that isn't exactly @ucsc.edu.
create or replace function public.pickup_only_ucsc(event jsonb) returns jsonb language plpgsql set search_path = '' as $$
begin
  if lower(coalesce(event->'user'->>'email', '')) ~ '^[a-z0-9._+-]+@ucsc\.edu$' then return '{}'::jsonb; end if;
  return jsonb_build_object('error', jsonb_build_object('http_code', 403, 'message', 'Please use your @ucsc.edu account.'));
end $$;

-- Checked again on every write, so the app never relies on the sign-in screen alone.
create or replace function pickup.me() returns uuid language plpgsql stable security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'signin' using errcode = 'P0001'; end if;
  if not exists (select 1 from auth.users a where a.id = u and a.email_confirmed_at is not null and lower(a.email) ~ '^[a-z0-9._+-]+@ucsc\.edu$') then raise exception 'ucsc_only' using errcode = 'P0001'; end if;
  if not exists (select 1 from pickup.people p where p.id = u) then raise exception 'agree_first' using errcode = 'P0001'; end if;
  if exists (select 1 from pickup.people p where p.id = u and p.banned_until > now()) then raise exception 'paused' using errcode = 'P0001'; end if;
  return u;
end $$;
create or replace function pickup.limit_to(u uuid, k text, n int, per interval) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(u::text || k, 0));
  if (select count(*) from pickup.actions a where a.person = u and a.kind = k and a.at > now() - per) >= n then raise exception 'slow_down' using errcode = 'P0001'; end if;
  insert into pickup.actions (person, kind) values (u, k);
end $$;

/* ---------- what the app can call ---------- */
-- Anyone can look. First names show only to signed-in students, and only for people who chose to share one.
create or replace function public.pickup_list() returns table (id uuid, sport text, place text, starts_at timestamptz, ends_at timestamptz, level text, vibes text[], need int, going int, names text[], im_going boolean, im_host boolean)
language sql stable security definer set search_path = '' as $$
  select g.id, g.sport, g.place, g.starts_at, g.ends_at, g.level, g.vibes, g.need::int,
    (select count(*)::int from pickup.going x where x.game = g.id),
    case when exists (select 1 from pickup.people m where m.id = auth.uid()) then
      coalesce((select array_agg(p.nickname order by x.joined_at) from pickup.going x join pickup.people p on p.id = x.person where x.game = g.id and p.nickname is not null
        and not exists (select 1 from pickup.blocks b where (b.blocker, b.blocked) in ((auth.uid(), p.id), (p.id, auth.uid())))), '{}') else '{}' end,
    exists (select 1 from pickup.going x where x.game = g.id and x.person = auth.uid()),
    coalesce(g.host = auth.uid(), false)
  from pickup.games g
  where g.canceled_at is null and g.hidden_at is null and g.ends_at > now() and g.starts_at < now() + interval '15 days'
    and not exists (select 1 from pickup.blocks b where (b.blocker, b.blocked) in ((auth.uid(), g.host), (g.host, auth.uid())))
  order by g.starts_at limit 100
$$;

create or replace function public.pickup_status() returns table (is_open boolean, sports text[], signed_in boolean, agreed boolean, nickname text, is_mod boolean)
language sql stable security definer set search_path = '' as $$
  select s.is_open, s.sports, auth.uid() is not null, p.id is not null, p.nickname, coalesce(p.is_mod, false) from pickup.settings s left join pickup.people p on p.id = auth.uid()
$$;

-- Agreeing to the ground rules creates the profile. A name is optional. Call again to change or remove it.
create or replace function public.pickup_agree(name text default null) returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); n text := nullif(btrim(name), '');
begin
  if u is null then raise exception 'signin'; end if;
  if not exists (select 1 from auth.users a where a.id = u and a.email_confirmed_at is not null and lower(a.email) ~ '^[a-z0-9._+-]+@ucsc\.edu$') then raise exception 'ucsc_only'; end if;
  if exists (select 1 from pickup.paused z join auth.users a on a.id = u where z.until > now() and z.fingerprint = encode(sha256(convert_to(lower(a.email), 'UTF8')), 'hex')) then raise exception 'paused'; end if;
  if n is not null and n !~ '^[[:alpha:]][[:alpha:] ''’-]{0,18}$' then raise exception 'bad_name'; end if;
  insert into pickup.people (id, nickname) values (u, n) on conflict (id) do update set nickname = excluded.nickname;
end $$;

create or replace function public.pickup_create(p_sport text, p_place text, p_starts timestamptz, p_minutes int, p_level text, p_vibes text[], p_need int) returns uuid
language plpgsql security definer set search_path = '' as $$
declare u uuid := pickup.me(); st pickup.settings; pl pickup.places; e timestamptz := p_starts + make_interval(mins => p_minutes); a timestamp := p_starts at time zone 'America/Los_Angeles'; z timestamp := (p_starts + make_interval(mins => p_minutes)) at time zone 'America/Los_Angeles'; g uuid;
begin
  select * into st from pickup.settings; if not st.is_open then raise exception 'closed'; end if;
  if not (p_sport = any (st.sports)) then raise exception 'sport_later'; end if;
  select * into pl from pickup.places where id = p_place and active; if not found or not (p_sport = any (pl.sports)) then raise exception 'bad_place'; end if;
  if p_minutes is null or p_minutes not between 30 and 240 then raise exception 'bad_length'; end if;
  if p_starts is null or p_starts < now() - interval '10 minutes' or p_starts > now() + interval '14 days' then raise exception 'bad_time'; end if;
  if a::time < '06:00' or z::date <> a::date or z::time > pl.closes then raise exception 'too_late'; end if;
  if p_need is null or p_need not between 1 and 21 then raise exception 'bad_need'; end if;
  perform pickup.limit_to(u, 'create', 4, interval '1 day');
  if (select count(*) from pickup.games x where x.host = u and x.canceled_at is null and x.ends_at > now()) >= 2 then raise exception 'two_games'; end if;
  if exists (select 1 from pickup.games x where x.host = u and x.canceled_at is null and tstzrange(x.starts_at, x.ends_at) && tstzrange(p_starts, e)) then raise exception 'overlap'; end if;
  insert into pickup.games (host, sport, place, starts_at, ends_at, level, vibes, need) values (u, p_sport, p_place, p_starts, e, p_level, coalesce(p_vibes, '{}'), p_need) returning id into g;
  insert into pickup.going (game, person) values (g, u);
  return g;
end $$;

create or replace function public.pickup_join(p_game uuid) returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := pickup.me(); g pickup.games;
begin
  if not (select is_open from pickup.settings) then raise exception 'closed'; end if;
  select * into g from pickup.games where id = p_game for update;       -- one at a time, so the last spot can't go to two people
  if not found or g.canceled_at is not null or g.hidden_at is not null or g.ends_at <= now()
    or exists (select 1 from pickup.blocks b where (b.blocker, b.blocked) in ((u, g.host), (g.host, u))) then raise exception 'gone'; end if;
  if exists (select 1 from pickup.going where game = p_game and person = u) then return; end if;
  if (select count(*) from pickup.going where game = p_game) >= g.need + 1 then raise exception 'full'; end if;   -- the host plus the players they asked for
  if (select count(*) from pickup.going x join pickup.games y on y.id = x.game where x.person = u and y.ends_at > now() and y.canceled_at is null) >= 8 then raise exception 'too_many'; end if;
  perform pickup.limit_to(u, 'join', 20, interval '1 day');
  insert into pickup.going (game, person) values (p_game, u) on conflict do nothing;
end $$;

create or replace function public.pickup_leave(p_game uuid) returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'signin'; end if;
  if exists (select 1 from pickup.games where id = p_game and host = u) then raise exception 'host_cancel'; end if;
  delete from pickup.going where game = p_game and person = u;
end $$;

create or replace function public.pickup_cancel(p_game uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  update pickup.games set canceled_at = now() where id = p_game and host = auth.uid() and canceled_at is null;
  if not found then raise exception 'not_yours'; end if;
end $$;

-- Three different students reporting a game hides it until a moderator looks.
create or replace function public.pickup_report(p_game uuid, p_reason text) returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := pickup.me();
begin
  perform pickup.limit_to(u, 'report', 5, interval '1 day');
  if not exists (select 1 from pickup.games where id = p_game) then raise exception 'gone'; end if;
  insert into pickup.reports (game, reporter, reason) values (p_game, u, p_reason) on conflict do nothing;
  update pickup.games set hidden_at = now() where id = p_game and hidden_at is null and cleared_at is null and (select count(*) from pickup.reports r where r.game = p_game and r.resolved_at is null) >= 3;
end $$;

-- Blocks the host of a game without ever revealing who they are. You also leave their game.
create or replace function public.pickup_block_host(p_game uuid) returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := pickup.me(); h uuid;
begin
  select host into h from pickup.games where id = p_game; if h is null then raise exception 'gone'; end if; if h = u then raise exception 'not_yours'; end if;
  insert into pickup.blocks values (u, h) on conflict do nothing;
  delete from pickup.going x using pickup.games g where g.id = x.game and ((g.host = h and x.person = u) or (g.host = u and x.person = h)) and g.ends_at > now();
end $$;
create or replace function public.pickup_unblock_all() returns void language sql security definer set search_path = '' as $$ delete from pickup.blocks where blocker = auth.uid() $$;

-- Deletes the account and everything tied to it, right away.
create or replace function public.pickup_delete_me() returns void language plpgsql security definer set search_path = '' as $$
begin if auth.uid() is null then raise exception 'signin'; end if;
  insert into pickup.paused select encode(sha256(convert_to(lower(a.email), 'UTF8')), 'hex'), p.banned_until from pickup.people p join auth.users a on a.id = p.id where p.id = auth.uid() and p.banned_until > now() on conflict (fingerprint) do update set until = excluded.until;
  delete from auth.users where id = auth.uid(); end $$;

/* ---------- moderators ---------- */
create or replace function pickup.need_mod() returns void language plpgsql stable security definer set search_path = '' as $$
begin if not exists (select 1 from pickup.people where id = auth.uid() and is_mod) then raise exception 'mods_only'; end if; end $$;
create or replace function public.pickup_mod_queue() returns table (game uuid, sport text, place text, starts_at timestamptz, reasons text[], hidden boolean, host_games_30d int) language plpgsql stable security definer set search_path = '' as $$
begin perform pickup.need_mod();
  return query select g.id, g.sport, g.place, g.starts_at, array_agg(r.reason), g.hidden_at is not null, (select count(*)::int from pickup.games z where z.host = g.host)
  from pickup.reports r join pickup.games g on g.id = r.game where r.resolved_at is null group by g.id order by count(*) desc; end $$;
create or replace function public.pickup_mod_act(p_game uuid, p_what text) returns void language plpgsql security definer set search_path = '' as $$
begin perform pickup.need_mod();
  if p_what not in ('keep','remove','pause_host','clear_names') then raise exception 'bad_action'; end if;
  if p_what = 'clear_names' then update pickup.people set nickname = null where id in (select person from pickup.going where game = p_game); return; end if;
  if p_what = 'keep' then update pickup.games set hidden_at = null, cleared_at = now() where id = p_game; else update pickup.games set hidden_at = coalesce(hidden_at, now()) where id = p_game; end if;
  if p_what = 'pause_host' then
    update pickup.people set banned_until = now() + interval '30 days' where id = (select host from pickup.games where id = p_game) and not is_mod;
    update pickup.games set canceled_at = coalesce(canceled_at, now()) where host = (select host from pickup.games where id = p_game) and ends_at > now();
  end if;
  update pickup.reports set resolved_at = now() where game = p_game and resolved_at is null; end $$;

/* ---------- forgetting ---------- */
-- Ended and canceled games, and who went, are deleted a day later. Reported games are kept 30 days so a moderator can act.
create or replace function pickup.forget() returns void language sql security definer set search_path = '' as $$
  delete from pickup.games g where coalesce(g.canceled_at, g.ends_at) < now() - interval '1 day' and not exists (select 1 from pickup.reports r where r.game = g.id and r.created_at > now() - interval '30 days');
  delete from pickup.actions where at < now() - interval '1 day';
  delete from pickup.paused where until < now();
$$;
do $$ begin   -- hourly on Supabase, where pg_cron exists
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron; perform cron.schedule('pickup-forget', '17 * * * *', 'select pickup.forget()');
  end if;
end $$;

/* ---------- permissions: deny everything, then allow by name ---------- */
revoke execute on all functions in schema pickup from public, anon, authenticated;
do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig, p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname like 'pickup\_%' loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.sig);
    if f.proname in ('pickup_list', 'pickup_status') then execute format('grant execute on function %s to anon, authenticated', f.sig);
    elsif f.proname = 'pickup_only_ucsc' then if exists (select 1 from pg_roles where rolname = 'supabase_auth_admin') then execute format('grant execute on function %s to supabase_auth_admin', f.sig); end if;
    else execute format('grant execute on function %s to authenticated', f.sig); end if;
  end loop;
end $$;
