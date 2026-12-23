create table if not exists public.nippon_trip_shares (
  trip_id uuid primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  expires_at timestamptz not null,
  constraint nippon_trip_payload_size check (pg_column_size(payload) <= 8192)
);

alter table public.nippon_trip_shares enable row level security;
revoke all on table public.nippon_trip_shares from public, anon, authenticated;
grant select, insert, update, delete on table public.nippon_trip_shares to service_role;
comment on table public.nippon_trip_shares is 'Private bearer-link trip data, accessed only through the trip-share Edge Function.';

