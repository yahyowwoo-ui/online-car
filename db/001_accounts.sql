-- TOJIKISTON RP: аккаунты, кошелёк и прогресс.
-- К таблицам ходит только сервер игры (service_role). Браузеру доступ закрыт: RLS включён, политик нет, права отозваны.

create table public.users (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 100001) unique,
  google_sub text unique check (length(google_sub) between 1 and 255),
  created_at timestamptz not null default now(),
  imported_at timestamptz
);
create table public.vehicle_catalog (
  id text primary key check (id ~ '^[a-z0-9-]{1,24}$'),
  price integer not null default 0 check (price >= 0)
);
insert into public.vehicle_catalog (id) values ('sport'), ('coupe'), ('hatch'), ('sedan'), ('police'), ('jeep'), ('bus');

create table public.profiles (
  user_id uuid primary key references public.users on delete cascade,
  name text not null default '' check (length(name) <= 16),
  xp bigint not null default 0 check (xp >= 0),
  car text references public.vehicle_catalog,
  look jsonb not null default '{}' check (pg_column_size(look) < 2000),
  place jsonb check (pg_column_size(place) < 500),
  updated_at timestamptz not null default now()
);
create table public.player_settings (
  user_id uuid primary key references public.users on delete cascade,
  data jsonb not null default '{}' check (pg_column_size(data) < 2000),
  updated_at timestamptz not null default now()
);
-- сам ключ входа в базе не хранится, только его отпечаток
create table public.player_sessions (
  token_hash text primary key check (length(token_hash) = 64),
  user_id uuid not null references public.users on delete cascade,
  created_at timestamptz not null default now(),
  seen_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '180 days'
);
create index player_sessions_user on public.player_sessions (user_id);

create table public.wallets (
  user_id uuid primary key references public.users on delete cascade,
  balance bigint not null default 0 check (balance >= 0),
  updated_at timestamptz not null default now()
);
-- журнал денег: op_id не повторяется, поэтому повторно отправленная операция ничего не меняет
create table public.transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.users on delete cascade,
  op_id text not null check (length(op_id) between 1 and 100),
  kind text not null,
  amount bigint not null,
  balance_after bigint not null check (balance_after >= 0),
  created_at timestamptz not null default now(),
  unique (user_id, op_id)
);
create index transactions_recent on public.transactions (user_id, kind, created_at);

create table public.player_vehicles (
  user_id uuid not null references public.users on delete cascade,
  car text not null references public.vehicle_catalog,
  acquired_at timestamptz not null default now(),
  primary key (user_id, car)
);
create index player_vehicles_car on public.player_vehicles (car);
create table public.vehicle_upgrades (
  user_id uuid not null,
  car text not null,
  stat text not null check (stat in ('v', 'a', 't', 'b', 'g', 'd')),
  level smallint not null check (level between 1 and 5),
  primary key (user_id, car, stat),
  foreign key (user_id, car) references public.player_vehicles on delete cascade
);
create table public.vehicle_customization (
  user_id uuid not null,
  car text not null,
  tune jsonb not null default '{}' check (pg_column_size(tune) < 2000),
  primary key (user_id, car),
  foreign key (user_id, car) references public.player_vehicles on delete cascade
);
create table public.missions (
  user_id uuid not null references public.users on delete cascade,
  mission text not null check (length(mission) <= 24),
  stars smallint not null default 0 check (stars between 0 and 3),
  best double precision,
  updated_at timestamptz not null default now(),
  primary key (user_id, mission)
);
create table public.leaderboards (
  board text not null check (length(board) <= 32),
  user_id uuid not null references public.users on delete cascade,
  value integer not null check (value > 0),
  updated_at timestamptz not null default now(),
  primary key (board, user_id)
);
create index leaderboards_top on public.leaderboards (board, value);
create index leaderboards_user on public.leaderboards (user_id);

-- заготовки: в игре этих разделов ещё нет, таблицы пустые
create table public.achievements (
  user_id uuid not null references public.users on delete cascade,
  code text not null check (length(code) <= 32),
  got_at timestamptz not null default now(),
  primary key (user_id, code)
);
create table public.inventory (
  user_id uuid not null references public.users on delete cascade,
  item text not null check (length(item) <= 32),
  amount integer not null default 1 check (amount >= 0),
  primary key (user_id, item)
);
create table public.properties (
  code text primary key check (length(code) <= 32),
  user_id uuid references public.users on delete set null,
  bought_at timestamptz
);
create index properties_user on public.properties (user_id);
create table public.friends (
  user_id uuid not null references public.users on delete cascade,
  friend_id uuid not null references public.users on delete cascade,
  accepted boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (user_id, friend_id),
  check (user_id <> friend_id)
);
create index friends_back on public.friends (friend_id);
create table public.admin_logs (
  id bigint generated always as identity primary key,
  admin_id uuid references public.users on delete set null,
  action text not null,
  details jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index admin_logs_admin on public.admin_logs (admin_id);

-- ---------- функции ----------
create function public.game_new_user(p_sub text) returns uuid language plpgsql set search_path = public, pg_temp as $$
declare u uuid;
begin
  insert into users (google_sub) values (p_sub) returning id into u;
  insert into profiles (user_id) values (u);
  insert into player_settings (user_id) values (u);
  insert into wallets (user_id, balance) values (u, 500);
  insert into transactions (user_id, op_id, kind, amount, balance_after) values (u, 'start', 'start', 500, 500);
  return u;
end $$;

create function public.game_state(p_user uuid) returns jsonb language plpgsql set search_path = public, pg_temp as $$
begin
  -- бесплатные машины есть у всех, в том числе добавленные позже
  insert into player_vehicles (user_id, car) select p_user, c.id from vehicle_catalog c where c.price = 0 on conflict do nothing;
  return (select jsonb_build_object(
    'id', u.id, 'number', u.number, 'google', u.google_sub is not null, 'imported', u.imported_at is not null,
    'name', p.name, 'xp', p.xp, 'car', p.car, 'look', p.look, 'place', p.place, 'settings', s.data, 'coins', w.balance,
    'cars', (select coalesce(jsonb_agg(v.car), '[]') from player_vehicles v where v.user_id = u.id),
    'ups', (select coalesce(jsonb_object_agg(x.car, x.l), '{}') from (select car, jsonb_object_agg(stat, level) l from vehicle_upgrades where user_id = u.id group by car) x),
    'tunes', (select coalesce(jsonb_object_agg(c.car, c.tune), '{}') from vehicle_customization c where c.user_id = u.id),
    'best', (select coalesce(jsonb_object_agg(m.mission, jsonb_build_object('v', m.best, 'n', m.stars)), '{}') from missions m where m.user_id = u.id and m.mission not like 'shard%'),
    'found', (select coalesce(jsonb_agg(substr(m.mission, 6)::int), '[]') from missions m where m.user_id = u.id and m.mission like 'shard%'))
  from users u join profiles p on p.user_id = u.id join wallets w on w.user_id = u.id join player_settings s on s.user_id = u.id where u.id = p_user);
end $$;

create function public.game_guest(p_hash text) returns jsonb language plpgsql set search_path = public, pg_temp as $$
declare u uuid := game_new_user(null);
begin
  insert into player_sessions (token_hash, user_id) values (p_hash, u);
  return game_state(u);
end $$;

create function public.game_session(p_hash text) returns jsonb language plpgsql set search_path = public, pg_temp as $$
declare u uuid;
begin
  update player_sessions set seen_at = now(), expires_at = now() + interval '180 days' where token_hash = p_hash and expires_at > now() returning user_id into u;
  if u is null then return null; end if;
  return game_state(u);
end $$;

-- первый вход: Google привязывается к текущему гостю, прогресс остаётся; знакомый Google — открываем его аккаунт
create function public.game_google(p_sub text, p_new text, p_old text) returns jsonb language plpgsql set search_path = public, pg_temp as $$
declare u uuid; g uuid; how text := 'known';
begin
  perform pg_advisory_xact_lock(hashtextextended(p_sub, 0)); -- два первых входа сразу не создадут два аккаунта
  select id into u from users where google_sub = p_sub;
  if u is null then
    select s.user_id into g from player_sessions s join users x on x.id = s.user_id where s.token_hash = p_old and s.expires_at > now() and x.google_sub is null;
    if g is not null then
      update users set google_sub = p_sub where id = g and google_sub is null returning id into u;
      how := 'linked';
    end if;
    if u is null then u := game_new_user(p_sub); how := 'new'; end if;
  end if;
  insert into player_sessions (token_hash, user_id) values (p_new, u);
  if how = 'linked' then delete from player_sessions where token_hash = p_old; end if;
  return game_state(u) || jsonb_build_object('how', how);
end $$;

create function public.game_logout(p_hash text) returns void language sql set search_path = public, pg_temp as $$
  delete from player_sessions where token_hash = p_hash;
$$;

-- единственное место, где меняется баланс. null — такая операция уже была
create function public.game_money(p_user uuid, p_op text, p_kind text, p_amount bigint) returns bigint language plpgsql set search_path = public, pg_temp as $$
declare b bigint;
begin
  select balance into b from wallets where user_id = p_user for update;
  if b is null then raise exception 'no wallet'; end if;
  if exists (select 1 from transactions where user_id = p_user and op_id = p_op) then return null; end if;
  b := b + p_amount;
  if b < 0 then raise exception 'not enough coins'; end if;
  insert into transactions (user_id, op_id, kind, amount, balance_after) values (p_user, p_op, p_kind, p_amount, b);
  update wallets set balance = b, updated_at = now() where user_id = p_user;
  if p_amount > 0 and p_kind <> 'import' then update profiles set xp = xp + p_amount where user_id = p_user; end if;
  return b;
end $$;

create function public.game_brief(p_user uuid) returns jsonb language sql stable set search_path = public, pg_temp as $$
  select jsonb_build_object('coins', w.balance, 'xp', p.xp) from wallets w join profiles p using (user_id) where w.user_id = p_user;
$$;

-- повторяемые награды: у каждого вида свой предел за сутки
create function public.game_earn(p_user uuid, p_op text, p_kind text, p_amount integer, p_day integer) returns jsonb language plpgsql set search_path = public, pg_temp as $$
declare used bigint; n integer;
begin
  if p_amount <= 0 then raise exception 'bad amount'; end if;
  perform 1 from wallets where user_id = p_user for update;
  select coalesce(sum(amount), 0) into used from transactions where user_id = p_user and kind = p_kind and created_at > now() - interval '1 day';
  n := least(p_amount, p_day - used);
  if n > 0 and game_money(p_user, p_op, p_kind, n) is null then n := 0; end if;
  return game_brief(p_user) || jsonb_build_object('paid', greatest(n, 0));
end $$;

create function public.game_race(p_user uuid, p_op text, p_board text, p_amount integer, p_time integer) returns jsonb language plpgsql set search_path = public, pg_temp as $$
begin
  if game_money(p_user, p_op, 'race', p_amount) is not null and p_time > 0 then
    insert into leaderboards as l (board, user_id, value) values (p_board, p_user, p_time)
      on conflict (board, user_id) do update set value = least(l.value, excluded.value), updated_at = now();
  end if;
  return game_brief(p_user) || jsonb_build_object('paid', p_amount);
end $$;

-- звёзды испытаний: каждая оплачивается один раз; повтор даёт немного (решает сервер игры)
create function public.game_mission(p_user uuid, p_id text, p_stars integer, p_value double precision, p_lower boolean, p_op text, p_repeat integer) returns jsonb language plpgsql set search_path = public, pg_temp as $$
declare pay integer := 0; k integer; prize integer[] := array[150, 300, 600]; n integer;
begin
  perform 1 from wallets where user_id = p_user for update;
  insert into missions as m (user_id, mission, stars, best) values (p_user, p_id, p_stars, p_value)
    on conflict (user_id, mission) do update set stars = greatest(m.stars, excluded.stars), updated_at = now(),
      best = case when p_lower then least(m.best, excluded.best) else greatest(m.best, excluded.best) end;
  if p_id like 'shard%' then
    if game_money(p_user, 'shard:' || p_id, 'shard', 100) is not null then pay := 100; end if;
    select count(*) into n from missions where user_id = p_user and mission like 'shard%';
    if n >= 40 and game_money(p_user, 'shard:all', 'shard', 3000) is not null then pay := pay + 3000; end if;
  else
    for k in 1..p_stars loop
      if game_money(p_user, 'star:' || p_id || ':' || k, 'star', prize[k]) is not null then pay := pay + prize[k]; end if;
    end loop;
    if p_repeat > 0 then pay := pay + (game_earn(p_user, p_op, 'repeat', p_repeat, 6000) ->> 'paid')::int; end if;
  end if;
  return game_brief(p_user) || jsonb_build_object('paid', pay);
end $$;

create function public.game_buy_upgrade(p_user uuid, p_op text, p_car text, p_stat text, p_from integer) returns jsonb language plpgsql set search_path = public, pg_temp as $$
declare lvl integer; b bigint; r text := 'ok';
begin
  select balance into b from wallets where user_id = p_user for update; -- покупки одного игрока идут строго по очереди
  select coalesce((select level from vehicle_upgrades where user_id = p_user and car = p_car and stat = p_stat), 0) into lvl;
  if exists (select 1 from transactions where user_id = p_user and op_id = p_op) then r := 'ok'; -- повтор той же покупки
  elsif not exists (select 1 from player_vehicles where user_id = p_user and car = p_car) then r := 'notOwned';
  elsif p_stat not in ('v', 'a', 't', 'b', 'g', 'd') then r := 'bad';
  elsif lvl <> p_from then r := 'changed';
  elsif lvl >= 5 then r := 'max';
  elsif b < 150 + lvl * 100 then r := 'poor';
  else
    perform game_money(p_user, p_op, 'upgrade', -(150 + lvl * 100));
    insert into vehicle_upgrades (user_id, car, stat, level) values (p_user, p_car, p_stat, lvl + 1)
      on conflict (user_id, car, stat) do update set level = excluded.level;
    lvl := lvl + 1;
  end if;
  return game_brief(p_user) || jsonb_build_object('result', r, 'level', lvl);
end $$;

create function public.game_buy_car(p_user uuid, p_op text, p_car text) returns jsonb language plpgsql set search_path = public, pg_temp as $$
declare cost integer; b bigint; r text := 'ok';
begin
  select balance into b from wallets where user_id = p_user for update;
  select price into cost from vehicle_catalog where id = p_car;
  if cost is null then r := 'bad';
  elsif exists (select 1 from player_vehicles where user_id = p_user and car = p_car) then r := 'ok';
  elsif b < cost then r := 'poor';
  else
    if cost > 0 then perform game_money(p_user, p_op, 'car', -cost); end if;
    insert into player_vehicles (user_id, car) values (p_user, p_car);
  end if;
  return game_brief(p_user) || jsonb_build_object('result', r);
end $$;

-- несекретный прогресс: ник, вид, настройки, тюнинг, место. Денег и улучшений здесь нет
create function public.game_save(p_user uuid, p jsonb) returns void language plpgsql set search_path = public, pg_temp as $$
begin
  update profiles set name = coalesce(p ->> 'name', name), look = coalesce(p -> 'look', look), place = coalesce(p -> 'place', place),
    car = coalesce((select v.car from player_vehicles v where v.user_id = p_user and v.car = p ->> 'car'), car), updated_at = now() where user_id = p_user;
  if p ? 'settings' then update player_settings set data = p -> 'settings', updated_at = now() where user_id = p_user; end if;
  if p ? 'tunes' then
    insert into vehicle_customization (user_id, car, tune) select p_user, t.key, t.value from jsonb_each(p -> 'tunes') t
      join player_vehicles v on v.user_id = p_user and v.car = t.key on conflict (user_id, car) do update set tune = excluded.tune;
  end if;
end $$;

-- старый прогресс из браузера переносится один раз на аккаунт; за перенесённые звёзды второй раз не платим
create function public.game_import(p_user uuid, p jsonb) returns jsonb language plpgsql set search_path = public, pg_temp as $$
declare b bigint; n bigint; k text; v jsonb; i integer;
begin
  select balance into b from wallets where user_id = p_user for update;
  update users set imported_at = now() where id = p_user and imported_at is null;
  if not found then return game_state(p_user); end if;
  perform game_state(p_user);
  n := least(greatest(coalesce((p ->> 'coins')::bigint, 500), 0), 50000);
  perform game_money(p_user, 'import', 'import', n - b);
  insert into vehicle_upgrades (user_id, car, stat, level)
    select p_user, c.key, s.key, least(5, (s.value #>> '{}')::int) from jsonb_each(coalesce(p -> 'ups', '{}')) c join player_vehicles o on o.user_id = p_user and o.car = c.key, jsonb_each(c.value) s
    where s.key in ('v', 'a', 't', 'b', 'g', 'd') and (s.value #>> '{}')::int > 0 on conflict do nothing;
  for k, v in select * from jsonb_each(coalesce(p -> 'missions', '{}')) loop
    insert into missions (user_id, mission, stars, best) values (p_user, k, (v ->> 'n')::int, (v ->> 'v')::float8) on conflict do nothing;
    if k like 'shard%' then perform game_money(p_user, 'shard:' || k, 'import', 0);
    else for i in 1..(v ->> 'n')::int loop perform game_money(p_user, 'star:' || k || ':' || i, 'import', 0); end loop; end if;
  end loop;
  if (select count(*) from missions where user_id = p_user and mission like 'shard%') >= 40 then perform game_money(p_user, 'shard:all', 'import', 0); end if;
  return game_state(p_user);
end $$;

-- ---------- доступ ----------
do $$ declare t record; begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t.tablename);
    execute format('revoke all on public.%I from anon, authenticated', t.tablename);
    execute format('grant select, insert, update, delete on public.%I to service_role', t.tablename);
  end loop;
  for t in select p.oid::regprocedure as f from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname like 'game\_%' loop
    execute format('revoke all on function %s from public, anon, authenticated', t.f);
    execute format('grant execute on function %s to service_role', t.f);
  end loop;
end $$;
grant usage on all sequences in schema public to service_role;
