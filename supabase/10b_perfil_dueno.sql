-- 10b: crea el perfil del dueño. Correr DESPUÉS de crear el usuario en Authentication > Users.
-- Funciona aunque el correo se haya escrito con ñ.
insert into perfiles (id, org_id, nombre, rol)
select u.id, (select id from organizaciones order by creado_en limit 1), 'Dueño de la plataforma', 'dueno'
from auth.users u where u.email in ('dueno@demo.pe', 'dueño@demo.pe')
on conflict (id) do update set rol = 'dueno';
select u.email, p.rol from auth.users u left join perfiles p on p.id = u.id where u.email like 'due%';
