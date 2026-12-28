-- Arène : combats en temps réel, matchmaking par niveau, séries de boucliers.
-- Les tables ne sont modifiables que par les fonctions ci-dessous : un joueur ne
-- peut pas écrire lui-même son niveau, ses trophées ou le résultat d'un combat.

create table public.arena_players (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  level integer not null default 1,
  trophies integer not null default 0 check (trophies >= 0),
  remaining text[] not null,
  wins integer not null default 0,
  losses integer not null default 0,
  draws integer not null default 0,
  last_seen timestamptz not null default now()
);
create index arena_players_rank on public.arena_players (trophies desc, level desc);
create index arena_players_seen on public.arena_players (last_seen);

create table public.arena_challenges (
  id text primary key,
  category text not null,
  tier integer not null,
  seconds integer not null,
  tests integer not null
);

create table public.arena_queue (
  user_id uuid primary key references public.arena_players(user_id) on delete cascade,
  joined_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

create table public.arena_battles (
  id uuid primary key default gen_random_uuid(),
  challenge_id text not null references public.arena_challenges(id),
  p1 uuid not null references public.arena_players(user_id) on delete cascade,
  p2 uuid references public.arena_players(user_id) on delete cascade, -- null : ordinateur
  p1_level integer not null,
  p2_level integer not null,
  bot_name text,
  bot_finish_at timestamptz,
  p1_passed integer not null default 0,
  p2_passed integer not null default 0,
  started_at timestamptz not null default now(),
  ends_at timestamptz not null,
  finished_at timestamptz,
  winner smallint, -- 1, 2, ou 0 pour un match nul ; null tant que le combat dure
  p1_reward jsonb,
  p2_reward jsonb
);
create index arena_battles_p1 on public.arena_battles (p1, started_at desc);
create index arena_battles_p2 on public.arena_battles (p2, started_at desc);

alter table public.arena_players enable row level security;
alter table public.arena_challenges enable row level security;
alter table public.arena_queue enable row level security;
alter table public.arena_battles enable row level security;

create policy "Le classement est public" on public.arena_players for select using (true);

insert into public.arena_challenges (id, category, tier, seconds, tests) values
  ('somme', 'bases', 1, 240, 5),
  ('pair-impair', 'bases', 1, 240, 5),
  ('maximum', 'algo', 1, 240, 5),
  ('palindrome', 'algo', 1, 240, 5),
  ('occurrences', 'data', 1, 240, 4),
  ('sans-doublon', 'data', 1, 240, 4),
  ('famille-statut', 'api', 1, 240, 6),
  ('joindre-url', 'api', 1, 240, 4),
  ('snake-case', 'pro', 1, 240, 4),
  ('masquer-secret', 'pro', 1, 240, 5),
  ('fizzbuzz', 'bases', 2, 360, 4),
  ('voyelles', 'bases', 2, 360, 5),
  ('deux-sommes', 'algo', 2, 360, 4),
  ('dichotomie', 'algo', 2, 360, 6),
  ('grouper-service', 'data', 2, 360, 3),
  ('meilleur-client', 'data', 2, 360, 4),
  ('query-string', 'api', 2, 360, 5),
  ('pagination', 'api', 2, 360, 4),
  ('semver', 'pro', 2, 360, 5),
  ('mot-de-passe', 'pro', 2, 360, 6),
  ('cesar', 'bases', 3, 480, 6),
  ('romains', 'bases', 3, 480, 6),
  ('parentheses', 'algo', 3, 480, 6),
  ('sous-chaine', 'algo', 3, 480, 6),
  ('jointure', 'data', 3, 480, 3),
  ('csv', 'data', 3, 480, 4),
  ('routeur', 'api', 3, 480, 5),
  ('validation', 'api', 3, 480, 5),
  ('echapper-html', 'pro', 3, 480, 5),
  ('journaux', 'pro', 3, 480, 4),
  ('spirale', 'bases', 4, 600, 5),
  ('polonaise', 'bases', 4, 600, 5),
  ('labyrinthe', 'algo', 4, 600, 5),
  ('monnaie', 'algo', 4, 600, 5),
  ('transactions', 'data', 4, 600, 5),
  ('dependances', 'data', 4, 600, 5),
  ('limiteur', 'api', 4, 600, 5),
  ('reessais', 'api', 4, 600, 5),
  ('cache-lru', 'pro', 4, 600, 4),
  ('droits', 'pro', 4, 600, 5);

-- ───────────── Règles (miroir de src/lib/arena/rules.ts) ─────────────

create function public.arena_tier(p_level integer) returns integer
language sql immutable as $$ select least(4, 1 + (p_level - 1) / 3) $$;

create function public.arena_series(p_level integer) returns text[]
language sql immutable as $$
  select array_agg((array['bases','algo','data','api','pro'])[(i + p_level - 1) % 5 + 1] order by i)
  from generate_series(0, least(8, 2 + p_level) - 1) i
$$;

-- ───────────── Fonctions internes ─────────────

create function public.arena_player() returns public.arena_players
language plpgsql security definer set search_path = public as $$
declare v public.arena_players;
begin
  if auth.uid() is null then raise exception 'Connexion requise'; end if;
  insert into profiles (id) values (auth.uid()) on conflict (id) do nothing;
  insert into arena_players (user_id, remaining) values (auth.uid(), arena_series(1))
    on conflict (user_id) do nothing;
  update arena_players set last_seen = now() where user_id = auth.uid() returning * into v;
  return v;
end $$;

create function public.arena_name(p_user uuid) returns text
language sql stable security definer set search_path = public as $$
  select coalesce(nullif(trim(username), ''), 'Guerrier-' || left(p_user::text, 4)) from profiles where id = p_user
$$;

create function public.arena_active(p_user uuid) returns uuid
language sql stable security definer set search_path = public as $$
  select id from arena_battles
  where winner is null and ends_at > now() and (p1 = p_user or p2 = p_user)
  order by started_at desc limit 1
$$;

-- Un défi parmi les domaines voulus, en évitant ceux que les joueurs viennent de voir.
create function public.arena_pick(p_cats text[], p_tier integer, p_a uuid, p_b uuid) returns public.arena_challenges
language sql volatile security definer set search_path = public as $$
  select c.* from arena_challenges c
  where c.tier = p_tier and c.category = any (p_cats)
  order by (
    select count(*) from arena_battles b
    where b.challenge_id = c.id and (b.p1 in (p_a, p_b) or b.p2 in (p_a, p_b))
  ), random()
  limit 1
$$;

create function public.arena_reward(p_user uuid, p_outcome text, p_category text, p_bot boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v arena_players;
  v_trophies integer;
  v_old integer;
  v_pos integer;
  v_shield boolean := false;
  v_up boolean := false;
begin
  select * into v from arena_players where user_id = p_user for no key update;
  v_old := v.trophies;
  v_trophies := greatest(0, v.trophies + case p_outcome
    when 'win' then case when p_bot then 15 else 30 end
    when 'loss' then case when p_bot then -5 else -10 end
    else 0 end);
  if p_outcome = 'win' then
    v_pos := array_position(v.remaining, p_category);
    if v_pos is not null then
      v_shield := true;
      v.remaining := v.remaining[:v_pos - 1] || v.remaining[v_pos + 1:];
      if cardinality(v.remaining) = 0 then
        v_up := true;
        v.level := v.level + 1;
        v.remaining := arena_series(v.level);
      end if;
    end if;
  end if;
  update arena_players set
    trophies = v_trophies, level = v.level, remaining = v.remaining,
    wins = wins + (p_outcome = 'win')::int,
    losses = losses + (p_outcome = 'loss')::int,
    draws = draws + (p_outcome = 'draw')::int
  where user_id = p_user;
  return jsonb_build_object('delta', v_trophies - v_old, 'shield', v_shield, 'levelUp', v_up);
end $$;

-- L'appelant doit déjà détenir le verrou sur la ligne du combat.
create function public.arena_settle(p_battle uuid, p_winner integer) returns void
language plpgsql security definer set search_path = public as $$
declare
  b arena_battles;
  v_cat text;
  r1 jsonb;
  r2 jsonb;
  v1 text := case p_winner when 0 then 'draw' when 1 then 'win' else 'loss' end;
  v2 text := case p_winner when 0 then 'draw' when 2 then 'win' else 'loss' end;
begin
  select * into b from arena_battles where id = p_battle;
  select category into v_cat from arena_challenges where id = b.challenge_id;
  -- Verrous toujours pris dans le même ordre, pour éviter un interblocage.
  perform 1 from arena_players where user_id in (b.p1, b.p2) order by user_id for no key update;
  r1 := arena_reward(b.p1, v1, v_cat, b.p2 is null);
  if b.p2 is not null then r2 := arena_reward(b.p2, v2, v_cat, false); end if;
  update arena_battles set winner = p_winner, finished_at = now(), p1_reward = r1, p2_reward = r2
  where id = p_battle;
end $$;

-- Tests déjà réussis par l'ordinateur ; il ne termine qu'à bot_finish_at.
create function public.arena_bot_passed(b public.arena_battles, p_tests integer, p_at timestamptz) returns integer
language sql immutable as $$
  select case when p_at >= b.bot_finish_at then p_tests else least(p_tests - 1, greatest(0, floor(
    p_tests * extract(epoch from p_at - b.started_at) / extract(epoch from b.bot_finish_at - b.started_at))::int)) end
$$;

-- Verrouille le combat de l'appelant et le clôt si l'ordinateur a fini ou si le temps est écoulé.
create function public.arena_lock(p_battle uuid) returns public.arena_battles
language plpgsql security definer set search_path = public as $$
declare
  b arena_battles;
  v_tests integer;
  v_p2 integer;
begin
  select * into b from arena_battles
    where id = p_battle and (p1 = auth.uid() or p2 = auth.uid()) for update;
  if b.id is null then raise exception 'Combat introuvable'; end if;
  if b.winner is not null then return b; end if;
  select tests into v_tests from arena_challenges where id = b.challenge_id;
  if b.p2 is null and b.bot_finish_at <= least(clock_timestamp(), b.ends_at) then
    update arena_battles set p2_passed = v_tests where id = b.id;
    perform arena_settle(b.id, 2);
  elsif clock_timestamp() >= b.ends_at then
    v_p2 := case when b.p2 is null then arena_bot_passed(b, v_tests, b.ends_at) else b.p2_passed end;
    update arena_battles set p2_passed = v_p2 where id = b.id;
    perform arena_settle(b.id, case when b.p1_passed > v_p2 then 1 when b.p1_passed < v_p2 then 2 else 0 end);
  end if;
  select * into b from arena_battles where id = p_battle;
  return b;
end $$;

-- Le combat vu par l'appelant.
create function public.arena_view(b public.arena_battles) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_first boolean := b.p1 = auth.uid();
  v_tests integer;
  v_p2 integer := b.p2_passed;
begin
  select tests into v_tests from arena_challenges where id = b.challenge_id;
  if b.p2 is null and b.winner is null then
    v_p2 := arena_bot_passed(b, v_tests, least(clock_timestamp(), b.ends_at));
  end if;
  return jsonb_build_object(
    'id', b.id,
    'challengeId', b.challenge_id,
    'isBot', b.p2 is null,
    'startedAt', extract(epoch from b.started_at) * 1000,
    'endsAt', extract(epoch from b.ends_at) * 1000,
    'now', extract(epoch from clock_timestamp()) * 1000,
    'myPassed', case when v_first then b.p1_passed else v_p2 end,
    'opponentPassed', case when v_first then v_p2 else b.p1_passed end,
    'opponent', jsonb_build_object(
      'name', case when b.p2 is null then b.bot_name when v_first then arena_name(b.p2) else arena_name(b.p1) end,
      'level', case when v_first then b.p2_level else b.p1_level end),
    'outcome', case when b.winner is null then null when b.winner = 0 then 'draw'
      when (b.winner = 1) = v_first then 'win' else 'loss' end,
    'reward', case when v_first then b.p1_reward else b.p2_reward end
  );
end $$;

-- ───────────── API appelée par l'application ─────────────

create function public.arena_me() returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v arena_players;
  v_late uuid;
begin
  -- Clôt les combats abandonnés (onglet fermé), avant de verrouiller la ligne du joueur.
  for v_late in select id from arena_battles
    where winner is null and ends_at <= now() and (p1 = auth.uid() or p2 = auth.uid()) loop
    perform arena_lock(v_late);
  end loop;
  v := arena_player();
  return jsonb_build_object(
    'level', v.level, 'trophies', v.trophies, 'remaining', v.remaining,
    'wins', v.wins, 'losses', v.losses, 'draws', v.draws,
    'name', arena_name(v.user_id),
    'online', (select count(*) from arena_players where last_seen > now() - interval '60 seconds' and user_id <> v.user_id),
    'activeBattle', arena_active(v.user_id)
  );
end $$;

-- À rappeler toutes les 2 s environ : garde la place dans la file et cherche un adversaire.
-- Même niveau d'abord, puis un écart de 1 après 10 s, de 2 après 20 s.
create function public.arena_search() returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  me arena_players;
  v_battle uuid;
  v_joined timestamptz;
  v_other uuid;
  foe arena_players;
  v_cats text[];
  c arena_challenges;
begin
  -- Un seul appariement à la fois ; verrou pris avant celui du joueur.
  perform pg_advisory_xact_lock(hashtext('arena_matchmaking'));
  me := arena_player();
  v_battle := arena_active(me.user_id);
  if v_battle is not null then
    delete from arena_queue where user_id = me.user_id;
    return jsonb_build_object('battle', v_battle);
  end if;

  delete from arena_queue where last_seen < now() - interval '10 seconds';
  insert into arena_queue (user_id) values (me.user_id)
    on conflict (user_id) do update set last_seen = now() returning joined_at into v_joined;

  select q.user_id into v_other
  from arena_queue q join arena_players p using (user_id)
  where q.user_id <> me.user_id
    and arena_active(q.user_id) is null
    and abs(p.level - me.level) <= least(2, floor(extract(epoch from now() - least(q.joined_at, v_joined)) / 10))
  order by abs(p.level - me.level), q.joined_at
  limit 1;
  if v_other is null then return jsonb_build_object('battle', null); end if;

  select * into foe from arena_players where user_id = v_other;
  -- Un domaine utile aux deux joueurs si possible, sinon à celui qui attend depuis le plus longtemps.
  select array_agg(x) into v_cats from (select unnest(me.remaining) intersect select unnest(foe.remaining)) s(x);
  c := arena_pick(coalesce(v_cats, foe.remaining), arena_tier(least(me.level, foe.level)), me.user_id, foe.user_id);
  insert into arena_battles (challenge_id, p1, p2, p1_level, p2_level, started_at, ends_at)
  values (c.id, me.user_id, foe.user_id, me.level, foe.level,
    now() + interval '4 seconds', now() + interval '4 seconds' + make_interval(secs => c.seconds))
  returning id into v_battle;
  delete from arena_queue where user_id in (me.user_id, foe.user_id);
  return jsonb_build_object('battle', v_battle);
end $$;

create function public.arena_leave() returns void
language sql security definer set search_path = public as $$
  delete from arena_queue where user_id = auth.uid()
$$;

create function public.arena_start_bot() returns uuid
language plpgsql security definer set search_path = public as $$
declare
  me arena_players;
  v_battle uuid;
  c arena_challenges;
  v_start timestamptz := now() + interval '4 seconds';
  v_ratio double precision;
begin
  -- Un seul appariement à la fois ; verrou pris avant celui du joueur.
  perform pg_advisory_xact_lock(hashtext('arena_matchmaking'));
  me := arena_player();
  v_battle := arena_active(me.user_id);
  delete from arena_queue where user_id = me.user_id;
  if v_battle is not null then return v_battle; end if;
  c := arena_pick(me.remaining, arena_tier(me.level), me.user_id, null);
  -- L'ordinateur accélère avec le niveau ; au-delà de 1, il n'a pas fini à temps.
  v_ratio := greatest(0.35, 0.80 - 0.04 * me.level) + random() * 0.4;
  insert into arena_battles (challenge_id, p1, p1_level, p2_level, bot_name, bot_finish_at, started_at, ends_at)
  values (c.id, me.user_id, me.level, me.level,
    (array['Golem Nul','Le Segfaulteur','Ogre Binaire','Baron Kernel','Dame Récursion'])[1 + floor(random() * 5)::int],
    v_start + make_interval(secs => c.seconds * v_ratio), v_start, v_start + make_interval(secs => c.seconds))
  returning id into v_battle;
  return v_battle;
end $$;

create function public.arena_battle(p_battle uuid) returns jsonb
language sql security definer set search_path = public as $$ select arena_view(arena_lock(p_battle)) $$;

-- Signale le nombre de tests réussis. Le premier à tous les réussir gagne :
-- le verrou sur la ligne départage deux envois simultanés.
create function public.arena_report(p_battle uuid, p_passed integer) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  b arena_battles := arena_lock(p_battle);
  v_tests integer;
  v_side integer := case when b.p1 = auth.uid() then 1 else 2 end;
begin
  if b.winner is null and clock_timestamp() >= b.started_at then
    select tests into v_tests from arena_challenges where id = b.challenge_id;
    if v_side = 1 then
      update arena_battles set p1_passed = greatest(p1_passed, least(p_passed, v_tests)) where id = b.id;
    else
      update arena_battles set p2_passed = greatest(p2_passed, least(p_passed, v_tests)) where id = b.id;
    end if;
    if p_passed >= v_tests then perform arena_settle(b.id, v_side); end if;
    select * into b from arena_battles where id = p_battle;
  end if;
  return arena_view(b);
end $$;

create function public.arena_forfeit(p_battle uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare b arena_battles := arena_lock(p_battle);
begin
  if b.winner is null then
    perform arena_settle(b.id, case when b.p1 = auth.uid() then 2 else 1 end);
    select * into b from arena_battles where id = p_battle;
  end if;
  return arena_view(b);
end $$;

create function public.arena_history() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(arena_view(b) order by b.started_at desc), '[]'::jsonb)
  from (select * from arena_battles where winner is not null and (p1 = auth.uid() or p2 = auth.uid())
        order by started_at desc limit 20) b
$$;

create function public.arena_ranking() returns table (user_id uuid, name text, level integer, trophies integer, wins integer)
language sql stable security definer set search_path = public as $$
  select p.user_id, arena_name(p.user_id), p.level, p.trophies, p.wins
  from arena_players p order by p.trophies desc, p.level desc, p.wins desc limit 50
$$;

-- Seule l'API est appelable ; les fonctions internes ne le sont pas.
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig, p.proname from pg_proc p
           join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.proname like 'arena\_%' loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
    if f.proname in ('arena_me','arena_search','arena_leave','arena_start_bot','arena_battle','arena_report','arena_forfeit','arena_history') then
      execute format('grant execute on function %s to authenticated', f.sig);
    elsif f.proname = 'arena_ranking' then
      execute format('grant execute on function %s to anon, authenticated', f.sig);
    end if;
  end loop;
end $$;
