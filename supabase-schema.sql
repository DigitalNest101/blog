-- Run this in the Supabase SQL Editor to create the blogs table

create table public.blogs (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  content     text not null default '',
  excerpt     text not null default '',
  cover_image_url text,
  tags        text[] not null default '{}',
  author      text not null default 'Anonymous',
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Enable Row Level Security (optional but recommended)
alter table public.blogs enable row level security;

-- Allow anonymous read/write (dev-friendly, tighten for production)
create policy "Allow all" on public.blogs for all using (true) with check (true);
