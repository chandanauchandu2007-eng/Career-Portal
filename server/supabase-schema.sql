create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password_hash text not null,
  role text not null default 'student'
    check (role in ('student', 'counselor', 'institution', 'admin')),
  reset_token_hash text,
  reset_token_expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.users
  add column if not exists reset_token_hash text,
  add column if not exists reset_token_expires_at timestamptz;
create table if not exists public.careers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title jsonb not null,
  summary jsonb not null,
  stream text not null
    check (stream in ('science', 'commerce', 'arts', 'technology', 'government')),
  avg_salary_lpa numeric check (avg_salary_lpa is null or avg_salary_lpa >= 0),
  demand text check (demand is null or demand in ('high', 'medium', 'low')),
  duration text,
  skills text[] not null default '{}',
  exams text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.test_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  scores jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  type text not null check (type in ('exam', 'scholarship', 'placement')),
  date timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists test_results_user_created_at_idx
  on public.test_results (user_id, created_at desc);

create index if not exists events_date_idx
  on public.events (date asc);

create index if not exists users_reset_token_hash_idx
  on public.users (reset_token_hash)
  where reset_token_hash is not null;

alter table public.users enable row level security;
alter table public.careers enable row level security;
alter table public.test_results enable row level security;
alter table public.events enable row level security;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_users_updated_at on public.users;
create trigger set_users_updated_at
  before update on public.users
  for each row execute function public.set_updated_at();

drop trigger if exists set_careers_updated_at on public.careers;
create trigger set_careers_updated_at
  before update on public.careers
  for each row execute function public.set_updated_at();

drop trigger if exists set_test_results_updated_at on public.test_results;
create trigger set_test_results_updated_at
  before update on public.test_results
  for each row execute function public.set_updated_at();

drop trigger if exists set_events_updated_at on public.events;
create trigger set_events_updated_at
  before update on public.events
  for each row execute function public.set_updated_at();

drop policy if exists "Careers are publicly readable" on public.careers;
create policy "Careers are publicly readable"
  on public.careers
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Events are publicly readable" on public.events;
create policy "Events are publicly readable"
  on public.events
  for select
  to anon, authenticated
  using (true);
