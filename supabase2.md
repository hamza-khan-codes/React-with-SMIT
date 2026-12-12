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

// +++++++++++++++++++++++++++++++=
Sir Code 
// ==================================
website:
public>
sitemap.xml
public>.well-know>ard.json



firebase : no sql
mongodb : non sql
supabase : sql(database)
1) postgressql 
2) authetication
3) real time update
4) tables
5) primary key,foreign key
6) relation tables
7) authetication
8) row level secuirty
user : id: pk
order : id : fk


CPlmVwbi6wtjvgjk
CPlmVwbi6wtjvgjk





create new table :
table name : users 

create table public.users (
  id uuid not null gen_random_uuid()  on delete cascade primary key,
  name text not null,
  email text unique not null,
  created_at timestamptz default now()
);

code data add :

ALTER TABLE public.your_table ENABLE ROW LEVEL SECURITY;

alter : modify 
table : table select
public: schema
enabled : on
row level secuirty : conde control

give dev to add or update data :

grant select, insert, update, delete

on public.users to anon;


:
create policy "Classroom demo access"

on public.users

for all

to anon

using (true)

with check (true);


create new react project 
install supabase 
npm install @supabase/supabase-js


alter table public.users
drop constraint if exists users_id_fkey;

-- 2. Set gen_random_uuid() as the default value for id
alter table public.users
alter column id set default gen_random_uuid();