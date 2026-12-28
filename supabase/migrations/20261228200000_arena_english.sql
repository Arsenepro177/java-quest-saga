-- Moves the arena to English: challenge ids, computer opponents, default names and errors.
-- Safe to run more than once.

alter table public.arena_battles drop constraint if exists arena_battles_challenge_id_fkey;
alter table public.arena_battles add constraint arena_battles_challenge_id_fkey
  foreign key (challenge_id) references public.arena_challenges(id) on update cascade;

update public.arena_challenges c set id = r.new_id
from (values
  ('somme', 'array-sum'),
  ('pair-impair', 'odd-even'),
  ('occurrences', 'count-items'),
  ('sans-doublon', 'unique-ids'),
  ('famille-statut', 'status-family'),
  ('joindre-url', 'join-url'),
  ('masquer-secret', 'mask-secret'),
  ('voyelles', 'count-vowels'),
  ('deux-sommes', 'two-sum'),
  ('dichotomie', 'binary-search'),
  ('grouper-service', 'group-by-team'),
  ('meilleur-client', 'top-customer'),
  ('mot-de-passe', 'strong-password'),
  ('cesar', 'caesar-cipher'),
  ('romains', 'roman-numerals'),
  ('parentheses', 'balanced-brackets'),
  ('sous-chaine', 'longest-substring'),
  ('jointure', 'left-join'),
  ('csv', 'parse-csv'),
  ('routeur', 'route-matcher'),
  ('validation', 'validate-body'),
  ('echapper-html', 'escape-html'),
  ('journaux', 'log-levels'),
  ('spirale', 'spiral-matrix'),
  ('polonaise', 'rpn-calculator'),
  ('labyrinthe', 'maze-path'),
  ('monnaie', 'coin-change'),
  ('transactions', 'atomic-transfers'),
  ('dependances', 'deploy-order'),
  ('limiteur', 'rate-limiter'),
  ('reessais', 'retry-backoff'),
  ('cache-lru', 'lru-cache'),
  ('droits', 'role-permissions')
) as r(old_id, new_id)
where c.id = r.old_id;

update public.arena_battles b set bot_name = r.new_name
from (values
  ('Golem Nul', 'Null Golem'),
  ('Le Segfaulteur', 'The Segfaulter'),
  ('Ogre Binaire', 'Binary Ogre'),
  ('Dame Récursion', 'Lady Recursion')
) as r(old_name, new_name)
where b.bot_name = r.old_name;

drop policy if exists "Le classement est public" on public.arena_players;
drop policy if exists "Ranking is public" on public.arena_players;
create policy "Ranking is public" on public.arena_players for select using (true);

create or replace function public.arena_player() returns public.arena_players
language plpgsql security definer set search_path = public as $$
declare v public.arena_players;
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  insert into profiles (id) values (auth.uid()) on conflict (id) do nothing;
  insert into arena_players (user_id, remaining) values (auth.uid(), arena_series(1))
    on conflict (user_id) do nothing;
  update arena_players set last_seen = now() where user_id = auth.uid() returning * into v;
  return v;
end $$;

create or replace function public.arena_name(p_user uuid) returns text
language sql stable security definer set search_path = public as $$
  select coalesce(nullif(trim(username), ''), 'Warrior-' || left(p_user::text, 4)) from profiles where id = p_user
$$;

create or replace function public.arena_lock(p_battle uuid) returns public.arena_battles
language plpgsql security definer set search_path = public as $$
declare
  b arena_battles;
  v_tests integer;
  v_p2 integer;
begin
  select * into b from arena_battles
    where id = p_battle and (p1 = auth.uid() or p2 = auth.uid()) for update;
  if b.id is null then raise exception 'Battle not found'; end if;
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

create or replace function public.arena_start_bot() returns uuid
language plpgsql security definer set search_path = public as $$
declare
  me arena_players;
  v_battle uuid;
  c arena_challenges;
  v_start timestamptz := now() + interval '4 seconds';
  v_ratio double precision;
begin
  -- One pairing at a time; this lock is taken before the player's.
  perform pg_advisory_xact_lock(hashtext('arena_matchmaking'));
  me := arena_player();
  v_battle := arena_active(me.user_id);
  delete from arena_queue where user_id = me.user_id;
  if v_battle is not null then return v_battle; end if;
  c := arena_pick(me.remaining, arena_tier(me.level), me.user_id, null);
  -- The computer gets faster with the level; above 1, it does not finish in time.
  v_ratio := greatest(0.35, 0.80 - 0.04 * me.level) + random() * 0.4;
  insert into arena_battles (challenge_id, p1, p1_level, p2_level, bot_name, bot_finish_at, started_at, ends_at)
  values (c.id, me.user_id, me.level, me.level,
    (array['Null Golem','The Segfaulter','Binary Ogre','Baron Kernel','Lady Recursion'])[1 + floor(random() * 5)::int],
    v_start + make_interval(secs => c.seconds * v_ratio), v_start, v_start + make_interval(secs => c.seconds))
  returning id into v_battle;
  return v_battle;
end $$;
