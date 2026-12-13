-- 03: ruta de cada vendedor + ajustes para guardar visitas sin duplicar.
-- Se puede correr más de una vez sin problema.

create table if not exists ruta_puntos (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizaciones on delete cascade,
  vendedor_id uuid not null references perfiles on delete cascade,
  punto_id uuid not null references puntos on delete cascade,
  hora text,
  orden int not null default 0,
  unique (vendedor_id, punto_id)
);
alter table ruta_puntos enable row level security;
drop policy if exists "ver ruta" on ruta_puntos;
create policy "ver ruta" on ruta_puntos for select to authenticated
  using (org_id = mi_org() and (soy_gerente() or vendedor_id = auth.uid()));
drop policy if exists "gerente ruta" on ruta_puntos;
create policy "gerente ruta" on ruta_puntos for all to authenticated
  using (org_id = mi_org() and soy_gerente()) with check (org_id = mi_org() and soy_gerente());

-- Fecha de la visita copiada en marcas y fotos (consultas más simples para el panel)
alter table visita_marcas add column if not exists inicio timestamptz;
alter table fotos add column if not exists inicio timestamptz;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'fotos_visita_ruta_uq') then
    alter table fotos add constraint fotos_visita_ruta_uq unique (visita_id, ruta);
  end if;
end $$;
create index if not exists vm_inicio on visita_marcas (inicio);
create index if not exists fotos_inicio on fotos (inicio);

-- El vendedor puede borrar sus visitas "no visitado" (al quitar su ausencia)
drop policy if exists "vendedor quita no visitado" on visitas;
create policy "vendedor quita no visitado" on visitas for delete to authenticated
  using (org_id = mi_org() and vendedor_id = auth.uid() and estado = 'no_visitado');

-- Rutas de ejemplo
insert into ruta_puntos (org_id, vendedor_id, punto_id, orden)
select p.org_id, f.id, p.id, row_number() over (order by p.nombre)
from puntos p join perfiles f on f.nombre = 'Ana P.' and f.org_id = p.org_id
where p.id in (select id from puntos order by nombre limit 8)
on conflict do nothing;

insert into ruta_puntos (org_id, vendedor_id, punto_id, orden)
select p.org_id, f.id, p.id, row_number() over (order by p.nombre)
from puntos p join perfiles f on f.nombre = 'Diana T.' and f.org_id = p.org_id
where p.nombre in ('Autoservicio Norte','Farmacia Vida','Bodega La Unión','Bodega Zárate','Botica Ate Vitarte','Minimarket Santa Clara')
on conflict do nothing;

select (select count(*) from ruta_puntos) as rutas;
