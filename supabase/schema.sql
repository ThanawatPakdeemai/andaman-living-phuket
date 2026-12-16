-- Same SQL as the Supabase migration "viewings_booking" (already applied to the live project).
-- Re-run only on a fresh project: the statements are not idempotent.
create table public.viewings (
  id uuid primary key default gen_random_uuid(),
  property_id text not null,
  starts_at timestamptz not null,
  name text not null,
  email text not null,
  phone text not null,
  created_at timestamptz not null default now(),
  unique (property_id, starts_at) -- double-booking guard
);
-- RLS on, no policies: nobody reads/writes the table directly; only the functions below.
alter table public.viewings enable row level security;

-- Hours (Phuket time) already booked for a property on a date.
create function public.taken_hours(p_property text, p_date date)
returns int[] language sql stable security definer set search_path = ''
as $$
  select coalesce(array_agg(extract(hour from starts_at at time zone 'Asia/Bangkok')::int), '{}')
  from public.viewings
  where property_id = p_property
    and starts_at >= (p_date::timestamp at time zone 'Asia/Bangkok')
    and starts_at <  ((p_date + 1)::timestamp at time zone 'Asia/Bangkok');
$$;

-- Returns 'ok', 'taken' or 'invalid'. Re-validates everything: callers are untrusted.
create function public.book_viewing(p_property text, p_starts timestamptz, p_name text, p_email text, p_phone text)
returns text language plpgsql security definer set search_path = ''
as $$
declare h int := extract(hour from p_starts at time zone 'Asia/Bangkok');
begin
  if p_property !~ '^[a-z0-9_-]{1,40}$'
     or p_starts <= now() or p_starts > now() + interval '31 days'
     or h not between 9 and 17
     or extract(minute from p_starts at time zone 'Asia/Bangkok') <> 0
     or extract(second from p_starts) <> 0
     or length(trim(p_name)) not between 1 and 100
     or p_email !~ '^\S+@\S+\.\S+$' or length(p_email) > 200
     or length(trim(p_phone)) not between 8 and 30
  then return 'invalid'; end if;
  insert into public.viewings (property_id, starts_at, name, email, phone)
  values (p_property, p_starts, trim(p_name), p_email, trim(p_phone))
  on conflict (property_id, starts_at) do nothing;
  return case when found then 'ok' else 'taken' end;
end $$;

revoke all on function public.taken_hours(text, date), public.book_viewing(text, timestamptz, text, text, text) from public;
grant execute on function public.taken_hours(text, date), public.book_viewing(text, timestamptz, text, text, text) to anon, authenticated;
