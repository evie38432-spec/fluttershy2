-- Run once in the Supabase SQL editor on a new project.
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  handle text not null unique check (handle ~ '^[a-z0-9_]{3,24}$'),
  display_name text not null default 'new here' check (char_length(display_name) <= 40),
  bio text not null default '' check (char_length(bio) <= 200),
  avatar_url text,
  era_theme text not null default 'editorial-paper',
  top_5_shelf jsonb not null default '[]' check (jsonb_typeof(top_5_shelf) = 'array' and jsonb_array_length(top_5_shelf) <= 5)
);
create table public.journal_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  title text not null, artist text not null, note text not null default '',
  aesthetic_preset text not null default 'editorial-paper', vibe_tint text,
  logged_date date not null default current_date,
  created_at timestamptz not null default now()
);
create table public.scrapbook_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  log_id uuid references public.journal_logs on delete set null,
  media_url text, kind text not null check (kind in ('polaroid','video','sticker','note')),
  caption text not null default '',
  position_json jsonb not null default '{}'
);
create table public.story_replies (
  id uuid primary key default gen_random_uuid(),
  log_id uuid not null references public.journal_logs on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  emoji_or_text text not null check (char_length(emoji_or_text) between 1 and 200),
  created_at timestamptz not null default now()
);
create table public.reactions (
  id uuid primary key default gen_random_uuid(),
  log_id uuid not null references public.journal_logs on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  emoji_or_text text not null check (char_length(emoji_or_text) between 1 and 16),
  created_at timestamptz not null default now(),
  unique (log_id, user_id)
);
create index on public.journal_logs (user_id, logged_date);
create index on public.scrapbook_items (user_id);
create index on public.story_replies (log_id);

alter table public.profiles enable row level security;
alter table public.journal_logs enable row level security;
alter table public.scrapbook_items enable row level security;
alter table public.story_replies enable row level security;
alter table public.reactions enable row level security;

revoke all on public.profiles, public.journal_logs, public.scrapbook_items, public.story_replies, public.reactions from anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.journal_logs, public.scrapbook_items, public.reactions to authenticated;
grant select, insert, delete on public.story_replies to authenticated;

-- Signed-in people can see profiles, logs, scrapbooks and reactions. Only owners can change them.
create policy "read profiles" on public.profiles for select to authenticated using (true);
create policy "edit own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "read logs" on public.journal_logs for select to authenticated using (true);
create policy "own logs" on public.journal_logs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "read items" on public.scrapbook_items for select to authenticated using (true);
create policy "own items" on public.scrapbook_items for all to authenticated using (user_id = auth.uid())
  with check (user_id = auth.uid() and (log_id is null or exists (select 1 from public.journal_logs l where l.id = log_id and l.user_id = auth.uid())));
create policy "read reactions" on public.reactions for select to authenticated using (true);
create policy "own reactions" on public.reactions for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Replies are private to the sender and the log's owner.
create policy "read replies" on public.story_replies for select to authenticated
  using (user_id = auth.uid() or exists (select 1 from public.journal_logs l where l.id = log_id and l.user_id = auth.uid()));
create policy "send replies" on public.story_replies for insert to authenticated with check (user_id = auth.uid());
create policy "delete own replies" on public.story_replies for delete to authenticated using (user_id = auth.uid());

create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, handle, display_name)
  values (new.id, 'user_' || substr(replace(new.id::text, '-', ''), 1, 16),
          left(coalesce(new.raw_user_meta_data ->> 'full_name', 'new here'), 40));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
