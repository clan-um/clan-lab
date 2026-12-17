-- Create a private bucket for the resource archive. The Edge Function creates
-- short-lived signed download links after validating the shared access code.
insert into storage.buckets (id, name, public)
values ('clan-resources', 'clan-resources', false)
on conflict (id) do update set public = false;

-- Remove the previous email-auth policy. Downloads now go through the Edge
-- Function, which uses its server-only key to sign a time-limited URL.
drop policy if exists "UM verified users can read CLAN resources" on storage.objects;
