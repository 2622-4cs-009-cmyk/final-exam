-- Paste into Supabase: SQL Editor, then press Run (choose "Run and enable RLS").
-- TODO: rename the table and columns for YOUR topic. Keep the style.
create table items (
  id bigint generated always as identity primary key,
  name text not null,
  -- your columns here, for example:
  -- price integer,
  -- status text default 'Active',
  created_at timestamptz default now()
);

insert into items (name) values ('Sample 1'), ('Sample 2'), ('Sample 3');
