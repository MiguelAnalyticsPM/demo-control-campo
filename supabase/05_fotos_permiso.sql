-- 05: permiso para que cada usuario pueda reintentar el envío de sus fotos (sin esto aparecía "violates row-level security policy").
drop policy if exists "actualizar fotos de mi org" on storage.objects;
create policy "actualizar fotos de mi org" on storage.objects for update to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = mi_org()::text)
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = mi_org()::text);
select 'listo' as resultado;
