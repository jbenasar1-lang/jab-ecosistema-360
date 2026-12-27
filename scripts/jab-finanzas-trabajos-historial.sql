alter table public.jab_caja add column pedido_codigo uuid references public.jab_pedidos(codigo), add column consulta_codigo uuid references public.jab_consultas(codigo);
alter table public.jab_caja add constraint jab_caja_trabajo_area check ((pedido_codigo is null or area='p') and (consulta_codigo is null or area='t'));
create index jab_caja_pedido_idx on public.jab_caja(pedido_codigo) where pedido_codigo is not null;
create index jab_caja_consulta_idx on public.jab_caja(consulta_codigo) where consulta_codigo is not null;
create table public.jab_costos (
 id uuid primary key default gen_random_uuid(), pedido_codigo uuid references public.jab_pedidos(codigo), consulta_codigo uuid references public.jab_consultas(codigo),
 fecha date not null, concepto text not null check(length(trim(concepto)) between 1 and 180),
 importe numeric(14,2) not null check(importe>0 and importe<=999999999999),
 creado timestamptz not null default now(),
 check ((pedido_codigo is not null) <> (consulta_codigo is not null))
);
create index jab_costos_pedido_idx on public.jab_costos(pedido_codigo) where pedido_codigo is not null;
create index jab_costos_consulta_idx on public.jab_costos(consulta_codigo) where consulta_codigo is not null;
alter table public.jab_costos enable row level security;
revoke all on public.jab_costos from public,anon,authenticated;
grant select,insert,update on public.jab_costos to authenticated;
create policy jab_costos_titular on public.jab_costos for all to authenticated using ((select jab_interno.es_titular())) with check ((select jab_interno.es_titular()));
create table public.jab_stock_historial (
 id uuid primary key default gen_random_uuid(), insumo_id uuid not null references public.jab_inventario(id),
 fecha timestamptz not null default now(), anterior numeric(14,3) not null, nuevo numeric(14,3) not null
);
create index jab_stock_historial_insumo_idx on public.jab_stock_historial(insumo_id,fecha desc);
alter table public.jab_stock_historial enable row level security;
revoke all on public.jab_stock_historial from public,anon,authenticated;
grant select,insert on public.jab_stock_historial to authenticated;
create policy jab_stock_historial_titular on public.jab_stock_historial for all to authenticated using ((select jab_interno.es_titular())) with check ((select jab_interno.es_titular()));
create function jab_interno.jab_registrar_stock() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if TG_OP='INSERT' then
  insert into public.jab_stock_historial(insumo_id,anterior,nuevo) values(new.id,0,new.stock);
 elsif old.stock is distinct from new.stock then
  insert into public.jab_stock_historial(insumo_id,anterior,nuevo) values(new.id,old.stock,new.stock);
 end if; return new;
end; $$;
revoke all on function jab_interno.jab_registrar_stock() from public,anon;
grant execute on function jab_interno.jab_registrar_stock() to authenticated;
create trigger jab_stock_auditar after insert or update of stock on public.jab_inventario for each row execute function jab_interno.jab_registrar_stock();