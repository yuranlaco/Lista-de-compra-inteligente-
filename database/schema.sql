-- Esquema inicial para PostgreSQL / Supabase.
-- Executar apenas depois de configurar o projeto e rever as políticas RLS.

create extension if not exists pgcrypto;

create table if not exists public.shopping_lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.shopping_items (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references public.shopping_lists(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  category text not null default 'Outros',
  quantity numeric(12, 3) not null default 1 check (quantity > 0),
  unit text not null default 'un.',
  unit_price numeric(12, 2) not null default 0 check (unit_price >= 0),
  is_purchased boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists shopping_lists_user_id_idx on public.shopping_lists(user_id);
create index if not exists shopping_items_list_id_idx on public.shopping_items(list_id);

alter table public.shopping_lists enable row level security;
alter table public.shopping_items enable row level security;

create policy "Users manage their own lists"
on public.shopping_lists for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage items in their own lists"
on public.shopping_items for all
using (
  exists (
    select 1 from public.shopping_lists
    where shopping_lists.id = shopping_items.list_id
      and shopping_lists.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.shopping_lists
    where shopping_lists.id = shopping_items.list_id
      and shopping_lists.user_id = auth.uid()
  )
);
