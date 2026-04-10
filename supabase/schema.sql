create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('free','pro','studio')),
  status text not null check (status in ('active','trialing','canceled','past_due')),
  created_at timestamptz not null default now()
);

create table if not exists voices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null,
  voice_id text not null,
  name text not null,
  sample_audio_url text not null,
  language text not null,
  created_at timestamptz not null default now()
);

create table if not exists speech_generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  voice_ref_id uuid not null references voices(id) on delete cascade,
  input_text text not null,
  output_audio_url text not null,
  duration_seconds int not null,
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;
alter table subscriptions enable row level security;
alter table voices enable row level security;
alter table speech_generations enable row level security;
