-- 11: el gerente decide, por cuenta, si sus vendedores toman fotos de la visita.
alter table config_venta add column if not exists pedir_fotos boolean not null default true;
select 'listo' as resultado;
