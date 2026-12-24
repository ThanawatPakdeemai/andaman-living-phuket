-- Run after viewing-email.sql. Safe to re-run: replaces book_viewing only, keeps its grants, touches no rows.
-- Same phone rule as src/lib/phone.ts. Stores the number without spaces or dashes.
create or replace function public.book_viewing(p_property text, p_starts timestamptz, p_name text, p_email text, p_phone text)
returns text language plpgsql security definer set search_path = ''
as $$
declare
  h int := extract(hour from p_starts at time zone 'Asia/Bangkok');
  phone text := regexp_replace(p_phone, '[[:space:]().-]', '', 'g');
begin
  if p_property !~ '^[a-z0-9_-]{1,40}$'
     or p_starts <= now() or p_starts > now() + interval '31 days'
     or h not between 9 and 17
     or extract(minute from p_starts at time zone 'Asia/Bangkok') <> 0
     or extract(second from p_starts) <> 0
     or length(trim(p_name)) not between 1 and 100
     or p_email !~ '^\S+@\S+\.\S+$' or length(p_email) > 200
     or phone is null or phone !~ '^([+][1-9][0-9]{7,14}|0[0-9]{8,9})$'
  then return 'invalid'; end if;
  insert into public.viewings (property_id, starts_at, name, email, phone)
  values (p_property, p_starts, trim(p_name), p_email, phone)
  on conflict (property_id, starts_at) do nothing;
  return case when found then 'ok' else 'taken' end;
end $$;
