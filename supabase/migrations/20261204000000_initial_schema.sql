create extension if not exists pgcrypto;

create table public.students (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null,
  name text not null check (char_length(trim(name)) between 2 and 120),
  registration text not null unique check (char_length(trim(registration)) between 1 and 30),
  status text not null check (status in ('active', 'inactive', 'transferred')),
  follow_up_status text not null check (follow_up_status in ('stable', 'in_evolution', 'attention', 'critical')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index students_name_idx on public.students (name);
create index students_status_idx on public.students (status);
