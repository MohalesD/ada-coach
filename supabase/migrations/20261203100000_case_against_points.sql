-- The case against (discovery loop): the strongest argument NOT to build,
-- made once, right before the PM concludes a sprint. One row per point, plus
-- one 'crux' row naming the single assumption that sinks the idea if wrong.
--
-- Mirrors blind_spots exactly: user_id + session_id cascade (a user asset,
-- deleted with the account or the sprint), assumption_id set null, the
-- evidence_backed => source_urls CHECK, own-rows SELECT, service-role writes
-- only (the case-against function). Re-running replaces the session's rows.

create table case_against_points (
  id                 uuid primary key default gen_random_uuid(),
  user_id            uuid not null references auth.users(id) on delete cascade,
  session_id         uuid not null references sessions(id) on delete cascade,
  assumption_id      uuid references assumptions(id) on delete set null,
  kind               text not null default 'point' check (kind in ('point', 'crux')),
  argument           text not null check (char_length(argument) <= 1000),
  what_would_change  text check (char_length(what_would_change) <= 1000),
  evidence_backed    boolean not null default false,
  source_urls        text[] not null default '{}',
  created_at         timestamptz not null default now()
);

alter table case_against_points
  add constraint case_against_evidence_has_sources
  check (not evidence_backed or array_length(source_urls, 1) >= 1);

create index idx_case_against_session
  on case_against_points (session_id, created_at);

alter table case_against_points enable row level security;

create policy "users read own case against"
  on case_against_points for select
  to authenticated
  using (user_id = auth.uid());

create policy "service_role full access case_against_points"
  on case_against_points for all
  to service_role
  using (true) with check (true);

revoke insert, update, delete on case_against_points from authenticated;
