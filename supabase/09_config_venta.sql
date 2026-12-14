-- 09: el gerente configura, por cuenta, los motivos de no venta y si se piden monto y unidades.
create table if not exists config_venta (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizaciones,
  cuenta_id uuid not null unique references cuentas on delete cascade,
  motivos text[] not null default '{}',
  pedir_monto boolean not null default true,
  pedir_unidades boolean not null default true
);
alter table config_venta enable row level security;
drop policy if exists "leer config venta" on config_venta;
drop policy if exists "gerente config venta" on config_venta;
create policy "leer config venta" on config_venta for select to authenticated using (org_id = mi_org());
create policy "gerente config venta" on config_venta for all to authenticated using (org_id = mi_org() and soy_gerente()) with check (org_id = mi_org() and soy_gerente());
grant select, insert, update, delete on config_venta to authenticated;
select 'listo' as resultado;
