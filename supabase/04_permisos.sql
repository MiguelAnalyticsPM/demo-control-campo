-- 04: permisos de acceso a las tablas (Supabase ahora no los da solos).
-- La seguridad real sigue en las reglas por fila (RLS) que ya creamos: cada quien solo ve lo suyo.
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on all functions in schema public to authenticated;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant execute on functions to authenticated;
-- anon (sin sesión) no debe tocar nada
revoke all on all tables in schema public from anon;
select 'listo' as resultado;
