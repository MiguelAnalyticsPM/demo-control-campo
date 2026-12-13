-- 06: monto y unidades vendidas en cada visita (opcionales).
alter table visitas add column if not exists monto_venta numeric(12, 2);
alter table visitas add column if not exists unidades_venta int;
select 'listo' as resultado;
