-- Portfolio track Phase 0: one conversation per project.
--
-- Until now every project under a portfolio profile shared the profile's
-- single conversation, so switching ideas carried the old idea's thread and
-- model history into the new one. Each project now gets its own
-- conversation when it is chosen. Nullable: unchosen ideas have none, and
-- projects chosen before this migration keep using the profile thread
-- (portfolio-coach falls back to it).
--
-- ON DELETE SET NULL: a conversation is a user asset that cascades with the
-- account anyway; losing one must not delete the project's drafted work.
-- No grant or RLS change: authenticated already has no write path to
-- portfolio_projects, and the existing own-rows SELECT covers the column.

alter table portfolio_projects
  add column conversation_id uuid references conversations(id) on delete set null;

create unique index idx_portfolio_projects_conversation
  on portfolio_projects (conversation_id)
  where conversation_id is not null;
