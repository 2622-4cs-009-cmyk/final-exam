create table tasks (
  id bigint generated always as identity primary key,
  title text not null,
  description text not null,
  priority text not null default 'Medium' check (priority in ('Low','Medium','High')),
  "dueDate" date not null,
  status text not null default 'Pending' check (status in ('Pending','Done')),
  created_at timestamptz default now()
);

alter table tasks enable row level security;

insert into tasks (title, description, priority, "dueDate") values
('Study Web Tech', 'Revise REST API', 'High', '2026-12-23'),
('Make PDF', 'Add screenshots', 'Medium', '2026-12-23'),
('Deploy app', 'Put it on Vercel', 'High', '2026-12-23');