-- 01_esquema.sql
-- Esquema de la demo "control de equipos en campo".
-- Se pega UNA VEZ en Supabase > SQL Editor > New query > Run.
-- Modelo: organizacion (tu cliente empresa) > cuentas (ej. Haleon, PepsiCo) > marcas.
-- Cada vendedor atiende una cuenta. Un punto de venta pertenece a la organizacion
-- y puede ser visitado por vendedores de distintas cuentas.

create extension if not exists pgcrypto;

create table organizaciones (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  creado_en timestamptz not null default now()
);

create table cuentas (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizaciones on delete cascade,
  nombre text not null
);

create table perfiles (
  id uuid primary key references auth.users on delete cascade,
  org_id uuid not null references organizaciones on delete cascade,
  nombre text not null,
  rol text not null check (rol in ('gerente', 'vendedor')),
  cuenta_id uuid references cuentas
);

create table marcas (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizaciones on delete cascade,
  cuenta_id uuid not null references cuentas on delete cascade,
  nombre text not null,
  excepto uuid[] not null default '{}'
);

create table puntos (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizaciones on delete cascade,
  nombre text not null,
  direccion text,
  distrito text,
  zona text,
  cadena text,
  lat double precision,
  lng double precision
);

create table objetivos (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizaciones on delete cascade,
  cuenta_id uuid not null references cuentas on delete cascade,
  nombre text not null,
  excepto uuid[] not null default '{}'
);

create table datos_adicionales (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizaciones on delete cascade,
  cuenta_id uuid not null references cuentas on delete cascade,
  nombre text not null,
  tipo text not null check (tipo in ('Sí/No', 'Número', 'Texto corto', 'Elegir una opción', 'Foto')),
  alcance text not null check (alcance in ('marca', 'visita')),
  opciones text[] not null default '{}',
  con_foto boolean not null default false,
  excepto uuid[] not null default '{}'
);

-- El celular genera el id de la visita: así, si reenvía sin señal, no se duplica.
create table visitas (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizaciones on delete cascade,
  punto_id uuid not null references puntos,
  vendedor_id uuid not null references perfiles,
  cuenta_id uuid references cuentas,
  estado text not null default 'atendida' check (estado in ('atendida', 'no_visitado')),
  motivo_no_visita text,
  inicio timestamptz not null default now(),
  duracion_min int not null default 0,
  venta boolean,
  motivos_no_venta text[] not null default '{}',
  otro_motivo text,
  lat double precision,
  lng double precision,
  precision_m int,
  distancia_m int,
  fuera_de_rango boolean not null default false,
  simulado boolean not null default false,
  datos_adicionales jsonb not null default '{}',
  creado_en timestamptz not null default now()
);
create index visitas_org_inicio on visitas (org_id, inicio desc);
create index visitas_vendedor on visitas (vendedor_id, inicio desc);

create table visita_marcas (
  id uuid primary key default gen_random_uuid(),
  visita_id uuid not null references visitas on delete cascade,
  org_id uuid not null references organizaciones on delete cascade,
  marca_id uuid not null references marcas,
  exhibicion_correcta boolean,
  quiebre boolean,
  precio numeric(10, 2),
  datos_adicionales jsonb not null default '{}',
  unique (visita_id, marca_id)
);

create table fotos (
  id uuid primary key default gen_random_uuid(),
  visita_id uuid not null references visitas on delete cascade,
  org_id uuid not null references organizaciones on delete cascade,
  ruta text not null,
  etiqueta text,
  creado_en timestamptz not null default now()
);

create table ausencias (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizaciones on delete cascade,
  vendedor_id uuid not null references perfiles,
  fecha date not null default current_date,
  motivo text not null,
  unique (vendedor_id, fecha)
);

-- ---------- Quién es quién ----------
create or replace function public.mi_org() returns uuid
language sql stable security definer set search_path = public as
$$ select org_id from perfiles where id = auth.uid() $$;

create or replace function public.soy_gerente() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from perfiles where id = auth.uid() and rol = 'gerente') $$;

-- ---------- Seguridad por fila: cada organizacion ve solo lo suyo ----------
alter table organizaciones enable row level security;
alter table cuentas enable row level security;
alter table perfiles enable row level security;
alter table marcas enable row level security;
alter table puntos enable row level security;
alter table objetivos enable row level security;
alter table datos_adicionales enable row level security;
alter table visitas enable row level security;
alter table visita_marcas enable row level security;
alter table fotos enable row level security;
alter table ausencias enable row level security;

create policy "ver mi organizacion" on organizaciones for select to authenticated using (id = mi_org());
create policy "ver perfiles de mi org" on perfiles for select to authenticated using (org_id = mi_org());

-- Configuracion: todos de la org la leen; solo el gerente la cambia.
create policy "leer cuentas" on cuentas for select to authenticated using (org_id = mi_org());
create policy "gerente cuentas" on cuentas for all to authenticated using (org_id = mi_org() and soy_gerente()) with check (org_id = mi_org() and soy_gerente());
create policy "leer marcas" on marcas for select to authenticated using (org_id = mi_org());
create policy "gerente marcas" on marcas for all to authenticated using (org_id = mi_org() and soy_gerente()) with check (org_id = mi_org() and soy_gerente());
create policy "leer puntos" on puntos for select to authenticated using (org_id = mi_org());
create policy "gerente puntos" on puntos for all to authenticated using (org_id = mi_org() and soy_gerente()) with check (org_id = mi_org() and soy_gerente());
-- El vendedor puede guardar la ubicacion de referencia de un punto que aun no la tiene.
create policy "vendedor ubica punto" on puntos for update to authenticated using (org_id = mi_org() and lat is null) with check (org_id = mi_org());
create policy "leer objetivos" on objetivos for select to authenticated using (org_id = mi_org());
create policy "gerente objetivos" on objetivos for all to authenticated using (org_id = mi_org() and soy_gerente()) with check (org_id = mi_org() and soy_gerente());
create policy "leer datos adicionales" on datos_adicionales for select to authenticated using (org_id = mi_org());
create policy "gerente datos adicionales" on datos_adicionales for all to authenticated using (org_id = mi_org() and soy_gerente()) with check (org_id = mi_org() and soy_gerente());

-- Visitas: el vendedor ve y guarda las suyas; el gerente ve todas las de su org.
create policy "ver visitas" on visitas for select to authenticated
  using (org_id = mi_org() and (soy_gerente() or vendedor_id = auth.uid()));
create policy "crear mis visitas" on visitas for insert to authenticated
  with check (org_id = mi_org() and vendedor_id = auth.uid());
create policy "corregir mis visitas" on visitas for update to authenticated
  using (org_id = mi_org() and vendedor_id = auth.uid()) with check (org_id = mi_org() and vendedor_id = auth.uid());
create policy "gerente borra visitas" on visitas for delete to authenticated
  using (org_id = mi_org() and soy_gerente());

create policy "ver marcas de visita" on visita_marcas for select to authenticated
  using (org_id = mi_org() and (soy_gerente() or exists (select 1 from visitas v where v.id = visita_id and v.vendedor_id = auth.uid())));
create policy "crear marcas de visita" on visita_marcas for insert to authenticated
  with check (org_id = mi_org() and exists (select 1 from visitas v where v.id = visita_id and v.vendedor_id = auth.uid()));
create policy "corregir marcas de visita" on visita_marcas for update to authenticated
  using (org_id = mi_org() and exists (select 1 from visitas v where v.id = visita_id and v.vendedor_id = auth.uid()))
  with check (org_id = mi_org());

create policy "ver fotos" on fotos for select to authenticated
  using (org_id = mi_org() and (soy_gerente() or exists (select 1 from visitas v where v.id = visita_id and v.vendedor_id = auth.uid())));
create policy "crear fotos" on fotos for insert to authenticated
  with check (org_id = mi_org() and exists (select 1 from visitas v where v.id = visita_id and v.vendedor_id = auth.uid()));

create policy "ver ausencias" on ausencias for select to authenticated
  using (org_id = mi_org() and (soy_gerente() or vendedor_id = auth.uid()));
create policy "crear mi ausencia" on ausencias for insert to authenticated
  with check (org_id = mi_org() and vendedor_id = auth.uid());
create policy "quitar mi ausencia" on ausencias for delete to authenticated
  using (org_id = mi_org() and vendedor_id = auth.uid());

-- ---------- Fotos: carpeta privada, una subcarpeta por organizacion ----------
insert into storage.buckets (id, name, public) values ('fotos', 'fotos', false)
on conflict (id) do nothing;

create policy "subir fotos a mi org" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = mi_org()::text);
create policy "ver fotos de mi org" on storage.objects for select to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = mi_org()::text);
create policy "gerente borra fotos" on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = mi_org()::text and soy_gerente());
