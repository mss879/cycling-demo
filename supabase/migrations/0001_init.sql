-- ============================================================================
-- Cycling Client — initial schema
-- Run this in: Supabase Dashboard → SQL Editor → New query → paste → Run
-- ============================================================================

-- Each row is one completed fitting submission from the client-facing flow.
create table if not exists public.submissions (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),

  -- Contact + intent (Step 1 of the intake)
  full_name       text not null,
  email           text,
  phone           text,
  experience      text,                 -- beginner | intermediate | advanced | racer
  discipline      text,                 -- road | gravel | mtb | commute | track
  goals           text,                 -- free text: why they ride / what they want

  -- How the body data was gathered
  capture_method  text not null default 'manual',   -- manual | camera
  confidence      int,                  -- 0-100, populated by the camera (beta) flow

  -- Body measurements. Stored as jsonb so the schema can evolve without a migration.
  -- Expected keys (millimetres unless noted):
  --   foot_length, foot_width, hand_length, hand_width, head_circumference,
  --   chest, shoulders, torso
  measurements    jsonb not null default '{}'::jsonb,

  -- Recommendation engine output (array of recommended products/sizes).
  recommendations jsonb not null default '[]'::jsonb,

  -- Optional small JPEG thumbnails captured by the beta camera flow (data URLs).
  captures        jsonb not null default '[]'::jsonb,

  -- Coach workflow
  status          text not null default 'new'        -- new | reviewed | contacted | fitted
);

create index if not exists submissions_created_at_idx on public.submissions (created_at desc);
create index if not exists submissions_status_idx on public.submissions (status);

-- ----------------------------------------------------------------------------
-- Row Level Security
-- Prototype/demo: allow the anon (public) key to insert and read submissions so
-- the front end can talk to Supabase directly with no backend server.
-- TIGHTEN THESE before any real deployment.
-- ----------------------------------------------------------------------------
alter table public.submissions enable row level security;

drop policy if exists "demo_anon_insert" on public.submissions;
create policy "demo_anon_insert"
  on public.submissions for insert
  to anon
  with check (true);

drop policy if exists "demo_anon_select" on public.submissions;
create policy "demo_anon_select"
  on public.submissions for select
  to anon
  using (true);

drop policy if exists "demo_anon_update" on public.submissions;
create policy "demo_anon_update"
  on public.submissions for update
  to anon
  using (true)
  with check (true);
