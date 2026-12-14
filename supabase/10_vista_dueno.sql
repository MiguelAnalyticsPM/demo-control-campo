-- 10: vista del dueño de la plataforma. Cuentas habilitadas/pausadas y permisos por cuenta.
alter table cuentas add column if not exists habilitada boolean not null default true;
alter table cuentas add column if not exists permisos jsonb not null default '{"analitica":true,"excel":true,"fotos":true}'::jsonb;

alter table perfiles drop constraint if exists perfiles_rol_check;
alter table perfiles add constraint perfiles_rol_check check (rol in ('gerente', 'vendedor', 'dueno'));

create or replace function public.soy_dueno() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from perfiles where id = auth.uid() and rol = 'dueno') $$;

drop policy if exists "dueno ve organizaciones" on organizaciones;
drop policy if exists "dueno maneja cuentas" on cuentas;
drop policy if exists "dueno ve perfiles" on perfiles;
create policy "dueno ve organizaciones" on organizaciones for select to authenticated using (soy_dueno());
create policy "dueno maneja cuentas" on cuentas for all to authenticated using (soy_dueno()) with check (soy_dueno());
create policy "dueno ve perfiles" on perfiles for select to authenticated using (soy_dueno());

-- Paso previo (una vez): en Supabase > Authentication > Users > Add user, crea
-- dueno@demo.pe con clave demo2026 (marca "Auto Confirm User"). Luego corre esto:
insert into perfiles (id, org_id, nombre, rol)
select u.id, (select id from organizaciones order by creado_en limit 1), 'Dueño de la plataforma', 'dueno'
from auth.users u where u.email = 'dueno@demo.pe'
on conflict (id) do update set rol = 'dueno';
select 'listo' as resultado;
