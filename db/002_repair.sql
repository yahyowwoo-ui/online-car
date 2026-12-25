-- Ремонт кузова за игровые монеты. Цену считает сервер по повреждённым зонам (account.js), база проверяет баланс.
-- Повтор той же операции денег второй раз не берёт. Ничего не удаляет и не меняет в существующих таблицах.
create function public.game_repair(p_user uuid, p_op text, p_cost integer) returns jsonb language plpgsql set search_path = public, pg_temp as $$
declare b bigint; r text := 'ok';
begin
  select balance into b from wallets where user_id = p_user for update;
  if b is null then return jsonb_build_object('result', 'bad'); end if;
  if exists (select 1 from transactions where user_id = p_user and op_id = p_op) then r := 'ok';
  elsif p_cost < 1 or p_cost > 840 then r := 'bad';
  elsif b < p_cost then r := 'poor';
  else perform game_money(p_user, p_op, 'repair', -p_cost);
  end if;
  return game_brief(p_user) || jsonb_build_object('result', r, 'cost', p_cost);
end $$;
revoke all on function public.game_repair(uuid, text, integer) from public, anon, authenticated;
grant execute on function public.game_repair(uuid, text, integer) to service_role;
