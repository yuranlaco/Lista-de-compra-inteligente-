-- Lista+ SaaS — esquema inicial para Supabase.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text,
 currency text not null default 'MZN',
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.shopping_lists (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 name text not null check (char_length(trim(name)) between 1 and 120),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.shopping_items (
 id uuid primary key default gen_random_uuid(),
 list_id uuid not null references public.shopping_lists(id) on delete cascade,
 name text not null check (char_length(trim(name)) between 1 and 160),
 category text not null default 'Outros',
 quantity numeric(12,3) not null default 1 check (quantity > 0),
 unit text not null default 'un.',
 unit_price numeric(12,2) not null default 0 check (unit_price >= 0),
 is_purchased boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists shopping_lists_user_id_idx on public.shopping_lists(user_id);
create index if not exists shopping_items_list_id_idx on public.shopping_items(list_id);
alter table public.profiles enable row level security;
alter table public.shopping_lists enable row level security;
alter table public.shopping_items enable row level security;
create policy "Profiles owner read" on public.profiles for select using (auth.uid() = id);
create policy "Profiles owner insert" on public.profiles for insert with check (auth.uid() = id);
create policy "Profiles owner update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Lists owner manage" on public.shopping_lists for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Items owner manage through list" on public.shopping_items for all
using (exists (select 1 from public.shopping_lists l where l.id = list_id and l.user_id = auth.uid()))
with check (exists (select 1 from public.shopping_lists l where l.id = list_id and l.user_id = auth.uid()));
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
 insert into public.profiles (id, display_name)
 values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''));
 return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
