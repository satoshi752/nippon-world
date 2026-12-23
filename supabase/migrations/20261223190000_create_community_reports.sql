create table if not exists public.community_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  target_kind text not null check (target_kind in ('post', 'message')),
  target_id uuid not null,
  reason text not null check (reason in ('spam', 'abuse', 'incorrect', 'other')),
  details varchar(500) not null default '',
  status text not null default 'open' check (status in ('open', 'reviewed', 'closed')),
  created_at timestamptz not null default now(),
  constraint community_reports_once_per_user unique (reporter_id, target_kind, target_id)
);

create index if not exists community_reports_created_at_idx
  on public.community_reports (created_at desc);

alter table public.community_reports enable row level security;

drop policy if exists "Users can report other community content" on public.community_reports;
create policy "Users can report other community content"
  on public.community_reports
  for insert
  to authenticated
  with check (
    reporter_id = (select auth.uid())
    and (
      (target_kind = 'post' and exists (
        select 1 from public.posts
        where posts.id = target_id and posts.author_id <> (select auth.uid())
      ))
      or (target_kind = 'message' and exists (
        select 1 from public.room_messages
        where room_messages.id = target_id and room_messages.sender_id <> (select auth.uid())
      ))
    )
  );

drop policy if exists "Users can read their own community reports" on public.community_reports;
create policy "Users can read their own community reports"
  on public.community_reports
  for select
  to authenticated
  using (reporter_id = (select auth.uid()));

grant select, insert on public.community_reports to authenticated;

