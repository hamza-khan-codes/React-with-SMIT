create table public.users (
  id uuid not null references auth.users on delete cascade primary key,
  name text not null,
  email text unique not null,
  created_at timestamptz default now()
);

ALTER TABLE public.customera ENABLE ROW LEVEL SECURITY;

alter table public.users

enable row level security;

 

grant select, insert, update, delete

on public.users to anon;
 

create policy "Classroom demo access"

on public.users

for all

to anon

using (true)

with check (true);

alter table public.users
alter column id set default gen_random_uuid();
// for bypass auth
ALTER TABLE public.users DROP CONSTRAINT users_id_fkey;