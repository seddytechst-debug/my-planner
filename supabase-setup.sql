-- Planner sync: run this once in Supabase (SQL Editor > New query > paste > Run).
-- One row per project, task, repeat rule, plus one 'meta' row (focus goals, reviews).
-- Each signed-in person can only read and write their own rows.

create table if not exists public.planner_items (
  user_id    uuid    not null default auth.uid() references auth.users (id) on delete cascade,
  kind       text    not null check (kind in ('task', 'rule', 'project', 'meta')),
  id         text    not null,
  data       jsonb,
  deleted    boolean not null default false,
  rev        bigint  not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);

create index if not exists planner_items_user_updated on public.planner_items (user_id, updated_at);

alter table public.planner_items enable row level security;

drop policy if exists "Own planner items" on public.planner_items;
create policy "Own planner items" on public.planner_items
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Stamp the server time on every write (devices fetch changes since their last sync),
-- and never let an older edit overwrite a newer one.
create or replace function public.planner_touch() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.rev < old.rev then
    return old;
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists planner_touch on public.planner_items;
create trigger planner_touch before insert or update on public.planner_items
  for each row execute function public.planner_touch();

grant select, insert, update, delete on public.planner_items to authenticated;
revoke all on public.planner_items from anon;
