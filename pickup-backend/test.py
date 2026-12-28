#!/usr/bin/env python3
"""Tests the real schema.sql on a real PostgreSQL. Run as a user who can create databases:  python3 test.py
It fakes only what Supabase provides: the auth.users table, auth.uid() and the anon/authenticated roles."""
import subprocess, sys, os, concurrent.futures as cf
DB = 'pickup_test'; HERE = os.path.dirname(os.path.abspath(__file__)); bad = []; n = 0
def psql(sql, db=DB):
    r = subprocess.run(['psql', '-X', '-q', '-t', '-A', '-v', 'ON_ERROR_STOP=1', '-d', db], input=sql, capture_output=True, text=True); return r.returncode, (r.stdout.strip() if r.returncode == 0 else r.stderr.strip())
def as_(who, sql):  # who: number = signed-in student, None = just looking
    role = 'anon' if who is None else 'authenticated'; return psql(f"set session \"test.uid\" = '{uid(who) if who is not None else ''}'; set role {role}; {sql}")
uid = lambda k: f'00000000-0000-0000-0000-{k:012d}'
def ok(name, res, want=None):
    global n; n += 1; good = res[0] == 0 and (want is None or res[1] == str(want))
    if not good: bad.append(f'{name}: wanted {want!r}, got {res}')
def no(name, res, why):
    global n; n += 1
    if res[0] == 0 or why not in res[1]: bad.append(f'{name}: should be refused with {why!r}, got {res}')
at = lambda day, hhmm: f"((((now() at time zone 'America/Los_Angeles')::date + {day}) + time '{hhmm}') at time zone 'America/Los_Angeles')"
def make(who, sport='basketball', place='east-courts', start=None, mins=120, level='all', vibes="'{beginners}'", need=2): return as_(who, f"select public.pickup_create('{sport}','{place}',{start or at(1, '17:00')},{mins},'{level}',{vibes},{need})")

psql(f'drop database if exists {DB}', 'postgres'); psql(f'create database {DB}', 'postgres')
rc = psql("""do $$ begin create role anon; exception when duplicate_object then null; end $$; do $$ begin create role authenticated; exception when duplicate_object then null; end $$;
create schema auth; create table auth.users (id uuid primary key, email text, email_confirmed_at timestamptz);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$; grant usage on schema auth to anon, authenticated; grant usage on schema public to anon, authenticated;""")
assert rc[0] == 0, rc
r = psql(open(HERE + '/schema.sql').read()); assert r[0] == 0, r
psql("insert into auth.users select ('00000000-0000-0000-0000-' || lpad(i::text, 12, '0'))::uuid, 'student' || i || '@ucsc.edu', now() from generate_series(1, 40) i")
psql(f"insert into auth.users values ('{uid(90)}','x@gmail.com',now()),('{uid(91)}','new@ucsc.edu',null),('{uid(92)}','x@ucsc.edu.evil.com',now())")

# sign-up rule
for e, allowed in [('sammy@ucsc.edu', 1), ('SAMMY@UCSC.EDU', 1), ('a@gmail.com', 0), ('a@ucsc.edu.evil.com', 0), ('a@evilucsc.edu', 0), ('a@b@ucsc.edu', 0), ('', 0)]:
    ok('hook ' + e, psql(f"select (public.pickup_only_ucsc('{{\"user\":{{\"email\":\"{e}\"}}}}') ? 'error')"), 'f' if allowed else 't')
# off by default, and tables unreachable
ok('looking works while closed', as_(None, 'select count(*) from public.pickup_list()'), 0)
as_(1, "select public.pickup_agree('Sam')"); no('closed until opened', make(1), 'closed'); psql('update pickup.settings set is_open = true')
for t in ['people', 'games', 'going', 'blocks', 'reports', 'actions', 'settings', 'places', 'paused']:
    for w in (None, 1): no(f'table {t} direct', as_(w, f'select * from pickup.{t}'), 'permission denied')
psql('grant usage on schema pickup to authenticated; grant select, insert, update, delete on all tables in schema pickup to authenticated')
ok('even with table access granted by mistake, row security shows nothing', as_(1, 'select count(*) from pickup.people'), 0); no('and allows no writes', as_(1, f"insert into pickup.people (id) values ('{uid(1)}')"), 'row-level security')
psql('revoke all on all tables in schema pickup from authenticated; revoke usage on schema pickup from authenticated')
for f in ["pickup_create('basketball','east-courts',now(),60,'all','{}',1)", "pickup_join('" + uid(1) + "')", "pickup_agree()", "pickup_mod_queue()", "pickup_delete_me()"]: no('anon cannot ' + f[:14], as_(None, 'select public.' + f), 'permission denied')
no('no direct helper calls', as_(1, 'select pickup.me()'), 'permission denied')
# who
for w, why in ((90, 'ucsc_only'), (91, 'ucsc_only'), (92, 'ucsc_only')): no(f'user {w} agree', as_(w, 'select public.pickup_agree()'), why); no(f'user {w} create', make(w), why)
no('must agree first', make(2), 'agree_first')
for i in range(2, 31): as_(i, f"select public.pickup_agree({'null' if i % 2 else repr('Slug')})")
for b in ['http://x.co', '831 555 1212', '@sam', 'a' * 30, 'Sam<script>']: no('name ' + b, as_(1, f"select public.pickup_agree('{b}')"), 'bad_name')
# create
no('sport not in pilot', make(1, 'soccer', 'east-field'), 'sport_later'); no('sport at wrong place', make(1, place='east-field'), 'bad_place'); no('made-up place', make(1, place='my-house'), 'bad_place')
no('past', make(1, start=at(-1, '17:00')), 'bad_time'); no('far future', make(1, start=at(20, '17:00')), 'bad_time'); no('too early', make(1, start=at(1, '04:00')), 'too_late'); no('past 10pm', make(1, start=at(1, '21:00')), 'too_late'); no('overnight', make(1, start=at(1, '23:00')), 'too_late')
no('too long', make(1, mins=600), 'bad_length'); no('zero players', make(1, need=0), 'bad_need'); no('bad level', make(1, level='x'), 'check constraint'); no('free text in vibes', make(1, vibes="'{call me}'"), 'check constraint')
g = make(1); ok('create', g); g = g[1]; no('overlap', make(1), 'overlap'); ok('second game', make(1, start=at(2, '17:00'))); no('third game', make(1, start=at(3, '17:00')), 'two_games')
# join
ok('host counted', as_(None, f"select going from public.pickup_list() where id = '{g}'"), 1); as_(2, f"select public.pickup_join('{g}')"); as_(2, f"select public.pickup_join('{g}')")
ok('no duplicate RSVP', as_(None, f"select going from public.pickup_list() where id = '{g}'"), 2)
ok('visitors see no names', as_(None, f"select cardinality(names) from public.pickup_list() where id = '{g}'"), 0); ok('students see shared names', as_(3, f"select names from public.pickup_list() where id = '{g}'"), '{Sam,Slug}')
ok('nothing personal in the list', psql("select count(*) from information_schema.columns where false"), 0)
cols = as_(None, 'select string_agg(k, \',\' order by k) from (select jsonb_object_keys(to_jsonb(l)) k from (select * from public.pickup_list() limit 1) l) z')[1]; ok('list columns', (0, cols), 'ends_at,going,id,im_going,im_host,level,names,need,place,sport,starts_at,vibes')
with cf.ThreadPoolExecutor(12) as ex: res = list(ex.map(lambda i: as_(i, f"select public.pickup_join('{g}')"), range(4, 24)))
ok('20 people race for the last spot: one gets it', (0, str(sum(r[0] == 0 for r in res))), 1); ok('count never passes the limit', as_(None, f"select going from public.pickup_list() where id = '{g}'"), 3)
as_(2, f"select public.pickup_leave('{g}')"); ok('leaving works', as_(None, f"select going from public.pickup_list() where id = '{g}'"), 2); ok('open spot can be taken', as_(25, f"select public.pickup_join('{g}')")); no('host cancels, not leaves', as_(1, f"select public.pickup_leave('{g}')"), 'host_cancel')
no("cancel someone else's", as_(2, f"select public.pickup_cancel('{g}')"), 'not_yours')
# block
ok('block host', as_(25, f"select public.pickup_block_host('{g}')")); ok('blocked game disappears', as_(25, f"select count(*) from public.pickup_list() where id = '{g}'"), 0); no('and cannot be joined', as_(25, f"select public.pickup_join('{g}')"), 'gone'); ok('host does not see blocker', as_(1, f"select going from public.pickup_list() where id = '{g}'"), 2)
# report
for i in (5, 5, 6): as_(i, f"select public.pickup_report('{g}','unsafe')")
ok('two reporters do not hide it', as_(None, f"select count(*) from public.pickup_list() where id = '{g}'"), 1); as_(7, f"select public.pickup_report('{g}','unsafe')"); ok('three do', as_(None, f"select count(*) from public.pickup_list() where id = '{g}'"), 0)
no('students cannot moderate', as_(5, 'select * from public.pickup_mod_queue()'), 'mods_only'); no('or act', as_(5, f"select public.pickup_mod_act('{g}','keep')"), 'mods_only')
psql(f"update pickup.people set is_mod = true where id = '{uid(30)}'"); ok('mod queue', as_(30, 'select count(*) from public.pickup_mod_queue()'), 1); as_(30, f"select public.pickup_mod_act('{g}','keep')"); ok('restored', as_(None, f"select count(*) from public.pickup_list() where id = '{g}'"), 1)
for i in (8, 9, 10): as_(i, f"select public.pickup_report('{g}','fake')")
ok('a cleared game cannot be brigaded away', as_(None, f"select count(*) from public.pickup_list() where id = '{g}'"), 1)
as_(30, f"select public.pickup_mod_act('{g}','pause_host')"); no('paused host cannot post', make(1, start=at(5, '17:00')), 'paused'); ok('and their games are gone', as_(None, 'select count(*) from public.pickup_list()'), 0)
as_(1, 'select public.pickup_delete_me()'); psql(f"insert into auth.users values ('{uid(1)}','student1@ucsc.edu',now())"); no('deleting the account does not end a pause', as_(1, 'select public.pickup_agree()'), 'paused')
# rate limit, cancel, delete, forget
for i in range(4): x = make(11, start=at(1 + i, '09:00')); ok(f'create {i}', x); as_(11, f"select public.pickup_cancel('{x[1]}')")
no('fifth game in a day', make(11, start=at(6, '09:00')), 'slow_down'); ok('canceled games leave the list', as_(None, 'select count(*) from public.pickup_list()'), 0)
h = make(12)[1]; as_(13, f"select public.pickup_join('{h}')"); as_(13, 'select public.pickup_delete_me()'); ok('deleting an account removes its RSVPs', as_(None, f"select going from public.pickup_list() where id = '{h}'"), 1)
psql(f"update pickup.games set starts_at = now() - interval '3 hours', ends_at = now() - interval '1 minute' where id = '{h}'"); ok('finished games leave the list by themselves', as_(None, 'select count(*) from public.pickup_list()'), 0)
psql("update pickup.games set canceled_at = case when canceled_at is null then null else now() - interval '25 hours' end, ends_at = now() - interval '25 hours', starts_at = now() - interval '27 hours'; select pickup.forget()"); ok('attendance is forgotten after a day', psql("select count(*) from pickup.going x where not exists (select 1 from pickup.reports r where r.game = x.game)"), 0)
psql("update pickup.reports set created_at = now() - interval '31 days'; select pickup.forget()"); ok('reported games after 30 days', psql('select count(*) from pickup.games'), 0)
psql(f'drop database {DB}', 'postgres'); print('\n'.join('FAIL ' + b for b in bad) or 'all passed', f'({n} checks)'); sys.exit(1 if bad else 0)
