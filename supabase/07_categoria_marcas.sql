-- 07: categoría para agrupar las marcas (ej. Analgésicos > Panadol).
alter table marcas add column if not exists categoria text not null default '';
select 'listo' as resultado;
