-- 08: comentario libre del vendedor en cada visita.
alter table visitas add column if not exists comentario text;
select 'listo' as resultado;
