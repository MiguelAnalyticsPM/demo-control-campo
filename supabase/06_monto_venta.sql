-- 06: monto y unidades vendidas en cada visita (opcionales).
alter table visitas add column if not exists monto_venta numeric(12, 2);
alter table visitas add column if not exists unidades_venta int;
-- campos obligatorios u opcionales en los datos adicionales
alter table datos_adicionales add column if not exists obligatorio boolean not null default false;
select 'listo' as resultado;
