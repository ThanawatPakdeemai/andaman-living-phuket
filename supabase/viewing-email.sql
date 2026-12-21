-- Existing bookings have null email fields; only new bookings through this RPC issue a capability.
alter table public.viewings
  add column email_delivery_token uuid unique,
  add column email_property_title text,
  add column email_claimed_at timestamptz,
  add column email_sent_at timestamptz,
  add column email_message_id text;

create function public.book_viewing_with_email(p_property text, p_starts timestamptz, p_name text, p_email text, p_phone text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  result text;
  title text;
  delivery uuid;
begin
  if p_property is null or p_starts is null or p_name is null or p_email is null or p_phone is null
     or p_email !~ '^[A-Za-z0-9._%+!-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$' then
    return jsonb_build_object('status','invalid');
  end if;
  -- Only a currently published catalog slug is eligible to receive booking mail.
  select left(item->>'title_th',160) into title
  from public.phuket_web_catalog c cross join lateral jsonb_array_elements(c.listings) item
  where c.singleton=true and coalesce(
    case when item->>'listing_url' ~ '^https://' then substring(item->>'listing_url' from '/property/([a-z0-9][a-z0-9_-]{0,39})/?(?:[?#]|$)') end,
    lower(trim(item->>'property_id'))
  )=p_property
  order by item->>'deal_type' limit 1;
  if title is null or title='' then return jsonb_build_object('status','invalid'); end if;
  result := public.book_viewing(p_property,p_starts,p_name,p_email,p_phone);
  if result <> 'ok' then return jsonb_build_object('status',result); end if;
  update public.viewings set email_delivery_token=gen_random_uuid(), email_property_title=title
  where property_id=p_property and starts_at=p_starts returning email_delivery_token into delivery;
  return jsonb_build_object('status','ok','delivery',delivery);
end $$;
revoke all on function public.book_viewing_with_email(text,timestamptz,text,text,text) from public;
grant execute on function public.book_viewing_with_email(text,timestamptz,text,text,text) to anon, authenticated;
