-- 02_datos_demo.sql
-- Datos de ejemplo. Pegar DESPUES de crear los 3 usuarios en Authentication > Users
-- (ana@demo.pe, diana@demo.pe, gerente@demo.pe) y DESPUES de 01_esquema.sql.
-- Se puede correr una sola vez.

do $$
declare
  v_org uuid; v_alfa uuid; v_beta uuid;
begin
  insert into organizaciones (nombre) values ('Demo Distribuidora') returning id into v_org;
  insert into cuentas (org_id, nombre) values (v_org, 'Cuenta Alfa') returning id into v_alfa;
  insert into cuentas (org_id, nombre) values (v_org, 'Cuenta Beta') returning id into v_beta;

  insert into marcas (org_id, cuenta_id, nombre) values
    (v_org, v_alfa, 'Marca A'), (v_org, v_alfa, 'Marca B'),
    (v_org, v_beta, 'Marca C'), (v_org, v_beta, 'Marca D');

  insert into objetivos (org_id, cuenta_id, nombre)
  select v_org, c, o
  from unnest(array[v_alfa, v_beta]) as c,
       unnest(array['Revisar la exhibición de las marcas', 'Verificar stock y quiebres', 'Registrar precios en tienda', 'Ofrecer y registrar la venta']) as o;

  insert into puntos (org_id, nombre, direccion, distrito, zona, cadena)
  select v_org, t.nombre, t.direccion, t.distrito, t.zona, t.cadena from (values
    ('Bodega San Juan', 'Av. Universitaria 1820, Los Olivos', 'Los Olivos', 'Norte', 'Bodega'),
    ('Minimarket El Sol', 'Jr. Los Pinos 340, Los Olivos', 'Los Olivos', 'Norte', 'Minimarket'),
    ('Farmacia Salud Total', 'Av. Alfredo Mendiola 3120, Independencia', 'Independencia', 'Norte', 'Farmacia'),
    ('Bodega Doña Rosa', 'Calle Las Flores 88, Independencia', 'Independencia', 'Norte', 'Bodega'),
    ('Autoservicio Central', 'Av. Tomás Valle 1450, Los Olivos', 'Los Olivos', 'Norte', 'Autoservicio'),
    ('Tienda Don Pepe', 'Jr. Huaraz 510, Comas', 'Comas', 'Norte', 'Bodega'),
    ('Minimarket La Esquina', 'Av. Túpac Amaru 2210, Comas', 'Comas', 'Norte', 'Minimarket'),
    ('Bodega Los Andes', 'Calle Cusco 72, Comas', 'Comas', 'Norte', 'Bodega'),
    ('Botica Fasa Comas', 'Av. Belaunde 410, Comas', 'Comas', 'Norte', 'Farmacia'),
    ('Bodega El Chino', 'Jr. Ayacucho 215, Comas', 'Comas', 'Norte', 'Bodega'),
    ('Minimarket Palomino', 'Av. Los Incas 880, Comas', 'Comas', 'Norte', 'Minimarket'),
    ('Autoservicio Norte', 'Av. Universitaria 3300, Independencia', 'Independencia', 'Norte', 'Autoservicio'),
    ('Farmacia Vida', 'Av. Izaguirre 120, Independencia', 'Independencia', 'Norte', 'Farmacia'),
    ('Bodega La Unión', 'Jr. Tarma 77, Los Olivos', 'Los Olivos', 'Norte', 'Bodega'),
    ('Minimarket Surco Centro', 'Av. Primavera 1500, Surco', 'Surco', 'Sur', 'Minimarket'),
    ('Farmacia San Borja', 'Av. Aviación 2100, Surco', 'Surco', 'Sur', 'Farmacia'),
    ('Autoservicio Mercado', 'Av. Benavides 560, Surco', 'Surco', 'Sur', 'Autoservicio'),
    ('Bodega Chalaca', 'Av. Sáenz Peña 330, Callao', 'Callao', 'Callao', 'Bodega'),
    ('Botica Callao Plaza', 'Av. Colonial 900, Callao', 'Callao', 'Callao', 'Farmacia'),
    ('Minimarket Puerto', 'Av. Argentina 1200, Callao', 'Callao', 'Callao', 'Minimarket'),
    ('Bodega Zárate', 'Av. Las Flores 1500, San Juan de Lurigancho', 'San Juan de Lurigancho', 'Este', 'Bodega'),
    ('Botica Ate Vitarte', 'Av. Nicolás Ayllón 4200, Ate', 'Ate', 'Este', 'Farmacia'),
    ('Minimarket Santa Clara', 'Carretera Central 1100, Ate', 'Ate', 'Este', 'Minimarket'),
    ('Autoservicio La Victoria', 'Av. Aviación 800, La Victoria', 'La Victoria', 'Centro', 'Autoservicio'),
    ('Farmacia Larco', 'Av. Larco 700, Miraflores', 'Miraflores', 'Centro', 'Farmacia'),
    ('Bodega Villa Sol', 'Av. Pachacútec 600, Villa El Salvador', 'Villa El Salvador', 'Sur', 'Bodega'),
    ('Bodega Santa Rosa', 'Av. Izaguirre 900, Los Olivos', 'Los Olivos', 'Norte', 'Bodega'),
    ('Minimarket Condor', 'Av. Universitaria 2500, Independencia', 'Independencia', 'Norte', 'Minimarket'),
    ('Farmacia Comas Plaza', 'Av. Belaunde 1300, Comas', 'Comas', 'Norte', 'Farmacia')
  ) as t (nombre, direccion, distrito, zona, cadena);

  insert into perfiles (id, org_id, nombre, rol, cuenta_id)
  select id, v_org, 'Ana P.', 'vendedor', v_alfa from auth.users where email = 'ana@demo.pe';
  insert into perfiles (id, org_id, nombre, rol, cuenta_id)
  select id, v_org, 'Diana T.', 'vendedor', v_beta from auth.users where email = 'diana@demo.pe';
  insert into perfiles (id, org_id, nombre, rol, cuenta_id)
  select id, v_org, 'Gerente', 'gerente', null from auth.users where email = 'gerente@demo.pe';
end
$$;

-- Revisión: debe mostrar 3 perfiles, 2 cuentas, 4 marcas y 29 puntos.
select (select count(*) from perfiles) as perfiles, (select count(*) from cuentas) as cuentas,
       (select count(*) from marcas) as marcas, (select count(*) from puntos) as puntos;
