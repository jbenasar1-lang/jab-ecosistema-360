create table public.jab_caja (
 id uuid primary key default gen_random_uuid(),
 fecha date not null,
 area text not null check (area in ('p','t')),
 tipo text not null check (tipo in ('ingreso','egreso')),
 concepto text not null check (length(trim(concepto)) between 1 and 180),
 importe numeric(14,2) not null check (importe > 0 and importe <= 999999999999),
 referencia text not null default '' check (length(referencia)<=100),
 creado timestamptz not null default now()
);
create table public.jab_inventario (
 id uuid primary key default gen_random_uuid(),
 area text not null check (area in ('p','t')),
 nombre text not null check (length(trim(nombre)) between 1 and 180),
 unidad text not null check (unidad in ('unidad','gramo','metro','ml')),
 stock numeric(14,3) not null default 0 check (stock>=0 and stock<=99999999999),
 minimo numeric(14,3) not null default 0 check (minimo>=0 and minimo<=99999999999),
 costo_unitario numeric(14,2) not null default 0 check (costo_unitario>=0 and costo_unitario<=999999999999),
 activo boolean not null default true,
 actualizado timestamptz not null default now()
);
create index jab_caja_fecha_idx on public.jab_caja(fecha desc,id);
create index jab_inventario_area_idx on public.jab_inventario(area,nombre);
alter table public.jab_caja enable row level security;
alter table public.jab_inventario enable row level security;
revoke all on public.jab_caja,public.jab_inventario from public,anon,authenticated;
grant select,insert,update on public.jab_caja,public.jab_inventario to authenticated;
create policy jab_caja_titular on public.jab_caja for all to authenticated using ((select jab_interno.es_titular())) with check ((select jab_interno.es_titular()));
create policy jab_inventario_titular on public.jab_inventario for all to authenticated using ((select jab_interno.es_titular())) with check ((select jab_interno.es_titular()));