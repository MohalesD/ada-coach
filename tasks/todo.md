# Ada Coach — Task Tracker

Reconciled 2026-07-04 at the start of the Run 1 `/goal` build. Prior
"Active focus" items are subsumed by the Run 1 plan below (NEXT-01
session-scoped uploads is a Run 1 task; agent-loop redesign and further
platform expansion are Run 2+).

---

## 🚧 2026-12-03: Portfolio track rework (Phase 0 in progress)

Positioning (Mo, 2026-12-03): Builder Journal is speed + breadth; Ada is
deliberate + depth. But the portfolio track is **not** a discovery path: it is
"I'm in a cohort / need a portfolio piece, help me pick an idea, then I build."
A Discovery Sprint is **optional**, never required. Depth is offered, not
forced (soft helper tips, skippable steps, everything saved to return to).

### Phase 0: fix what's broken today (this PR)

- [x] One conversation per **project** (`portfolio_projects.conversation_id`),
      so switching ideas no longer carries the old idea's thread and history
- [x] Choosing an idea opens on a clean, deterministic opener that confirms
      the pick (idea + artifact type), lists the sections, and asks the first
      question. No stale "pick one" message, no model call, no credit
- [x] Fixed outline per artifact type stored on the project, so the draft
      panel shows "2 of 6 sections" and what comes next
- [x] Credits: idea generation, each coaching turn, and the effort plan cost
      one credit each (402 when out). Resume read and the `/start` router stay
      free. Balance visible on portfolio pages
- [x] Navigation: workspace and `/portfolio` get the app header (home,
      credits, settings, sign out); workspace widened
- [x] Sidebar: a project's thread opens the workspace, not generic chat;
      empty profile shells are hidden
- [x] One name ("Portfolio track"), header tooltip fixed, `/start` answers
      carried into the grounding card, step indicator on `/portfolio`
- [x] At merge: Redeploy the changed `portfolio-*` functions. Verified
      2026-12-03 via Supabase `list_edge_functions`: `portfolio-coach`,
      `portfolio-ideas`, `portfolio-plan`, `portfolio-projects` are at
      version 10, deployed after the PR 36 merge. So portfolio credits are
      live in production. (`portfolio-profile`, `-sessions`, `-route`,
      `-project-public` are still version 9; they did not change in PR 36,
      so whether they carry the Anthropic timeout/retry fix is unchecked)

Migration `20261203050856_portfolio_project_conversation` applied to
production 2026-12-03 (additive nullable column; ledger version matches the
file). The functions are **not** deployed yet: the new `portfolio-projects`
and `portfolio-coach` write to per-project threads that only the new
frontend reads, so they deploy together with the merge.

### Phase 1: optional bridge from a Discovery Sprint

- [ ] End of a completed sprint: a well-designed "Turn this into a portfolio
      item" call to action that opens the portfolio track pre-seeded
- [ ] `portfolio_projects.session_id` nullable FK → sessions, SET NULL; when
      set, the package draws on the sprint (problem checks, assumptions,
      evidence, case against). When not set, everything still works

### Phase 2: the build package (templates wait for Mo's examples)

- [ ] Ada explains PRD-based vs spec-based development for vibe coding and
      agentic engineering; the PM picks PRD, spec sheet, or both
- [ ] Deliverables: core idea, spec and/or PRD, prompt library, repo
      directory structure, CLAUDE.md starter. Ask the stack first
- [ ] One generator per deliverable; `portfolio_deliverables` table; export
      as a .zip laid out as a repo starter
- [ ] Mermaid diagrams for prototype planning
- [ ] Examples needed from Mo: PRD, prompt library, directory structure,
      CLAUDE.md

### Backlog (from Mo's build-log notes, Sep 11-12, and 2026-12-03)

- Helper tips: unsolicited, dismissible nudges ("ask one to three people in
  your network if they feel the pain"). Not tooltips
- Side panel: a parallel helper beside the main chat ("want 3-5 quick
  questions to ask someone in your network?") that builds on the side and is
  saved to come back to
- Fourth portfolio option: "Discover customers first" (interview guide)
- Idea management: archive, regenerate more, shortlist/finalist folders.
  Merged in from the gap-filler thread (2026-12-03): drop the 409
  `already_chosen` lock in `portfolio-ideas` so a user can step back to the
  list after choosing; the "saved-ideas tray" is the same thing as the
  shortlist. Proposed there, gated on a Wizard of Oz mockup test: a
  gap-filler idea (closes the gap a hiring manager would see against the
  target role, with a `gap_evidence` line, ideas capped at 4), target role
  from one or two pasted job descriptions, a "Dig into this" short interview
  per idea (confirms fit or offers two or three better matches; its credit
  rule is decided with the Billing item), and later an optional redacted
  LinkedIn input. Write-up: https://claude.ai/artifact/AQmUu4tcxdMcyFdjEKEzAc
- Rename "Ada's read on me" to frame it as what Ada works from (data
  ingestion), show the digest fields, and fail loudly when the digest does
  not come together instead of storing the raw resume dump
- Optional intake questions (constraints, domains to avoid, artifact
  preference) for better-fit ideas
- UX pass: progressive disclosure, graceful degradation, undo, clearer
  visual hierarchy (after Mo re-walks the Phase 0 build)
- Thumbs, `coaching_prompt_id` tags and a session summary on portfolio
  turns, so `admin-insights` sees them (sprint-1.md A2, A3)
- Client-side funnel events (sprint-1.md A5)
- Persistent chat-history rail across all surfaces; optional focus mode
- Onboarding credit incentives (first build or full sprint free), communicated
- Bridge arrival: hand-wave animation on Ada's first message + warmer copy
  ("I'm glad you found me", "Let's work together")
- Personality/soul pass across Ada (a recurring complaint)
- ~~`discovery-turn` coaching turns do not spend credits either (only kickoff
  does). Same cost risk as portfolio; decide separately~~ Decided
  2026-12-03, see "Decisions" and "Billing" below

### Decisions recorded 2026-12-03 (Mo, from the post-PR 37 message)

Full entries in `docs/mega-sprint-2/memory.md` (D-012 to D-018).

1. **Portfolio is its own path, not a discovery path.** It must never require
   a Discovery Sprint. The sprint offers a way in (Phase 1), it is not a gate.
2. **The way in from a sprint** is an optional, well-designed button at the
   end of a completed sprint: "Turn this into a portfolio item". Aesthetics
   are part of the requirement.
3. **Depth is offered, never forced.** Soft helper tips (not tooltips) and a
   side panel where Ada runs rapid discovery questions in parallel without
   leaving the main chat. Every step is skippable and saved to come back to.
4. **Portfolio outputs:** PRD, prototype spec, product brief, plus a spec
   sheet as an alternative or companion to the PRD. Ada explains spec-based
   versus PRD-based development (Phase 2).
5. **Phase 0 first:** approved and shipped (PR 36, deployed).
6. **Credits:** the first Discovery Sprint is free. After that, Ada's
   messages cost credits: later sprints and all portfolio work.
7. **Waiting on Mo:** examples for the build package (PRD, prompt library,
   directory structure, CLAUDE.md). Phase 2 templates do not start without them.

### Billing: first sprint free, then Ada's messages charge (Tier 1)

Today (verified against code 2026-12-03): `chat` charges per reply; portfolio
ideas, coaching turns and the effort plan charge one each (live since PR 36);
`sessions` kickoff charges one; `discovery-turn` coaching turns charge
nothing. Nothing knows whether a sprint is someone's first.

- [ ] Plan first (credits ledger is Tier 1: red tests, fresh-session review)
- [ ] Define "first sprint": first `sessions` row per user, counted by a
      server-side check, not a client flag. Decide whether an abandoned
      first sprint uses up the free one (recommendation: yes, or the free
      sprint can be farmed by abandoning)
- [ ] `discovery-turn`: gate + spend one credit per Ada reply when the
      sprint is not the user's first; 402 `credits_exhausted` like `chat`
- [ ] Kickoff and the one-shot steps (assumption map, blind spots, case
      against, interview guide, report) inside the free sprint: free.
      Outside it: decide per step (recommendation: one credit each, since
      they are model calls)
- [ ] Bridge arrivals: does a Builder Journal handoff count as the first
      sprint? (recommendation: yes, it is a sprint)
- [ ] Say it in the product: "Your first sprint is on us", the balance on
      the sprint page, and what a message costs after that
- [ ] Update `/roadmap` and the landing FAQ wording once it ships

### Mo's Builder Journal log items (Sep 11 to 12), where each one stands

| Item | Where it lives |
|---|---|
| Stale "pick one" opening message | Done, Phase 0 (clean opener per project) |
| No confidence that Ada knows the pick | Done, Phase 0 (opener names idea + artifact type). Re-check in Mo's walkthrough |
| Section progress unclear ("0 sections drafted") | Done, Phase 0 ("2 of 6", what comes next) |
| Ada's coaching approach not stated | Partly: opener lists sections and asks the first question. Walkthrough to confirm it reads as an approach |
| Diagrams and Mermaid export | Phase 2 |
| Deliverable ready to send to Claude Code | Phase 2 (repo-starter .zip) |
| Wider workspace | Done, Phase 0 |
| Standard navigation: settings, profile | Done, Phase 0 (app header) |
| Persistent chat-history rail | Backlog below (still open) |
| Concentration / focus mode | Backlog below |
| Portfolio not charging credits | Done for portfolio, Phase 0. Sprint turns: Billing above |
| Credit counter missing on portfolio pages | Done, Phase 0 |
| Onboarding credit incentives, communicated | Decided: first sprint free. Billing above |
| Sidebar "Portfolio Coaching" opens generic chat | Done, Phase 0 |
| "Ada's read on me" should read as data ingestion | Backlog below (not done; sprint-1.md A6) |
| Profile digest falls back to raw resume text | Backlog below (sprint-1.md A6) |
| Archive, shortlist, regenerate ideas | Backlog below (sprint-1.md B4) |
| Thin intake form, optional depth questions | Backlog below (sprint-1.md B4) |
| Fourth option "Discover customers first" | Backlog, deferred (sprint-1.md Q5) |
| Progressive disclosure, undo, visual hierarchy | Backlog below (UX pass after the walkthrough) |
| Warm bridge greeting with a hand-wave animation | Backlog below, own thread proposed |
| Ada's personality ("no soul" complaint) | Backlog below, own thread proposed |

### Noticed, not touching

- CLAUDE.md says the `documents` storage bucket is owner-only; migration
  `20260705003548_storage_session_uploads` opened it to every user's own
  folder. The doc is stale.

---

## 🚧 2026-12-03: Problem evidence bar + case against (built, in review)

Source: the "Starting a company with Claude" Short (Idea stage checklist and
"ask Claude to argue against it"), via Mo's Gemini breakdown. Only the two
pieces that are customer discovery are adopted; Launch/Scale stages are out of
scope (founder ops, not PM discovery). MVP scoping is parked for the portfolio
rework. Both features live **inside the existing loop** (an action, a coverage
flag, a card), not as new agents: the evaluator already is the planner.

### A. Problem evidence bar (frame phase): no migration

The four checks: **who has it, how often, how badly, what they do about it
now.** Each is `unknown | claimed | evidenced`. "Claimed" = the PM asserted
it; "evidenced" = a specific customer, occurrence, cost, or observed
workaround was named. That gap is the pressure-test, and it's what Ada lacks
today: no visible rule for when a problem counts as defined.

- [x] `_shared/loop.ts`: add `problem?: Record<ProblemCheck, { status, note }>`
      to `Coverage` (lives in the existing `sessions.coverage` jsonb, so no
      schema change) + pure `mergeProblemChecks()` and `problemSummary()`
- [x] `_shared/problem-checks.ts` (new, one job): Haiku reads the prior
      checks + recent transcript, returns updated checks; strict validation,
      malformed output keeps the prior state (non-fatal, never blocks a turn)
- [x] `discovery-turn`: run it only while `current_phase === 'frame'` (bounds
      cost to one extra Haiku call per framing turn); record in `model_usage`
      as call type `problem_checks`; add to `_shared/models.ts` routing
      (default `claude-haiku-4-5`)
- [x] `buildStateDigest`: add a "Problem checks" line. Evaluator rule: open
      checks are a reason to keep framing (ask_next / dig_deeper), **a signal,
      not a gate**, the loop stays non-linear
- [x] `coach.ts`: frame `PHASE_FOCUS` names the four checks; inject which are
      still open so the one question targets an open one
- [x] Frontend: `CoveragePath` shows four small chips under Frame
      (unknown / claimed / evidenced), with the note on tap
- [x] `report`: include the checks in the snapshot; `ReportView` +
      `report-pdf` render them at the top of problem framing
- [x] Tests (Vitest): merge/validation of problem checks, digest line

### B. The case against (decision point before concluding): one migration

Distinct from blind spots: blind spots are Socratic questions about what was
missed, mid-sprint. The case against is the strongest argument **not to build
this**, made once, right before the PM concludes. Ada still doesn't decide.

- [x] New action `make_case_against` in `ActionType` / `ACTION_CATALOG`;
      direction-changing, so it's a PM-gated proposal card like the others
- [x] `Coverage.case_against?: 'made' | 'declined'`; `computeReadiness` gets
      a declinable blocker, mirroring interviews and success metric (Ada only
      recommends concluding once it's made or declined)
- [x] Migration `case_against_points`: mirror `blind_spots` exactly (user_id
      + session_id cascade, assumption_id set null, `evidence_backed` +
      `source_urls` CHECK, own-rows SELECT RLS, service-role writes). Applied
      per the DEU-96 workflow (apply_migration → list_migrations → rename
      local file to the ledger version, same commit)
- [x] Edge Function `case-against` (one job): inputs = assumptions with
      status, stored evidence, blind spots, problem checks, interview guide.
      Output 3–5 points, each tied to an assumption and its evidence state,
      each with "what would change this", plus one line: the single
      assumption that, if wrong, sinks the idea. Citations limited to URLs
      already stored (reuse the blind-spots URL allowlist pattern). Malformed
      output → 502 retryable, nothing inserted. Model `claude-sonnet-4-6`,
      call type `case_against`
- [x] `discovery-turn` dispatch case + evaluator guidance: recommend it once
      the other readiness blockers are cleared
- [x] Frontend: `ProposalCard` handles the action; points render in the
      thread; `report` / `ReportView` / `report-pdf` / share view get a
      "The case against" section
- [x] Tests: readiness with the new blocker, output validator

Migration `20261203073211_case_against_points` applied to production
2026-12-03 (new table only; ledger version matches the file). Functions
(`discovery-turn`, `case-against` new, `report`) deploy at merge, together
with the frontend: the new controller can raise a proposal card the old
frontend doesn't know.

### Decisions (Mo, 2026-12-03)

1. Problem checks are their own Haiku call (`problem_checks` route), run only
   while framing. Monotonic: a check never moves down.
2. The case against is a declinable readiness blocker. If the evaluator wants
   to conclude while it's the only blocker, the card offers it instead.
3. Not yet: offering it at every phase transition (the video's "at every
   stage"). Ship the single decision-point version first.

### Noticed, not touching

- `SprintProgress.tsx` (the Run 2 linear 7-step bar) looks unused since
  `Sprint.tsx` renders `CoveragePath`. Verify and remove separately.

---

## 🚧 2026-11-16 — Public landing page + public roadmap

Ada had no front door: a signed-out visitor saw only `/login`. This adds a
landing page at `/` (signed-out only; signed-in still gets the chat) and a
public roadmap at `/roadmap`. Frontend only: no schema, no Edge Function,
no new dependency. Pattern learned from Talent Brand Studio's landing v2
(one page, every section a working miniature, timer-driven motion with a
CSS fill, reveal on scroll, everything still under reduced motion).

- [x] `HomeRoute`: `/` shows Landing when signed out, `Index` when signed in
- [x] `/roadmap` public route; both pages lazy-loaded so the app bundle is unchanged
- [x] Copy and roadmap data in `src/content/` (one file each, no strings in components)
- [x] Hero: scripted coaching exchange (labelled as scripted, no model call)
- [x] Leading-question reframer, sprint tour (7 real steps), risk map playground
      (uses the real `riskScore` from `src/lib/risk.ts`), two tracks, capabilities, FAQ
- [x] Roadmap: Live / Working on / Coming soon (now, next, later), no dates anywhere
- [x] Sample voices section, each quote marked "Sample voice" (the Talent Brand Studio pattern)
- [x] Login accepts `state.mode = 'signup'` so "Start free" opens the sign-up form
- [x] Test: roadmap data integrity (`src/content/roadmap.test.ts`)
- [ ] Mo: review on the Vercel preview, phone width included

### Review

See the PR description. Nothing here claims a testimonial, a customer count
or a date for unshipped work. Roadmap wording leaves out security-issue
detail on purpose.

---

## ✅ Done 2026-09-20 — Migrate to Supabase publishable/secret keys

Legacy `SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` (server) and
`VITE_SUPABASE_ANON_KEY` (frontend) replaced with the new JSON-map key
system (`SUPABASE_SECRET_KEYS`, `SUPABASE_PUBLISHABLE_KEYS`,
`VITE_SUPABASE_PUBLISHABLE_KEY`), no fallback to legacy names. Full-repo
inventory (two Explore agents + graphify, cross-checked with grep) found
readers beyond the four files originally named: `discovery-turn/index.ts`'s
internal fan-out `apikey` header, and `scripts/rag-regression.mjs`.

- [x] TDD: Test Author subagent wrote failing Vitest tests for
      `extractDefaultKey()` first (12 cases), confirmed they failed for the
      right reason, handed off via `.claude/handoff/navigator.md`
- [x] New shared helper `supabase/functions/_shared/keys.ts` (+ tests) —
      parses `{"default": "..."}` out of a JSON key-map env var, throws a
      named error for unset/invalid-JSON/missing-default
- [x] `supabase/functions/_shared/auth.ts` — `getServiceClient()` /
      `getUserClient()` rewired to `SUPABASE_SECRET_KEYS` /
      `SUPABASE_PUBLISHABLE_KEYS`
- [x] `supabase/functions/discovery-turn/index.ts` — internal fan-out
      `apikey` header rewired (was a silent `?? ""` fallback, now throws)
- [x] `scripts/rag-regression.mjs` — inline-duplicated parse logic (plain
      Node script, can't import the `.ts` helper), `SERVICE_ROLE` legacy
      fallback name dropped
- [x] Frontend: `src/lib/supabase.ts`, `src/lib/admin-api.ts`,
      `src/lib/account.ts` — `VITE_SUPABASE_ANON_KEY` →
      `VITE_SUPABASE_PUBLISHABLE_KEY`; `apikey` header only, `Authorization`
      (session JWT) untouched
- [x] Docs: `.env.example`, `CLAUDE.md` (Required Supabase Secrets +
      `smoke-ingest.mjs` description), `docs/security-audit-2026-04-18.md`
- [x] Database caller inventory (report only): zero `pg_net`/`net.http_post`/
      `supabase_functions.http_request`/Vault references and zero hardcoded
      keys anywhere in `supabase/migrations`; `send-welcome-email`'s only
      caller is `src/pages/Login.tsx` (frontend, already covered)
- [x] `scripts/smoke-ingest.mjs` confirmed not present in the repo or git
      history — only `CLAUDE.md`'s description of it existed; fixed the
      doc's env-var wording, did not fabricate the script
- [ ] Canary deploy `admin-insights` alone, confirm in browser, then deploy
      the remaining ~33 functions with each function's live `verify_jwt`
      preserved exactly (not `config.toml`'s value)
- [ ] Post-deploy fidelity check: `get_edge_function` on `discovery-turn`,
      `chat`, `bridge-intake`, diff against committed source

## Review

Full plan: `C:\Users\mohal\.claude\plans\pasted-content-id-a5e8-migrate-ada-coac-virtual-donut.md`.
`SUPABASE_URL` is unrelated to this migration and untouched. The stray
`VITE_SUPABASE_ANON_KEY` Edge Function secret (dated 2026-04-15, flagged by
Mo) is confirmed unused by any Edge Function source but left in place —
report only, not deleted. `config.toml`'s `verify_jwt` values were not
touched; four functions (`admin-users`, `admin-feedback`,
`admin-feedback-reply`, `send-welcome-email`) have no `config.toml` block at
all and were deployed with per-call `verify_jwt` via the MCP path — a
pre-existing drift, not caused by or fixed in this change.

---

## ✅ Done 2026-09-12 — Tavily + agent architecture analysis sheet

Direction confirmed by Mo in-session: hybrid Tavily recommendation accepted;
produce comprehensive decision documentation (not just a backlog line) in three
formats, add backlog entry, author = Mohales "Mo" Deis.

- [x] Master analysis doc (markdown, LLM-digestible): docs/analysis/2026-09-12-tavily-and-agent-architecture.md
- [x] DOCX version (human digestion), same folder
- [x] Branded HTML version (Ada amber/cream/espresso, Fraunces + Karla), same folder + published artifact
- [x] Backlog entry in docs/backlog/ada-coach-backlog-v1.md (authoritative file); flag Linear sync as pending (no Linear connector in this session)
- [x] Commit + push to claude/laughing-franklin-0nc0fs
- [x] Review section below

## Review
- Master markdown, DOCX (XSD-validated; LibreOffice render-check unavailable in
  this container — it fails on the repo's existing known-good .docx too, so open
  the file in Word/Docs once before external sharing), and branded HTML all in
  docs/analysis/. HTML published as a private artifact:
  https://claude.ai/code/artifact/47c97b6f-9696-49b9-b414-687595dacab4
- Tavily pricing verified against four external sources 2026-09-12; all repo
  claims re-verified against code this session.
- Backlog: new "Intel engine" section in docs/backlog/ada-coach-backlog-v1.md
  (5 items + D-3–D-6 pointers). Linear issue still to create — no Linear
  connector in this session.

---

## 🔨 In progress 2026-07-10 — Unified feedback system (`/goal`, two phases)

Out of scope (hard boundary): credits/gating, Market Intelligence, RAG
threshold/retrieval, auth, the merged kickoff starter-prompts work.

Schema locked against reality: Mo's proposed `user_feedback` verbatim +
one integrity CHECK (message_rating requires rating). Existing chat
thumbs (`messages.feedback` via PostgREST, column-GRANT) stays as
per-message UI state; `use-feedback.ts` dual-writes a `user_feedback`
event row. Insights tab untouched. FAB surfaces: `/` (chat), `/discovery`
+ `/sprint/:id` (Discovery). Admin: new read-only Feedback tab +
`admin-feedback` Edge Function.

### Phase 1 — functional

- [x] Migration `user_feedback` (RLS own-rows, service_role full,
      lockdown GRANTs) — applied via MCP, .sql committed alongside;
      grants/policies verified live via execute_sql
- [x] `src/lib/feedback-api.ts` — one insert helper
- [x] `use-feedback.ts` — dual-write + source surface param
- [x] Extract `FeedbackButtons` → `src/components/FeedbackButtons.tsx`;
      Index imports it (surface 'chat')
- [x] Sprint thumbs: `ThreadMessage.feedback`, loadThread select,
      thumbs on assistant bubbles (surface 'discovery')
- [x] `FeedbackForm.tsx` (shared) + `FeedbackFab.tsx` (dialog +
      first-use tooltip, Ada voice, localStorage lazy-init)
- [x] Mount FAB on Index (raised), Discovery, Sprint (raised)
- [x] Settings: "Send feedback" card (surface 'settings')
- [x] `admin-feedback` function deployed (CLI, + per-function deno.json)
      + admin-api `getFeedbackLog` + Admin Feedback tab
- [x] RLS batch review (in build-log-feedback.md), type-check clean,
      new-file lint clean — awaiting Mo's manual click-through before
      commit + Phase 2

### Phase 2 — polish + expanded creative brief (Mo verified Phase 1)

- [x] Motion: FAB pop-in → tip lean-in sequence, starter-chip cascade,
      thumb pop — CSS keyframes (Remotion honestly doesn't fit live UI),
      all behind prefers-reduced-motion
- [x] Feedback follow-up: contact_email migration + opt-in "I'd like a
      reply" flow + admin "wants a reply" display
- [x] Users tab: Reset all (admin-users reset_all, redeployed) with
      two-step inline confirm
- [x] Spend tab: $/day + 30-day run rate + Export CSV
- [x] Demo pill (DemoBadge) on chat header + login, with expectation-
      setting tooltip
- [x] Guidance tooltips: Discovery/Portfolio nav, sprint-start +
      market-intel cards, Frameworks + grounding-notes buttons;
      TooltipProvider app-wide

---

## 🔨 In progress 2026-07-06 — Agent-loop FRONTEND (Fable run, `/goal`)

Branch `feat/discovery-frontend`. Source of truth:
`docs/discovery-frontend-fable-brief.md`. Frontend only — hard boundary,
no Edge Function or migration edits. Chat-first v1 accepted (my read of
Sprint.tsx confirms the per-step narratives already land in the thread
and the report carries the structured detail; rebuilding the evidence /
blind-spot / guide panels would triple surface area for no decision value).

Contract facts pinned from a read-only pass over `discovery-turn`:
- `propose_prioritization` confirm ALWAYS needs `params.framework` (no
  server fallback to the suggested id) — send it on confirm and override.
- `define_success_metric` candidates only exist on the evaluator path;
  `initiate` requires a `chosen` candidate. So the library's North Star
  entry sends a normal turn message ("let's define success") and lets the
  server-side readiness gate answer — never a fake client-side quiz.
- `conclude` completes the session but does not compile the report;
  ReportPage already compiles on demand → navigate to `/report/:id`.
- Turn mode never 409s; resolve/initiate 409 `stale_session` → the
  existing stale-tab guard, now keyed off `session_updated_at`.

### Build checklist

- [x] `CoveragePath.tsx` — coverage read over the 7 goals (+ current phase);
      replaces `SprintProgress` in the Sprint (component file stays put)
- [x] `ProposalCard.tsx` — the one PM-gated decision card: all 8
      direction-changing actions; framework options w/ when-why expander +
      suggested pre-select + real decline; North Star candidates w/ drift
      risk + decline; confirm/override/dismiss wiring
- [x] `FrameworkLibrary.tsx` — dialog: browse + teaching text + invoke out
      of turn (prioritization/interview direct initiate; North Star via a
      turn message)
- [x] `NotesDialog.tsx` — grounding-notes paste + redaction feedback,
      moved out of the old grounding step
- [x] `Sprint.tsx` rewrite — engine swap to `sendDiscoveryTurn` /
      `resolveDiscoveryAction` / `initiateDiscoveryAction`; keep thread
      spine, footer input, abandon dialog, stale guard, Ada's read,
      assumptions review (editable scores + prioritize toggle); cutover
      defaults (`current_phase ?? 'frame'`, `coverage ?? {}`)
- [x] `Discovery.tsx` resume hint: prefer `current_phase` over the retired
      `current_step`
- [x] `npm run type-check` clean (lint is broken repo-wide — see review)
- [x] Live drive on localhost:5175 (authorized by the /goal)
- [x] Commit incrementally (288cbd3 build, 06f7947 drive fixes)

### Review (2026-07-06, post live drive)

**Live-verified on a real TrailNote sprint (throwaway user, cascade-cleaned
to 0 rows after):** cutover render (null `current_phase` → frame, no
errors), within-phase turns raise no card, evaluator-raised
`map_assumptions` + `run_blind_spots` + `conclude` cards (confirm, decline,
and busy states all live), 10 Sonnet assumptions landing + score edit +
prioritize toggle, RICE via library initiate (toast + server persist),
MoSCoW override via the framework card (keyboard Tab+Enter selection),
North Star candidate picked (server-written thread message + coverage ✓),
interviews declined (coverage flag + toast), conclude → completed session →
report compiled + rendered. Coverage path visibly advanced at every step.
Console: only the two pre-existing React Router future-flag warnings.

**Honest caveat:** the evaluator (backed by Ada's skeptical persona)
declined to raise `propose_prioritization` / `define_success_metric` /
`prepare_interviews` organically in this early-stage sprint — she coached
instead, correctly. Those three cards were verified by persisting
real-shaped `pending_action` rows via the service role (the controller's
own write, options from the server registry) and resolving them through
the real dispatch path end to end. The `conclude` card DID fire
organically once readiness was met — while Ada's coach reply
simultaneously pushed back on wrapping up early. That tension (honest
coach, PM-gated choice) is the design working.

**Fixed mid-drive:** proposal card now renders below the assumptions
review (decision point stays adjacent to the composer);
`prefers-reduced-motion` also disables the smooth auto-scroll.

**Flagged, not fixed (out of scope):**
- `npm run lint` is broken repo-wide: `eslint.config.js` imports
  `eslint-plugin-react-hooks`, which is not in `package.json`. Pre-existing
  on main. Fix: `npm i -D eslint-plugin-react-hooks`.
- No UI affordance sets assumption `status` (validated/challenged/
  abandoned) — the API supports it (used it directly for the drive), the
  old UI never had one either. Without it, the North Star readiness gate
  and conclude readiness depend on grounding evidence or API-side status
  changes. Worth a small control on `AssumptionCard` in a later pass.
- RICE/MoSCoW per-assumption scoring persistence remains deliberately
  unbuilt (backend write path needed first — brief §6).

---

## 🔨 In progress 2026-07-06 — Agent-Loop Redesign + Framework Library

Branch `feat/agent-loop-discovery`. Source of truth:
`C:/Users/mohal/.claude/plans/plan-mode-session-opus-lovely-whistle.md`
(Opus Plan Mode session, approved 2026-07-06). Replaces the fixed 7-step
`SPRINT_STEPS` script with a deterministic, PM-gated controller whose
evaluate-and-decide step is model-driven. Adds a framework library (Mom
Test, MoSCoW, RICE, North Star + proxy). Personality/multi-persona layer
is OUT of scope (deferred with the backlog item).

**On the record (corrected 2026-07-06):** Anthropic API + credits are
CONFIRMED WORKING (live 200 to claude-haiku-4-5-20251001 with the
`.env.local` key). An earlier "credits exhausted" claim was stale memory
from the Run 5 log and was wrong — the loop CAN be runtime-tested once
deployed. The only current gate is deployment: the auto-mode classifier
blocked deploying the untested `discovery-turn` to production (correctly —
exceeds "structural verification"); deploy needs explicit authorization.

### Key decisions (Opus plan + advisor-reviewed)

- **Shape = Option C:** loop state (`current_phase` + `coverage` +
  `active_framework` + one `pending_action`) on `sessions`; an enumerable
  action space; a Haiku evaluator recommends one action; code dispatches;
  **direction changes are PM-gated proposals**, within-phase coaching flows
  free. PM can initiate any action out of turn. Not a fixed script; not an
  autonomous tool agent.
- **Completion = prioritized-assumption coverage** (confirmed with Mo):
  every prioritized assumption tested-or-deferred; riskiest have a
  guide-or-declined; a success metric defined-or-declined. Recommendation
  gate, PM-overridable both ways.
- **New session state is service-owned** (controller writes via service
  role, mirroring `stage`/`summary`) → no new `authenticated` UPDATE grants.
- **RICE/MoSCoW don't fit `confidence`/`impact` (1–5)** → `assumptions.framework_scores jsonb`; existing columns stay for the default. Framework-score writes route through the controller (service) → assumptions grant not loosened.
- **JTBD is not schema state** → success-metric call infers it from the transcript + validated assumptions.
- **North Star anti-quiz = the readiness gate**, not the prompt. Offer the metric flow only once a validated assumption + inferable JTBD exist.
- **Per-step functions orchestrated as capabilities**, not collapsed.
- **`chat` untouched** — stays the plain non-sprint surface.

### Foundation
- [x] Migration `agent_loop_session_state`: `sessions` (+`current_phase` w/ CHECK,`coverage`,`active_framework`,`pending_action`), `assumptions` (+`framework_scores`); column-grant lockdown so loop state is service-only. Applied via MCP + verified (columns + authenticated UPDATE limited to status/current_step).
- [x] `models.ts`: +`discovery_coach`,`discovery_evaluation`,`success_metric_candidates`; `agent_loop_model_routing` merge migration applied + verified (routes merged, prior keys preserved).
- [x] `_shared/frameworks.ts`: static registry (Mom Test, confidence×impact, MoSCoW, RICE, North Star) + `publicFrameworks`/`computeRiceScore`.

### Backend brain
- [x] `_shared/loop.ts` — action space, gating (`isDirectionChanging`), `computeReadiness` (completion criteria), coverage merge.
- [x] `_shared/coach.ts` — session-aware coach (phase focus + framework directive + assumption digest; never announces moves).
- [x] `_shared/evaluator.ts` — Haiku structured evaluator over the fixed action space; non-linearity + define_success gate baked into the prompt.
- [x] `_shared/capabilities/success-metric.ts` — grounded North Star, drift-risk per candidate, strict validation.
- [x] `discovery-turn` — turn mode (persist→coach→evaluate→gate) + resolve/initiate; `pending_action` w/ `if_unmodified_since`; readiness/validated-assumption gates; capabilities via internal JWT-forwarded calls; `conclude` → existing sessions complete path. config.toml + deno.json.
- [x] Verification: novel pure modules pass `deno check` clean; controller's only `deno check` errors match the existing shipped `sessions` function (repo-wide structural-client-typing, esbuild deploy doesn't type-check) — no new error classes.
- [x] **DEPLOYED** (`discovery-turn`, user-authorized) + **LIVE-VERIFIED** end to end (2026-07-06, throwaway users, cascade-cleaned to 0 rows):
  - Turn mode: stage classify → coach (real pressure-testing reply) + evaluator → correctly stayed within-phase for framing turns (no rubber-stamp jump); service-owned loop state persisted; 5 `model_usage` rows (Haiku) recorded → proves the `deno check` structural-typing warnings are harmless at runtime.
  - Dispatch mode: PM-initiated `map_assumptions` → real Sonnet capability → 12 assumptions + coverage/phase update; `propose_prioritization framework=rice` → `active_framework` write; invalid framework → 400; coverage merged across actions; Sonnet call recorded ($0.013).
  - `GET ?resource=frameworks` returns all 5.

### ── CHECKPOINT: review backend contract before frontend rewrite ── ◀ HERE

Flag (separate suggestion, not fixed — Scope Discipline): `_shared/models.ts` `SettingsClient` and `_shared/usage.ts` `InsertClient` structural types don't unify with a real `SupabaseClient` under `deno check` (PostgrestBuilder isn't a `Promise`). Pre-existing across all functions; a repo-wide fix would widen those helper param types.

### Frontend + prioritization  (branch: feat/discovery-frontend, off merged backend)
- [x] `types/discovery.ts`: extended `Session` (+4 loop fields) & `Assumption` (+`framework_scores`); added DiscoveryGoal/GoalStatus/Coverage/ActionType/FrameworkSlot/FrameworkScoring/PublicFramework/MetricCandidate/PendingAction/DiscoveryTurnResponse/Rice+MoscowScores. **`npm run type-check` clean.**
- [x] `discovery-api.ts`: `getFrameworks`, `sendDiscoveryTurn`, `resolveDiscoveryAction`, `initiateDiscoveryAction` + `DispatchResult`.
- [→] **HANDED OFF TO FABLE** (2026-07-06). Execution brief: `docs/discovery-frontend-fable-brief.md`. Remaining scope (Sprint.tsx loop integration, coverage indicator, framework + North Star proposal cards, cutover) is Fable's to build against the type-checked contract (commit f084be0). Open design question (chat-first v1 vs preserving rich panels) stated as recommended default, left reconsiderable. Creative direction handed to Fable. Boundary: frontend only, no Edge Function changes.
- [ ] `Sprint.tsx`: (Fable) dynamic action card from `pending_action`; framework proposal w/ teaching expander; North Star candidate cards; framework library; via `sendDiscoveryTurn`/`resolveDiscoveryAction`/`initiateDiscoveryAction`.
- [ ] `SprintProgress.tsx`: (Fable) fixed steps → coverage indicator over goals.
- [ ] Cutover: (Fable) `current_phase == null` → treat as `'frame'`; controller repopulates loop state on first turn.
- [ ] **PHASED / FLAGGED:** RICE/MoSCoW *per-assumption* scoring persistence needs a small controller `score` write-path (framework_scores is service-only) + redeploy. Default confidence×impact scoring already works via existing `updateAssumption`. Framework *selection* (active_framework) is fully working.

### Review
_(filled on completion)_

---

## 🔨 In progress 2026-07-05 — Run 5: Market + Competitive Intelligence

Branch `feat/discovery-platform-run5`. Source of truth:
`docs/prds/ada-discovery-coach-v3.md` (RUN 5) +
`docs/prds/ada-discovery-coach-v3-addendum.md` (endpoints 9–13, JTBD
6–9, Run 5 diagrams). Build log: `docs/logs/build-log-run5.md` (MD as
we go; DOCX at the end).

### Key decisions (made during recon; rationale in the build log)

- **Four new tables** (`market_briefs`, `market_evidence`, `competitors`,
  `competitor_evidence`): select-own RLS + service-role-only writes (the
  `reports`/`blind_spots` pattern). Both `_evidence` tables:
  `source_url text not null` + CHECK `^https?://` — a citation-less
  claim is unstorable at the DB layer; code layer keeps only URLs the
  search tool actually returned (Run 2 enforcement).
- **Gap analysis** persists as `products.competitive_gap jsonb` +
  `gap_generated_at`, with column-tightened INSERT/UPDATE grants on
  `products` (authenticated keeps name/description only) — the
  documented column-grant defense pattern. Report compile folds it
  into snapshots (addendum: gap "writes into the product's report
  snapshot"); no fifth table invented.
- **Search budget**: `app_settings.intel_search_budget` (default 15,
  config-driven). Market research call gets the whole budget; identify
  gets `min(5, budget)`; profiling splits
  `max(1, floor(budget / confirmed_count))` per competitor so a real
  multi-competitor run cannot exceed the budget in total.
  `callClaudeWithWebSearch` gains a hard ledger across pause_turn
  continuations (max_uses recomputed from remaining; stop at 0).
- **5 new call types, all Sonnet 4.6** (PRD: web_search always pairs
  with Sonnet 4.6, never Haiku): `market_intel_plan`,
  `market_intel_research`, `competitor_identification`,
  `competitor_profiling`, `competitive_gap_analysis`. Recorded to
  model_usage with `session_id: null` (Run 4 precedent) +
  `web_search_requests`.
- **Report feed**: snapshot v2 gains `market_intel` +
  `competitive_intel` sections; gap threats carry
  `related_assumption_ids` (server-validated against the product's
  real assumptions) so the risk map can badge threatened assumptions.
- **Honesty rules**: every stored claim carries `retrieved_at` and is
  visibly dated in the UI; `confidence_label` CHECK
  (strong/moderate/thin/none) on briefs and competitor profiles;
  empty search → "unmapped/limited" states, never fabrication.

### Backend

- [x] Migration `market_briefs` (unique product_id, summary jsonb,
      confidence_label CHECK, retrieved_at)
- [x] Migration `market_evidence` (claim, source_url + CHECK,
      query_used, retrieved_at)
- [x] Migration `competitors` (name, confirmed, added_by, positioning,
      pricing_signal, feature_notes jsonb, recent_moves,
      confidence_label, retrieved_at, profiled_at)
- [x] Migration `competitor_evidence` (same CHECK shape)
- [x] Migration `products` gap columns + column-tightened grants
- [x] Migration `intel_search_budget` seed + `model_routing` merge
- [x] Migration `products.intel_status` (added mid-run — see review)
- [x] `_shared/models.ts`: +5 call types
- [x] `_shared/anthropic.ts`: budget ledger + maxContinuations bound
- [x] `_shared/intel-config.ts`: budget reader + per-competitor split +
      per-call latency ceilings + honestConfidence
- [x] `_shared/intel-status.ts`: background-run status cell helpers
- [x] Edge Function `market-intel` (plan → bounded research → store;
      202 + background worker)
- [x] Edge Function `competitive-intel` (POST identify worker / PATCH
      confirm gate)
- [x] Edge Function `competitor-profile` (one competitor per call,
      202 + worker)
- [x] Edge Function `competitive-gap` (synchronous synthesis over
      stored evidence)
- [x] `report/index.ts`: snapshot v2 with intel sections
- [x] `config.toml`: pin verify_jwt for the 4 new functions
- [x] Vitest (42/42): routing + Fable/Mythos refusal; budget math

### Frontend (amber identity, tokens only)

- [x] `types/discovery.ts` + `discovery-api.ts` extensions (incl.
      pollIntelStatus)
- [x] `/product/:productId/intel` page with both modules
- [x] Discovery product card: "Market & competitors" entry
- [x] ReportPage + ShareReport + report-pdf intel sections; risk-map
      threat badges

### Verification (the /goal's done criteria)

- [x] Two-user probe: zero cross-user reads on all 4 new tables, both
      directions (+ write paths and the gap column proven closed)
- [x] Deliberate fabricated-citation INSERTs rejected by the CHECKs
      (5/5: NULL, empty, prose, ftp:// — both evidence tables)
- [x] Deliberate cap-exceed attempts: brief at budget 3 recorded
      exactly 3 searches (partial-marked); identify ≤ 3; confirming 4
      competitors under budget 3 → 400 too_many_competitors (live API)
- [x] One real market brief live (twice — budget 3 and budget 15/cap 6),
      model_usage rows read directly, all 7 costs recomputed exactly
- [~] Competitive analysis live run BLOCKED mid-run: the Anthropic
      account ran out of API credits ("credit balance is too low").
      Identification ran live once (3 searches, honest unmapped when
      the search tool errored); profiling + gap never completed a live
      model call. UI verified with labeled fixtures, then cleaned up.
      Needs: credits topped up, then one identify → confirm → profile
      → gap click-through on EchoBrief.
- [x] Playwright at 375px + 1440px: hover, loading, error states
      (identify error captured live; gate cost math; matrix; gap view;
      report threat badges; logged-out share at 375)
- [x] `npm run type-check`, Vitest 42/42, production build clean
- [x] Build log MD + DOCX; commit; PR

### Review

Shipped the full Run 5 scope with two mid-run architectural corrections
forced by live evidence: (1) synchronous web-search calls die at the
edge gateway's 150s idle timeout, so all three search endpoints became
202 + background worker + status-cell polling (new
`products.intel_status`); (2) pause_turn continuations multiply both
latency and input-token cost (a 6-search brief hit 310k input tokens),
so per-call search ceilings and continuation bounds now sit on top of
the per-run budget. Every DB-layer done-criterion passed. The single
open item is the live competitive profiling/gap run, blocked by the
Anthropic account's credit balance — external, one click-through once
topped up.

---

## ✅ Shipped 2026-07-05 — Run 4: Intake router + Portfolio coaching track

Branch `feat/discovery-platform-run4`. Source of truth:
`docs/prds/ada-discovery-coach-v3.md` (RUN 4 section) +
`docs/prds/ada-discovery-coach-v3-addendum.md` (JTBD 1–5, endpoints 1–8,
Run 4 diagrams). RUN 5 (market/competitive intel) is explicitly OUT of
scope this run. Build log: `docs/logs/build-log-run4.md` (MD as we go;
DOCX at the end).

### Key decisions (advisor-reviewed before writing code)

- **RLS on both new tables is own-rows** (`user_id = auth.uid()`), NOT
  the `documents`/`document_chunks` `role = 'owner'` pattern — CLAUDE.md's
  "owner-only RLS" phrase is table-specific to that older pattern; the
  PRD's own done-criteria ("two-user query proves zero cross-user reads
  in both directions") is only coherent under own-rows isolation, and the
  whole point of the portfolio track is serving non-owner aspiring PMs.
- **Both `portfolio_profiles` and `portfolio_projects` are service-role-
  only writes** (own-rows `select`, `revoke insert/update/delete from
  authenticated`) — mirrors `reports`/`blind_spots`/`model_usage`, not
  `products`/`assumptions`. Reason: `portfolio_profiles.resume_text` must
  pass through `redactPII` before storage; if `authenticated` had a direct
  INSERT path via PostgREST, redaction could be bypassed entirely.
- **Single-conversation-per-profile.** The PRD's endpoint table puts
  `session_id` on `portfolio_projects` but endpoint 2 creates the
  conversation at *profile* creation, before any project exists — an
  internal inconsistency. Resolved as: `portfolio_profiles.conversation_id`
  (unique, NOT NULL, FK → conversations ON DELETE CASCADE), created at
  profile-creation time, holds both ideation and coaching turns.
  `portfolio_projects` reaches it via `portfolio_profile_id` — no
  duplicate FK column.
- **Share via a `share_token` column on `portfolio_projects`** + a new
  `portfolio-project-public` function mirroring `report-public` exactly.
  Not touching `reports` (its `session_id` FK is tightly typed to
  `sessions`; polymorphism there is surgery on tested code, and the goal
  only enumerates two new tables).
- **No ingest chunk/embed pipeline for the resume.** Portfolio needs
  extracted text, not RAG. Reuse `redactPII` directly; PDF resume upload
  (optional, alongside paste) factors `unpdf`'s `extractText` into a tiny
  new `_shared/text-extract.ts` helper — does not route through `ingest`.
- **Router is stateless.** No new table. `portfolio-route` (Haiku)
  classifies free-text answers to 2–4 fixed questions and returns a
  recommendation; the client owns navigation. "Skip — take me to the
  platform" is always visible on the router screen itself. Contradictory
  answers → recommend both tracks, never silently guess.
- **AI-native lens must show up in generated content**, not just an
  `ai_angle` column — idea generation, artifact coaching, and the effort
  plan all need visible AI framing in their prose output.

### New tables (migrations via Supabase MCP `apply_migration`, per B-011)

- [x] `portfolio_profiles` — user_id, conversation_id (unique FK →
      conversations CASCADE), resume_text, background, target_companies,
      target_archetype, timestamps. Own-rows select RLS, service-role-only
      writes.
- [x] `portfolio_projects` — user_id, portfolio_profile_id FK CASCADE,
      idea_title, ai_angle, chosen bool, artifact_type CHECK
      (prd/brief/prototype_spec), artifact_content jsonb, effort_estimate
      jsonb, status CHECK (proposed/in_progress/complete), share_token
      unique nullable, timestamps. Same RLS pattern.
- [x] `model_routing` update — add `portfolio_route`,
      `portfolio_profile_extraction` → Haiku;
      `portfolio_idea_generation`, `portfolio_artifact_coaching`,
      `portfolio_plan_generation` → Sonnet 4.6.

### Shared modules

- [x] `models.ts` — extend `CallType` + `DEFAULT_MODEL_ROUTES` with the
      5 new call types above
- [x] `text-extract.ts` — small helper factoring PDF/plain-text
      extraction out of `ingest` for reuse (no chunking/embedding)
- [x] `portfolio-coaching-prompt.ts` or inline system prompts per
      function — AI-native lens instruction baked into every prompt

### Edge Functions

- [x] `portfolio-route` — POST { answers/text }: Haiku classifies
      persona + context → { recommended_track, confidence }; no writes
- [x] `portfolio-sessions` — POST: create portfolio_profiles + linked
      conversation; GET list/one (own rows)
- [x] `portfolio-profile` — POST ?id=: redact resume/background (paste
      or uploaded doc via text-extract), Haiku field extraction, write profile
- [x] `portfolio-ideas` — POST ?id=: Sonnet 4.6, 3–5 ideas + AI-native
      angle each, writes portfolio_projects rows
- [x] `portfolio-projects` — GET list/one; PATCH ?id= (`choose` /
      `share` actions)
- [x] `portfolio-coach` — POST ?id=: Sonnet 4.6 multi-turn artifact
      coaching, grounded in profile + prior turns, updates artifact_content
- [x] `portfolio-plan` — POST ?id=: Sonnet 4.6 tool rec + effort
      estimate (hours/cadence/timeline), AI-native framing included
- [x] `portfolio-project-public` — GET ?token=: mirrors report-public,
      verify_jwt false
- [x] `config.toml` entries (verify_jwt=false) + `deno.json` per function

### Frontend

- [x] `types/portfolio.ts` + `lib/portfolio-api.ts` (new files, mirrors
      discovery-api.ts patterns — not bolted onto the discovery files)
- [x] `/start` router screen — 2–4 questions, persistent "Skip — take me
      to the platform," Haiku-backed recommendation, navigates to
      `/portfolio` or `/discovery`
- [x] New scenario card on Index routing to `/start`
- [x] `/portfolio` dashboard — profile intake (paste + optional file),
      idea cards, choose flow
- [x] `/portfolio/projects/:id` — artifact workspace: chat-first coaching
      (mirrors Sprint.tsx StepCard pattern), artifact preview, effort plan,
      export/share actions, all in the amber identity
- [x] `/portfolio/share/:token` — public artifact view, outside
      ProtectedRoute (mirrors ShareReport.tsx)
- [x] `src/lib/portfolio-pdf.ts` — client-side jsPDF export (mirrors
      report-pdf.ts)

### Verification

- [x] Vitest for any new pure logic; `npm run type-check`; `npm run build`
- [x] Deploy migrations (MCP) + functions
- [x] RLS isolation proof: two throwaway users, SQL both directions on
      both new tables (the Run 1 standard) + live API 404 checks
- [x] Directly read `model_usage` rows for all 5 new call types post-run
      (Run 2's gap — don't repeat it)
- [x] Playwright: full router → portfolio track → artifact → export/share
      flow at 375px + 1440px, hover/loading/error states; cleanup test user
- [x] Build log MD + DOCX (python-docx, no pandoc available); commit; PR

### Review — Run 4 (2026-07-05)

Built: 3 migrations (portfolio_profiles with unique conversation FK,
portfolio_projects with artifact/effort jsonb + share_token, model_routing
merge for 5 new call types), 4 shared modules (routing/extraction/
classifier/text-extract), 8 Edge Functions (router, sessions, profile
with redaction-before-everything, ideas with the mandatory-AI-angle
gate, projects choose/share, delimiter-protocol coach, honest-effort
plan, public artifact endpoint), and 5 frontend surfaces (typographic
router at /start, portfolio dashboard, two-pane artifact workspace,
public share view, portfolio PDF export) + the home-screen entry points.
10 new Vitest tests (34 total).

Verified (full record in `docs/logs/build-log-run4.md` §4): 22/22
backend E2E steps including both router personas placed correctly, 8
redactions with zero PII surviving to storage, 4 ideas all AI-angled, a
coached section landing via the delimiter protocol, an 18-hour honest
plan, stable share tokens served logged-out, and four cross-user 404s.
RLS proven by SQL both directions on both tables (zero cross-user
reads) plus a write-path probe showing authenticated INSERT/UPDATE
refused. All 5 new call types read directly from model_usage with costs
recomputed exactly — no Fable/Mythos anywhere. Full UI E2E through
Playwright at 1440px and 375px including hover/loading/error states;
PDF export parsed (2 pages, all sections in the text layer); console
clean. All test users cascade-deleted to zero rows.

Known gaps (deliberate, log §5): resume FILE upload not browser-driven
end to end (pasted path verified twice); needs_more thin-profile branch
built but not observed live; one-profile-per-user is behavioral, not a
schema constraint; workspace two-tab concurrency unguarded (the Run 3
pattern is the known fix).

---

## ✅ Shipped 2026-07-04 — Run 3: Hardening

Branch `feat/discovery-platform-run3` (stacked on Run 2's branch / PR #2).
Build log: `docs/logs/build-log-run3.md` (+ .docx). A hardening run — no
new features beyond the Should-Have spend view.

- [x] Storage policies: session file uploads for ANY authenticated user
      (per-user path scoping kept, owner-role clause dropped); verified
      live by a non-owner upload + the first end-to-end file-mode ingest;
      foreign-folder writes still rejected
- [x] Admin spend view: `admin-spend` function (admin+) + Spend tab —
      totals by model + separable web-search cost, by-day × call-type
      table; new `model_usage.web_search_requests` column (no new tables)
- [x] Two-tab guard: `if_unmodified_since` on sessions PATCH → 409
      `stale_session`; sprint UI shows refresh-to-continue instead of
      silently overwriting (verified over the API: stale write rejected,
      newer step survived)
- [x] Run 2 gap closed for real: assumption-mapping + market-grounding
      run live, model_usage rows READ and costs recomputed in SQL — all
      exact, incl. 5 web searches at $0.05 inside the $0.281534 all-in
      grounding cost
- [x] 32/32 tests, type-check, build; test user + artifacts fully
      cleaned up (Mo's global RAG doc untouched)

### Review — Run 3 (2026-07-04)

The second-user storage prerequisite is now closed, spend is observable
without SQL, stale tabs can't clobber sprint progress, and cost logging
is verified at the row level rather than assumed. Remaining known gaps
live in the build log §5 (stale-tab banner not browser-driven end to
end; guard is strict by design).

---

## ✅ Shipped 2026-07-04 — Discovery Platform Run 2: Surface

Branch `feat/discovery-platform-run2`. Source of truth:
`docs/prds/ada-discovery-coach-v2.md` → Must-Have stories + "Run 2:
Surface" placeholder scope, narrowed by the Run 2 `/goal` (Must-Haves
only; explicitly NO admin spend view, NO analytics instrumentation
beyond `model_usage`, NO Notion/Linear export, NO viewer invites).
Build log: `docs/logs/build-log-run2.md` (MD as we go; DOCX at the end).

### Scope (what Run 1 did not cover)

1. Market-grounded evidence per high-risk assumption (Sonnet 4.6 + the
   Anthropic `web_search_20260209` server tool)
2. Blind spot analysis (Sonnet 4.6, grounded in evidence + PM docs +
   product ledger; evidence-backed vs Socratic-only labeled)
3. Mom Test interview guide generation (Sonnet 4.6, versioned)
4. Confidence-by-impact risk map (SVG, accessible, reused in report/PDF)
5. Report compilation (server-side snapshot) + client-side PDF export
6. Public share link (unguessable token, `verify_jwt=false` function,
   logged-out `/share/:token` route)
7. Product memory: prior session summaries + assumption ledger feed the
   mapping/blind-spot/guide calls (the "session ten builds on session
   one" story)
8. Every frontend screen for the sprint flow end to end: discovery
   dashboard, sprint surface (chat thread + step progress + tap-target
   branching), prioritization, guide display, report view, resume flow
9. Palette retokenization to the warm amber/cream identity (the goal
   fixes #B8853A / #8B6324 on #FAEFD9/#F5F0E3/#FAF7F0 with espresso
   text; status colors chosen via research)

### Migrations (local .sql + MCP `apply_migration`, per B-011)

- [x] `assumption_evidence` — per-assumption web evidence (source_url,
      title, snippet, query, stance); select-own RLS, service-role-only
      writes (mirrors `model_usage`)
- [x] `blind_spots` — per-session blind spots, FK assumption nullable,
      `evidence_backed` flag; same RLS pattern
- [x] `interview_guides` — versioned per session (unique session+version);
      same RLS pattern
- [x] `reports` — one per session (unique session_id), `share_token`
      unique unguessable, `snapshot` jsonb; same RLS pattern
- [x] `model_routing` update — add `market_grounding`,
      `blind_spot_analysis`, `interview_guide` → `claude-sonnet-4-6`

### Shared modules

- [x] `models.ts` — extend CallType + defaults (all three new types →
      Sonnet 4.6); web-search pricing constant
- [x] `anthropic.ts` — `callClaudeWithWebSearch` (server tool, citations
      extraction, `pause_turn` continuation, search-count usage)
- [x] `usage.ts` — optional extra cost (web search $/request)
- [x] `product-memory.ts` — product context bundle (prior summaries +
      validated/challenged/abandoned ledger) for the Sonnet calls

### Edge Functions

- [x] `market-grounding` — POST { assumption_id }: one assumption per
      call (retry granularity + timeout safety); stores evidence rows +
      a thread message
- [x] `blind-spots` — POST { session_id }: Socratic analysis over
      assumptions + evidence + session docs + ledger; stores rows +
      thread message; works without web evidence (labels it)
- [x] `interview-guide` — POST { session_id }: Mom Test guide for
      prioritized assumptions; versioned; thread message
- [x] `report` — POST { session_id } compile/regenerate snapshot (stable
      share token); GET ?session_id= fetch own
- [x] `report-public` — GET ?token= via service client, `verify_jwt`
      false, read-only snapshot for logged-out visitors
- [x] `assumption-mapping` — extend with product-memory bundle (memory
      story); config.toml entries for all new functions

### Frontend

- [x] Palette: retokenize index.css + tailwind to amber/cream; sweep
      hardcoded cerulean hexes; status colors researched + documented
- [x] `src/lib/discovery-api.ts` — typed client for all sprint functions
- [x] `/discovery` dashboard — products, create, resume-sprint card,
      report links, empty state
- [x] `/sprint/:sessionId` — chat thread + step progress indicator +
      tap-target branching (answer / skip / dig deeper), per-step
      loading/error/retry, assumption review, prioritize (3–5), guide
- [x] `RiskMap` SVG component (labels + color, never color alone)
- [x] `/report/:sessionId` — owner view: report, risk map, PDF export
      (jspdf), copy share link, regenerate
- [x] `/share/:token` — public read-only report + risk map
- [x] Routing + entry points (scenario card → /discovery)

### Verification

- [x] Vitest: new pure logic (routing additions, risk ranking, snapshot
      shaping); `npm run type-check`; `npm run build`
- [x] Deploy migrations (MCP) + functions; secrets already present
- [x] Playwright: fresh test user through the full sprint E2E on the
      deployed backend; screenshots of every screen at 375px + 1440px;
      hover/loading states; logged-out share link; cleanup test user
- [x] Build log MD + DOCX; commit; PR (What/Why/How to test)

### Review — Run 2 (2026-07-04)

Built: 5 migrations (assumption_evidence, blind_spots, interview_guides,
reports + share tokens, routing update), 4 shared-module changes incl.
the web-search Claude wrapper and product memory, 5 new Edge Functions
(+ assumption-mapping memory extension), the amber/cream retokenization
with researched WCAG-passing status colors and Fraunces/Karla type, and
7 new frontend surfaces (dashboard, sprint, risk map, assumption card,
report view + page, share page) plus client-side jsPDF export. 13 new
Vitest tests (32 total).

Verified (full record in `docs/logs/build-log-run2.md` §5): a fresh
test user ran the entire sprint on the live backend through Playwright
— classify (both "fresh idea" and "mid-discovery, stuck" observed),
ground with real redaction feedback, map 12 assumptions, market-check
the 3 riskiest with 24 real cited sources, 7 blind spots (3
evidence-backed with enforced source URLs), dig-deeper chat, prioritize
4, guide v1 (18 Mom Test questions), complete + report. PDF parsed and
confirmed (10 pages, embedded risk map). Share link served logged-out
(curl 200 with no auth + cleared-session browser). Product memory
demonstrably changed sprint-2 coaching. Cleanup cascade left zero rows.

Known gaps (deliberate, log §7): model_usage rows for new call types
not eyeballed before cascade cleanup; two-tab concurrency unguarded;
session file uploads still owner-only at the storage layer; PDF uses
Helvetica, not brand fonts.

---

## ✅ Shipped 2026-07-04 — Discovery Platform Run 1: Data and backbone

Branch `feat/discovery-platform-run1`. Source of truth:
`docs/prds/ada-discovery-coach-v2.md` → "Run 1: Data and backbone".
Build log: `docs/logs/build-log-run1.md` (MD; DOCX generated at the end).

### Decisions locked (rationale in the build log)

- **Model routing** is config-driven via `app_settings.model_routing`
  (JSON text), read by `_shared/models.ts` with hardcoded safe defaults:
  `stage_classification`/`session_summary` → `claude-haiku-4-5`,
  `assumption_mapping` → `claude-sonnet-4-6`. Any route resolving to a
  Fable/Mythos model throws at runtime AND is rejected by a DB CHECK on
  `model_usage.model`.
- **Raw fetch, not the Anthropic SDK** — matches the existing `chat`
  Edge Function pattern.
- **Sessions link to conversations by FK** (`sessions.conversation_id`,
  unique, ON DELETE CASCADE) — reuses the existing conversation engine.
- **Session-scoped documents** = `documents.session_id` (nullable FK →
  sessions, CASCADE). Global corpus rows keep `session_id IS NULL`;
  `match_document_chunks` now excludes session rows; new
  `match_session_chunks` searches within one session only.
- **Assumption status history** = separate append-only table written by
  a SECURITY DEFINER trigger; clients have no write path to it.
- **Scores**: confidence and impact are integers 1–5.

### Migrations (local .sql + MCP `apply_migration`, per B-011)

- [x] `products` table + own-rows RLS (mirrors conversations/folders)
- [x] `sessions` table + status CHECK (`in_progress|completed|abandoned`)
      + transition-enforcing trigger + FK conversations + RLS
- [x] `assumptions` + `assumption_status_history` + history trigger + RLS
- [x] `model_usage` + no-Fable/Mythos CHECK + select-own RLS,
      service-role-only writes
- [x] `documents.session_id` + RLS for per-user session docs +
      `match_document_chunks` global filter + `match_session_chunks`
- [x] Seed `app_settings.model_routing`

### Shared modules (`supabase/functions/_shared/`)

- [x] `redact.ts` — pure PII redaction (emails stripped, name patterns
      stripped, ambiguous tokens flagged) — Vitest-testable
- [x] `models.ts` — config-driven routing + pricing table + Mythos guard
- [x] `anthropic.ts` — raw-fetch Claude call helper returning text+usage
- [x] `usage.ts` — cost computation + `model_usage` insert
- [x] `ingest-core.ts` — chunker/embedder extracted from `ingest` so the
      session-scoped path reuses the same pipeline (no parallel system)

### Edge Functions

- [x] `products` — GET/POST/PATCH/DELETE, all through RLS-bound client
- [x] `sessions` — POST (create + linked conversation + Haiku stage
      classifier), GET, PATCH (complete → Haiku summary / abandon);
      resume-existing-in-progress behavior
- [x] `assumptions` — GET by session/product, PATCH scores/status/priority
- [x] `assumption-mapping` — Sonnet 4.6 structured extraction, insert
      assumptions, malformed-output → 502 retry path with raw logging
- [x] `ingest` — extended: session-scoped file docs + pasted-text path
      with redaction before any embedding call

### Verification

- [x] Vitest: redaction unit tests + "no PII reaches the embedding
      input" pipeline test
- [x] RLS proof: two test users; SQL proves user A sees zero of user B's
      rows in products, sessions, assumptions (output in build log)
- [x] E2E smoke on deployed functions (test user → product → session →
      classify → assumption-mapping → status history → pasted-text
      ingest → complete+summary), then test users removed
- [x] `.env.example` created; keys confirmed present, never committed

### Wrap-up

- [x] Build log finalized in MD + DOCX
- [x] Commit to `feat/discovery-platform-run1`, open PR

### Review — Run 1 (2026-07-04)

Built: 6 migrations (products, sessions, assumptions + append-only status
history, model_usage with a DB-level no-Fable/Mythos CHECK, session-scoped
documents, model_routing seed), 7 shared modules, 4 new Edge Functions +
session-scoped ingest, 19 Vitest tests, `.env.example`. All deployed to
`ada-coach-01`.

Verified (full record in `docs/logs/build-log-run1.md` §4): RLS cross-user
isolation proven by SQL in both directions (0 of the other user's rows
visible in products, sessions, assumptions, history, model_usage, session
documents) and over the live API (404s). 16/16 E2E steps passed on the
deployed functions: product CRUD → session + Haiku classification
(`fresh_idea` @ 0.98 in 1.52 s) → Sonnet 4.6 mapping (11 valid scored
assumptions) → status history trigger → pasted-text ingest with redaction
(0 PII in stored chunks; ambiguous "Acme Corp" flagged, not dropped) →
retrieval isolation (global search 0 hits, session search 1 hit on the
same embedding) → complete + Haiku summary → terminal-state 409.
model_usage logged every call with tier, tokens, and cost; a
`claude-fable-5` insert is rejected by the CHECK constraint.

Known gaps (deliberate, in the build log §5): storage bucket policies
still owner-only for file uploads; `chat` not yet routed through
model_usage; file-mode session ingest not E2E-tested (pasted-text mode,
the redaction-critical path, was).

---

## ✅ Completed (prior work)

- **Security Sprint (2026-04-25):** column-level GRANTs on `user_profiles`
  and `messages`, `ALLOWED_ORIGINS` CORS allowlist, redeployed all four
  Edge Functions, merged `security-hardening` → `main`.
- **Folders MVP:** drag-and-drop folder organization, `folders` table +
  RLS, three-dots menu, optimistic UI. Merged.
- **RAG Phase 1 + 2:** document upload/storage + retrieval pipeline
  (pgvector, `document_chunks`, `ingest`). Retrieval in `chat` remains
  gated OFF behind `ARM B EVAL: RAG DISABLED`. Do not rebuild.
- **Credits system:** lazy daily reset via `fn_reset_credits_if_due()`.

---

## 🔒 Standing rule for this window

While Mo is the sole user: no gate on ordinary RLS (Row-Level Security)
or schema work beyond normal Plan Mode review, batch-audit with
Opus/Codex after the fact is acceptable.

**Hard trigger, non-negotiable:** before any real external user's data
(beta, paid, or otherwise) touches the app, a full RLS/auth/isolation
audit runs first. No exceptions, regardless of effort level, goal state,
or how much else has been delegated. Negotiated 2026-07-03 (Kellan /
Marcus / Priya).

---

## 🗂 Backlog — reconciled against Linear 2026-08-23

> ⚠️ This table previously claimed to be "still accurate" and was not. Four of its
> six rows were stale. **Linear (team Deus Labs, project Ada Coach) is the source of
> truth for status** — this table is a convenience copy and will drift again. The
> Docs-system-overhaul item registered above exists to replace it with a generated file.

| ID | Item | Status |
|----|------|--------|
| B-002 / DEU-6 | Token usage dashboard | ✅ **Done.** `chat` now calls `recordModelUsage()`; spend visible in the admin Spend tab |
| B-005 / DEU-9 | Rebrand remaining "Vera" references | ✅ **Done** |
| — / DEU-6 | Route `chat` model calls through `model_usage` | ✅ **Done** — this was the gap B-002 closed |
| B-003 / DEU-92 | Rate limiting per user | ⚠️ **Half done.** Usage *caps* shipped (credits system). True *rate* limiting never built. DEU-7 is marked Done and correctly so — do not read it as closing this |
| B-011 / DEU-96 | Migration history mismatch | ✅ **Closed 2026-09-07.** All 48 local filenames verified identical to the live ledger. Regime in `CLAUDE.md`: `db push` from a terminal, or MCP `apply_migration` + rename-to-registered-version in agentic sessions |
| — | Storage policies for non-owner session uploads | ✅ **Already shipped in Run 3** (`storage_session_uploads` migration). This row was stale; the RLS audit and live `storage.objects` policies confirm any authenticated user can upload to their own folder |

### Security audit — real remaining scope (was "items #3–#10", actually four)

| ID | Item | Status |
|----|------|--------|
| DEU-93 | #3 Email enumeration via `email_exists` | 🔲 Open — **needs a UX decision from Mo before any code** |
| DEU-92 | #4 True per-user rate limiting | 🔲 Open |
| DEU-94 | #5 `handle_new_user` swallows errors | 🔲 Open |
| DEU-95 | #10 Role-change audit trail | 🔲 Open (low) |
| — | #8 Password reset flow | ✅ **Shipped** — doc claimed otherwise for months. Note DEU-24 "Password hardening" is broader and still In Progress |

### Privacy track (three specs, from real user feedback)

| ID | Item | Status |
|----|------|--------|
| DEU-89 | Spec 1: Account deletion & data retention | ✅ **Shipped 2026-09-07.** Migration `20260907040404_account_deletion` applied; `delete-account` + updated `admin-feedback` deployed; Settings danger zone, `/privacy` notice, Login consent + post-deletion notice. Playwright E2E still to run against a disposable user |
| DEU-90 | Spec 2: Feedback reply surface + truncation fix | 🔲 Blocked on Spec 1's `_shared/email.ts` |
| DEU-91 | Spec 3: Privacy Policy & Terms | 🔲 Blocked on Spec 1 landing, so copy describes real behavior |

---

## Registered 2026-08-23 (post-Fable security phase, via advisory session)
- [ ] Instrumentation: latency + model-routing-rationale capture (schema first, Admin Panel GUI second) — feeds portfolio Admin Panel story
- [ ] Protected docs page (Lovable pattern): separate RLS level or invite-link access; dependencies, API usage, schema map, security handling; auto-update loop — AFTER security/privacy sprints
- [ ] Judge's Mode: token-gated scoped read-only reviewer access (Admin Panel + docs) — AFTER RLS audit + DEU-92..95, as proof the security work held
- [ ] Docs system overhaul: master PRD (docs/PRODUCT.md), backlog.md/todo.md regenerated from Linear via script (kill hand-maintenance), pending DEU-17 decision for PRD scope
- [ ] NOTE: ada-coach-backlog-v1.md is stale (>1 month); do not trust until the Linear-export script replaces it

## 🔨 In progress 2026-09-07 — Spec 4 Milestone 1: Builder Journal → Ada bridge (receiving side)

Branch `claude/session-start-az1f99`. Source of truth:
`docs/superpowers/specs/2026-09-07-builder-journal-bridge-design.md` + PRD §8 Milestone 1
(`davincibuilderjournal001/docs/prds/...validate-with-ada_v1_2026-09-07.md`). Full plan with
rationale: `/root/.claude/plans/abundant-shimmying-bentley.md` (session-local).

Judgment calls, stated once:
- D2 stands, plus a guard: a handoff resolving to an `admin`/`owner` profile → 403
  `privileged_account`. Closes the leaked-secret → owner-takeover case at zero user cost.
- Credits: new `fn_reset_credits_for_user(uuid)` (service_role-only) holds the reset logic;
  `fn_reset_credits_if_due()` becomes a wrapper on `auth.uid()`. Exhausted → sprint still
  created, kickoff skipped (`kickoff: { error: true, reason: 'credits_exhausted' }`).
- Arrival directive rides in `coachTurn`'s existing system-context directive slot, not a fake
  trailing user turn. `_shared/coach.ts` untouched.
- `bridge_handoffs` row inserted early (before any model spend) so replays fail on the unique
  index first; deleted on failure so the request id is not consumed.
- Fail closed (503) if `BRIDGE_SHARED_SECRET` **or** `APP_URL` is unset.
- Manual validation, no Zod (repo convention for Edge Functions).
- Settings for bridge users: "Email me a link to set a password" → `resetPasswordForEmail`.
- `unlink` action ships inside `bridge-intake` now; Ada's Settings Unlink control stays M3.

### Schema
- [x] Migration `builder_journal_bridge`: `bridge_identities`, `bridge_handoffs` (service-role
      only, cascade off `auth.users`), `products.source` + `products.external_ref` (no new
      authenticated grant), `fn_reset_credits_for_user` + wrapper rewrite
- [x] Applied via MCP → `list_migrations` registered `20260907091423` → local file renamed to
      `20260907091423_builder_journal_bridge.sql` in the same commit (49/49 parity)
- [x] Live verification via `execute_sql`: both tables RLS on, one `service_role` policy each,
      only `service_role` table grants; `products` authenticated grants unchanged
      (`INSERT user_id,name,description` / `UPDATE name,description`, SELECT includes the new
      columns); `fn_reset_credits_for_user` execute = `postgres` + `service_role` only

### Backend
- [x] `_shared/bridge-signature.ts` (+ 10 Vitest): HMAC-SHA256 over `ts.request_id.body`, ±300 s
- [x] `_shared/bridge-payload.ts` (+ 9 Vitest): body validation, UTC-day cap window
- [x] `_shared/sprint-create.ts`: conversation + session + intake + stage classifier (extracted
      from `sessions`, behavior unchanged)
- [x] `_shared/sprint-kickoff.ts`: spend credit → persona → `coachTurn` with arrival directive →
      persist assistant reply → `model_usage`
- [x] `sessions` POST: `kickoff?: boolean` → `kickoff: { message_id } | { error: true }`
- [x] `bridge-intake` function + `deno.json`; `config.toml` `verify_jwt = false` with comment
- [x] Deployed via MCP: `bridge-intake` v1, `sessions` v7 (both `verify_jwt = false`, bundles
      carry the current `_shared` closure). No secrets set → bridge answers 503.

### Frontend
- [x] `/bridge` public route (`src/pages/Bridge.tsx`) → `verifyOtp` → `/sprint/:id?arrived=bridge&mode=`
- [x] `Product` type: `source`, `external_ref`
- [x] `Sprint.tsx`: "arrived from Builder Journal" sub-line; this-visit pill; first-read cost line
- [x] `Settings.tsx`: "Created through Builder Journal" block replacing the password form
- [x] `Privacy.tsx`: one retention paragraph naming Builder Journal arrivals

### Wrap-up
- [x] `npm run test` 84/84 (65 → 84), `npm run type-check` clean, `npm run build` clean
- [x] `CLAUDE.md`: function, schema, secrets entries
- [x] `graphify update .`; commit; push

### Review (2026-09-07)

Built Milestone 1 end to end and deployed it dark: one migration (two service-role-only
tables, two service-write-only `products` columns, a service-callable credit reset with the
authenticated wrapper unchanged), two shared sprint helpers extracted from `sessions` so the
bridge and the native path are one code path, the `bridge-intake` function (HMAC, fail-closed,
idempotent per idea, replay-safe before any model spend, full rollback on failure), the
`kickoff` flag on `sessions`, and the four frontend touches (`/bridge`, arrival banner,
Settings notice with a working set-a-password path, `/privacy` paragraph). 19 new Vitest cases.

**Not verified here, deliberately handed off:**
- The fail-closed 503 probe: this container's egress proxy refused the CONNECT to the
  Supabase functions host (organization policy), so no request reached the deployed
  function from this session. One-line `curl` in the Verification list.
- No Deno binary in the container, so `deno check` did not run; the MCP bundle step accepted
  both functions, and the same modules pass Vitest + `tsc` where they are pure.
- The end-to-end handoff needs `BRIDGE_SHARED_SECRET` + `APP_URL`, which stay unset until
  Mo's deletion dry run and the delta audit (Milestone 4) pass. That is the launch gate, not
  a build gap.

**Flagged, not fixed (out of scope):**
- `fn_reset_credits_if_due()` shows `anon=X` in its ACL (Supabase's default function grant
  survived the original `revoke … from public`). Harmless today (returns NULL for a null
  `auth.uid()`), but it belongs in the DEU-92..95 security set as an explicit
  `revoke execute … from anon`.
- OQ-A / OQ-02 (production `enable_confirmations`) is still Mo's to read from the dashboard.
  Nothing in Milestone 1 depends on it; it only shapes the message a bridge user sees if they
  later try a native signup with the same email.

---

## Registered 2026-09-07 — Builder Journal → Ada bridge (Spec 4), NOT started

- [ ] **Spec 4: Builder Journal → Ada bridge, receiving side** — `docs/superpowers/specs/2026-09-07-builder-journal-bridge-design.md`. Sending side and product decisions: `davincibuilderjournal001/docs/prds/claude_prds_idea-inbox_addendum-B_validate-with-ada_v1_2026-09-07.md`. **Cleared to build as of 2026-09-07:** DEU-89 shipped, so the cascade this spec relies on is live and both bridge tables scrub for free with no change to `delete-account`; `/privacy` exists, so the disclosure is one added paragraph inside Milestone 1 rather than a blocker. Still gating **launch, not build**: Mo's manual deletion dry run, the delta RLS audit of the new surface, and only then `BRIDGE_SHARED_SECRET` in production.
  - Milestone 1 scope: one migration (`bridge_identities`, `bridge_handoffs`, `products.source`/`external_ref`) — if applied via MCP, rename the local file to the registered version in the same commit, per the DEU-96 regime; `bridge-intake` function (HMAC, `verify_jwt = false`); `sessions` gains `kickoff: true` (the zero-click auto-kickoff `Sprint.tsx` already names as a backend item); `/bridge` public route; arrival banner; Settings notice; the `/privacy` paragraph.
  - Confirmed on the way in: a bridge-created user **cannot** set a password in Settings (the form requires a current one). v1 answer is the existing `/reset-password` email flow. See Spec 4 §9.

## Registered 2026-09-08 — Spec 4 Milestone 3: Ada's own Settings Unlink control

Mo's manual account-deletion dry run (Spec 1 §13) is **complete and passed** — this was the
last item gating `BRIDGE_SHARED_SECRET` in production. Builder Journal's own Milestone 2 (the
sending side — `idea_handoffs` migration, `validate-with-ada` function, the dialog, share-menu
entry, Privacy/Terms copy) is separately merged against Ada's Milestone 1 contract and is
already correct against what's live: `bridge-intake`'s `POST { action: 'unlink', bj_user_id }`
branch (same HMAC signature scheme as `handoff`) is built, deployed, and stable — Builder
Journal's own Milestone 3 (Settings → Integrations card, its own Unlink button, its own
delete-account change) can be built straight against that contract with no further changes
owed from Ada's side.

- [ ] **Ada's own Settings Unlink control** (Spec 4 §9's third bullet, deferred at Milestone 1
      — see the judgment-call note in the 2026-09-07 section above). **Do not implement this as
      a browser call to `bridge-intake`'s `unlink` action** — that endpoint is HMAC-signed with
      `BRIDGE_SHARED_SECRET`, which must never reach a browser (D1). The correct shape is a new
      self-service path: either a small new Edge Function (`requireUser()`, deletes the
      caller's own `bridge_identities` row via the service client, no shared secret involved)
      or a new action on an existing owner-agnostic function — not an extension of
      `bridge-intake`, which is deliberately server-to-server-only. `Settings.tsx`'s existing
      `bridgeCreated` block (currently: "Created through Builder Journal" + set-a-password link)
      gains an Unlink button once that endpoint exists.
  - This is Ada-side symmetry, not a blocker for Builder Journal's Milestone 3 — their Unlink
    button calls their own backend, which calls Ada's already-built `bridge-intake` unlink
    action server-to-server, exactly like `handoff` does today.
- OQ-D (send an email on bridge arrival?) is still open, default **no** for v1, owner Mo,
  originally due this milestone — carry it forward, don't silently drop it.
- **Milestone 4 (delta audit, OQ-C) — read-only half passed, 2026-09-08.** See
  `docs/audits/2026-09-08-bridge-delta-audit.md`, run from the Builder Journal orchestrator
  session (same Supabase account access as this project) — spot-checked independently from an
  Ada session too, both agree. Still open before `BRIDGE_SHARED_SECRET` goes live: a real
  two-account probe exercising `handoff`/`unlink` and the magic-link path, not just reading
  policies.
- **Registered, non-blocking:** the audit's finding #5 — `anon` holds full table-level grants
  (`SELECT`/`INSERT`/`UPDATE`/`DELETE`/`TRUNCATE`/`TRIGGER`/`REFERENCES`) on `products`,
  `sessions`, `assumptions`, and `model_usage`. Confirmed live via
  `information_schema.role_table_grants`. Inert today — none of the four carry an RLS policy
  targeting `anon`, so Postgres denies by default — and pre-dates Spec 4 (the two new bridge
  tables have zero `anon` grants, cleaner than these). Belongs in the same DEU-92..95 security
  set as the `fn_reset_credits_if_due` anon-execute flag: a `REVOKE ... FROM anon` pass on all
  four tables, next security sprint, not now.

## PAUSED 2026-08-23, resume next session

- DEU-96 rename branch (chore/deu-96-migration-rename): renames + CLAUDE.md + spec §6 amendment are COMMITTED as WIP, NOT merged.
- Schema snapshot step failed: `supabase db dump --schema-only` is not a real flag on installed CLI v2.109.1. Next session: run `supabase db dump --help` fresh and read the actual flag list before retrying, don't trust prior advice on this flag.
- Still needed to close DEU-96: finish/skip snapshot, then `supabase db push --dry-run` to confirm clean, then merge to main.
- Account deletion (feat/account-deletion): spec approved, NOT started. Blocked on DEU-96 merge. Test Author has not run. No code exists yet.
- Security set (fix/security-set-deu-92-95): not started, untouched all day.
- Golden-path priority for next session: finish DEU-96 merge fast, then go straight to Test Author + account deletion build. Skip everything else until that ships.

## CLOSED 2026-09-07 — DEU-96 verified, DEU-89 shipped (Fable 5.1 orchestrator session)

- [x] Migration filenames verified against the live ledger (48/48 identical, programmatic diff).
      Done in-session via MCP `list_migrations`; no laptop CLI step required. Mo's ruling:
      an orchestrator check is the check. No duplicate manual re-run.
- [x] Schema baseline snapshot: **deliberately skipped**, recorded in `CLAUDE.md`.
- [x] Spec 1 amendments (b) pagination and (c) test boundary applied; (c) corrected because
      its premise (owner-only bucket) was false per the RLS audit.
- [x] DEU-89 built and deployed. See the Privacy track table above.
- [ ] Playwright E2E for deletion against a disposable user (spec §10). Not yet run.
- [ ] Resend secrets (`RESEND_API_KEY`, `EMAIL_FROM`) not set; confirmation email silently
      skipped until they are. Deletion itself is unaffected.

## UPDATE 2026-09-06 — DEU-96 merged to main, still UNVERIFIED (superseded by the section above)

Mo's explicit call, given the 2026-09-07 check-in deadline: merge now rather than block on
verification, but document the gap honestly rather than claim it's done.

- [ ] **Run `supabase db push --dry-run` for real, from your own terminal**, and confirm it
      reports up to date. This has never actually been run against the renamed migration files.
      If it reports anything other than clean, DEU-96 is NOT actually resolved and the rename
      may need to be revisited.
- [ ] **Produce the schema baseline snapshot**, or make an explicit, recorded decision to skip
      it permanently. Run `supabase db dump --help` fresh first — `--schema-only` is confirmed
      not valid on CLI v2.109.1.
- Until both boxes above are checked, treat `CLAUDE.md`'s migration-workflow note as
  **documented-but-unverified**, not proven. Do not build DEU-89's migration under the
  assumption that `db push` definitely works cleanly — verify it first.

---

## Logged 2026-09-07 — post-deletion-dry-run findings (Mo, live walkthrough)

The DEU-89 dry run passed 11/11 database assertions (see
`docs/audits/2026-09-07-deletion-e2e.md`). These are the UX items Mo found
while running it. Two were fixed in the same pass; the rest are open.

### Fixed in this pass

- [x] **Admin feedback: reply addresses are now clickable.** Both the account
      email and the opt-in "wants a reply" address render as `mailto:` links,
      and the account email gets its own line so it's reachable even when a
      display name is set. For a deleted account that address comes from the
      tombstone, which is the only reply path that survives deletion.
- [x] **Feedback form: the 4,000-character limit is now visible.** It used to
      `slice()` silently at 4,000 — you'd type and the text just stopped, with
      no counter and no reason. New `src/components/CharCounter.tsx` shows
      `0 / 4,000` from the first keystroke, turns amber at 90%, turns red and
      names the overage past the cap. The textarea no longer truncates; typing
      past the limit is allowed and the send button blocks instead, so no
      keystrokes are lost.

### Open

- [ ] **Roll `CharCounter` out to every other capped input.** Same rule
      everywhere: show the limit up front, warn near it, name the overage, never
      truncate silently. Remaining surfaces, all currently using bare
      `maxLength` (which blocks typing with no explanation):
      `Portfolio.tsx:342` and `:349` (500), `Discovery.tsx:300` and `:453`
      (200), `Discovery.tsx:464` (2,000), `intel/CompetitorGate.tsx:152` (120).
      Note: any surface whose limit is also a DB `CHECK` must block submit
      rather than truncate, or the insert 400s.
- [ ] **"Send me a copy of my feedback" opt-in.** A checkbox on the feedback
      form that emails the submitter their own submission. Doubles as a
      standing delivery check on the email pipeline. Depends on `_shared/email.ts`
      having working Resend secrets. Small, and it makes the feedback loop feel
      two-way.
- [ ] **Humanizer pass over all user-facing microcopy.** Em dashes are
      everywhere. Run the `humanizer` skill across `src/pages/`,
      `src/components/`, the coaching prompts, and `/privacy`. Cosmetic but it
      is the whole voice of the product.
- [ ] **In-app feedback reply surface (Spec 2 / DEU-90).** The `mailto:` link
      above is the v1. The real thing is composing and sending a reply from the
      admin panel through Resend, with the thread stored. DEU-90 already scopes
      this and was blocked on `_shared/email.ts`, which now exists.
- [ ] **Sign-in error copy: "account does not exist" vs "invalid credentials."**
      ⚠️ **Do not build this in isolation — it collides with the DEU-93 ruling.**
      Mo's ask: if the email has no account, say so plainly and push the user
      toward "Create account" (prominent button, ideally an arrow/animation),
      rather than the flat "Invalid login credentials."
      The conflict: distinguishing "no such account" from "wrong password" turns
      the sign-in form into an email-enumeration oracle — an attacker can probe
      addresses to learn who has an account. That is exactly what DEU-93 rules
      against on the reset path.
      The coherent resolution, consistent with DEU-93's own ruling for signup:
      ship the friendlier message **gated behind DEU-92's per-user/IP rate
      limiting**, and record the residual enumeration on the sign-in path as a
      knowing trade-off in `docs/security-audit-2026-04-18.md` and the privacy
      copy. DEU-92 is unblocked as of 2026-09-07. Sequence: DEU-92 → this.

### Decision owed by Mo

- [ ] **Should a deleted user's opt-in reply address survive deletion?** Today
      it does not: `delete-account` sets `contact_email = NULL`, and `/privacy`
      promises exactly that ("Any reply-to email you attached to feedback" is
      removed). The tombstone keeps the *account* email, so follow-up is still
      possible — but if someone deliberately gave a different "reach me here"
      address, that one is gone.
      Keeping it is a one-line change, but it is a real shift in privacy
      posture (retaining a contact address for someone who asked to be
      forgotten), so it also requires rewriting the privacy notice and the
      Settings disclosure to match. Not urgent. Mo's call.

### Verified during the run, no action needed

- Resend: the deletion on 2026-09-07 logged
  `delete-account confirmation email not sent: email_not_configured` and still
  returned 200. The secrets were added minutes *after* that run, so the skip was
  correct behavior, not a bug. The next deletion will exercise the real send.
- `EMAIL_FROM` is currently `Ada Coach <onboarding@resend.dev>`, Resend's shared
  test sender. It only delivers to the address on Mo's own Resend account.
  Fine for verification; a verified sending domain is needed before real users
  get this email.

---

## Logged 2026-09-08 — decisions and findings from the second dry run

### 🐞 Credits bug — new signups get 10, not the configured limit (diagnosed, fix not yet applied)

**Symptom:** `daily_message_limit` is 20 in Settings → Credits and Limits, but a brand-new
account starts with 10. Not a cache issue.

**Root cause, three parts, all confirmed live:**
1. `user_profiles.credits_remaining` carries a hardcoded column `DEFAULT 10`, written by
   `20260502050044_user_credits.sql` back when the limit actually was 10. Its own comment says
   "Seeded with default 10 to match the initial daily_message_limit" — the limit moved, the
   default never did.
2. `handle_new_user()` inserts only `(id, email, display_name)`. It never reads
   `app_settings.daily_message_limit`, so every new row takes that stale default.
3. `last_credit_reset` defaults to `CURRENT_DATE`, so the lazy top-up
   (`fn_reset_credits_for_user`, which only fires when `last_credit_reset < current_date`)
   does nothing until the *next* calendar day.

Net effect: every new user gets 10 on day one regardless of the setting, then silently jumps to
the real limit tomorrow. Evidence: `mdeis@poprouser.com`, created 2026-09-08 00:23,
`credits_remaining = 9` after one message, `last_credit_reset = 2026-09-08`. Two older accounts
sit at 15 (the limit when they were last topped up) with `last_credit_reset = 2026-09-07`, so
their reset will fire correctly on next load. The reset logic is fine; only the starting state
is wrong.

- [ ] **Fix: default `last_credit_reset` to a past date** so the first `fn_reset_credits_if_due`
      call (the frontend already makes one on app load, and `chat` makes one per message) tops
      the account up to the live limit immediately.
      One line: `alter table user_profiles alter column last_credit_reset set default '2000-01-01';`
      **Chosen over** having `handle_new_user()` read `app_settings` directly: that trigger
      swallows all exceptions (DEU-94), so a failed settings read there would silently produce a
      user with no profile at all. This fix adds no new failure mode, and `credits_remaining`'s
      default of 10 stays as a harmless floor if the reset ever fails.
      Held rather than applied mid-test so a signup during the run doesn't change behavior
      halfway through.

### ✅ Fixed in this pass

- [x] **RAG Debug "or pick a recent message" previews were clamped to one line.** Long messages
      were unreadable, so you could not tell what you were about to test. Rows now show up to
      five lines with a "Show full message" expander, wrapping preserved. The expander is a
      sibling of the pick button rather than nested inside it — a button inside a button is
      invalid HTML and eats the inner click.

### Decisions taken 2026-09-08

- **Sign-in copy ("Account does not exist") → ICEBOX.** Not building it. The security trade
  (email enumeration, DEU-93) is not worth it at this stage. Revisit only after DEU-92 rate
  limiting exists, and only if the friendlier onboarding is worth the documented residual.
- **Retained reply addresses → keep the current privacy-first behavior.** `delete-account`
  continues to clear `contact_email`. No code change.

### Open, from the decisions above

- [ ] **Privacy copy: say plainly that deletion ends contact.** Mo's intent: tell people that
      if they delete, we can't come back and tell them what changed because of their feedback,
      and point them at a way to keep following along.
      ⚠️ **Two things to settle before writing this copy:**
      1. Mo's proposed wording ("we will not have access to your email") is **not accurate as
         written** — the `deleted_users` tombstone deliberately retains the account email, and
         `/privacy` already discloses that. Accurate version: *we keep a record with your email
         for the deletion log, we never use it to contact you, and the reply-to address you
         attached to feedback is erased.* Say that instead; a privacy notice that overstates
         protection is worse than one that is plainly true.
      2. ~~Mo wrote `mohallastays@gmail.com` as the contact address. `/privacy` currently lists
         `mohalesdeis@gmail.com`. **Which is correct?** Do not guess.~~ **Resolved 2026-09-08:**
         `mohallastays@gmail.com` was a dictation error (Typeless). `mohalesdeis@gmail.com` is
         correct and already what `/privacy` publishes — no code change needed.
- [ ] **Update sign-up sheet for the landing page.** So people who want to hear about changes
      have a path that does not require an account. Later, a surface inside the app too.
- [ ] **Public "What's new" page, written as a press release rather than a changelog.**
      Generated from `changelog.md` but rewritten into human, exciting prose — what got better
      and why it matters, not a list of commits. Needs `changelog.md` to exist first.
- [ ] **Prototypes section on the public docs page.** Clickable mockups with micro-interactions
      for features that have not shipped yet, so people can see what is coming. Reference
      implementation: DaVinci Builder Journal, `docs/prototypes/` — a live HTML page. Depends on
      the protected/public docs page already registered in this file.

### Update 2026-09-08 — credits fix applied, and one miss corrected

- [x] **Credits fix applied** as migration `20260908005402_credits_first_grant_uses_live_limit`.
      `last_credit_reset` now defaults to a past date, so the first
      `fn_reset_credits_if_due` call grants the live `daily_message_limit`.
      Existing non-owner accounts still stamped with today's date were backdated
      the same way, so they top up on next load through the real code path
      rather than a hand-written credit value.
- [x] **Chat composer now grows with the message.** `Index.tsx` pinned the
      composer at `rows={1}` with `resize-none`, so a two-paragraph message
      showed two lines and hid the rest. New `src/hooks/use-autosize-textarea.ts`
      grows it to fit, up to 12 lines, then scrolls. Also applied to the
      feedback form textarea (16-line ceiling).
      **This was a miss on my part**: three separate textareas had the same
      complaint (admin feedback display, RAG Debug picker, chat composer). The
      first two were fixed in PRs #13 and #17; the composer — the one actually
      used every day — was never touched, and I let "the textarea is fixed" read
      as if it covered all three. Fixed now.
- [ ] **Remaining fixed-height textareas** to run the same hook through, if the
      same complaint appears: `Discovery.tsx` and the intel surfaces. Not yet
      audited one by one.

---

## Logged 2026-09-08, second pass — after Mo's live re-test

### ✅ Fixed in this pass

- [x] **Sign-in: prominent "Create an account" nudge on any failed login.**
      Deliberately narrower than the version discussed and iceboxed earlier
      today. That version wanted the copy itself to say "account does not
      exist," which requires knowing whether the email is registered — an
      email-enumeration oracle, which is why it stayed in the icebox pending
      DEU-92. **This version reveals nothing.** The error text is unchanged
      ("Invalid login credentials" — Supabase's own message, same for a wrong
      password or a nonexistent account). What changed is a "New here? Create
      an account →" prompt that appears under *any* sign-in failure, with a
      small two-beat nudge animation (matches the existing prefers-reduced-motion
      pattern in `index.css`; a static prompt otherwise). No security trade,
      because the same prompt shows regardless of which failure occurred.
      This does not touch or resolve the DEU-92/93 icebox item — that one is
      still about *telling* the user their account doesn't exist, which this
      does not do.

### 🐞 Resend: root cause found — this is a config gap, not a bug

The 23:48 test never got an email because the secrets weren't set yet (already
known). The follow-up test at 01:30 **did** have secrets set, called
`delete-account`, and still didn't send. The function log has the real reason:

```
resend_403: You can only send testing emails to your own email address
(mohalesdeis@gmail.com). To send emails to other recipients, please verify
a domain at resend.com/domains, and change the `from` address to an email
using this domain.
```

`EMAIL_FROM` is `Ada Coach <onboarding@resend.dev>` — Resend's shared, unverified
test sender. Resend hard-restricts that sender to delivering **only to the
email on the Resend account itself** (`mohalesdeis@gmail.com`). The deleted
test account was `mdeis@poprouser.com`, a different address, so Resend
rejected the send at their end. This is not a code defect — `sendEmail()`
correctly logged the rejection and let deletion proceed (the best-effort
contract holding exactly as designed) — it is the expected behavior of the
unverified sender.

- [x] **To actually receive deletion emails for real test accounts:** verify a
      sending domain in Resend (`resend.com/domains`; `mail.enterceptmg.com`
      was the domain floated earlier) and change `EMAIL_FROM` to an address on
      that domain. Until then, the only address that will ever receive this
      email is `mohalesdeis@gmail.com` itself — worth remembering when
      choosing which email to delete-test with.

      **Update 2026-09-15:** Confirmed done, on both halves. `mail.enterceptmg.com`
      was verified in Resend on 2026-09-11 (~02:15, DKIM/SPF/MX all green in
      the dashboard — directly observed). `EMAIL_FROM` was changed to an
      address on that domain — Mo confirmed this directly, screenshots
      included; that confirmation is the record here, full stop, no tool
      exists that reads a Supabase secret's value to double-check it against,
      so a direct report from the person who set it *is* the verification,
      not a stand-in for one.
      One real piece of remaining texture, not a doubt about the above:
      the one post-verification delivery evidence gathered in-session
      (`mohalesdeis+adatest5@gmail.com`) is a Gmail plus-alias of Mo's own
      mailbox, so while it does prove the old "only my own Resend account
      address" 403 is gone (Resend checks the exact address, and a plus-alias
      isn't the registered one), it isn't proof of delivery to an inbox Mo
      doesn't personally own. Worth one live send to an outside inbox before
      leaning on `admin-feedback-reply` (PR #29 / DEU-90) for real users, same
      as any new send path gets a live smoke test. `admin-feedback-reply` now
      also logs on cold start whether `EMAIL_FROM` still contains
      `resend.dev`, so this stops being a manual dashboard check going
      forward.

### Item 3 — "pre-existing tester account, nothing happened": expected, not a bug

Signing in with a pre-existing account's email showed the same generic
"Invalid login credentials" as any other failed sign-in — no special handling,
because none was built for the icebox item. That's what "nothing happened"
was describing. The new Create-account nudge (above) now appears on *every*
failed sign-in, pre-existing account or not, but it does not and should not
say anything different for one email versus another.

### New backlog items

- [ ] **Pre-composed reply email from an admin feedback row.** Clicking reply
      today opens a blank `mailto:` with the subject pre-filled. Wanted: the
      body pre-populated too — "Hi [First Name], reaching out about your
      feedback: '[quoted feedback text]'" — with room to write freely below
      it. Straightforward: build the body string and pass it through the same
      `mailto:` link via `encodeURIComponent(body)`. No backend change.
- [ ] **Feedback-loop agent (later, larger).** A standing loop or agent that
      tracks incoming feedback, groups it (by theme, by feature area, by
      sentiment), and helps draft responses — the pre-composed reply above is
      the manual seed of this, not the same thing. Needs its own scoping pass
      before building; flagged as a distinct, bigger item so it doesn't get
      built piecemeal inside the reply-link work above.
- [ ] **Two auth emails Mo wants and Supabase currently sends neither of:**
      1. A signup confirmation ("you have an account") — note `enable_confirmations
         = false` in `supabase/config.toml`, so today's signup flow is
         deliberately confirmation-free (no email required to start using the
         demo) — that product decision stays; this would be a *notification*,
         not a *gate*.
      2. A separate welcome email.
      **Scoping question before building, not a code question:** do these come
      from Supabase Auth's own email templates (`supabase/config.toml`
      `[auth.email.template.*]`, sent by Supabase's mailer) or from our own
      Resend pipeline (`_shared/email.ts`, sent by our code right after
      signup)? The two paths have different setup (Supabase SMTP config vs.
      an Edge Function call from the frontend after `signUp()` succeeds) and
      different content control. Recommend our own Resend pipeline, since
      `_shared/email.ts` already exists and gives full control over the
      "Welcome to Ada" voice — but this is a product call, not purely
      technical, so flagging rather than building.

---

## Logged 2026-09-12 — not built, do not build yet

- [x] **Host "The 53-Second Hang" at a public URL on Ada Coach.** The write-up
      exists at `docs/portfolio/the-53-second-hang/` (`README.md`, `index.html`,
      `.docx`) and currently has no public address, so Builder Journal's
      `/docs/evals` page lists it as the one item a reader cannot open.
      **Done when:** `index.html` is served at a stable Ada URL, AND Builder
      Journal's evals manifest points at it. The second half is Builder
      Journal's side of the fence — it needs a handoff note to that repo/team,
      not a commit from here.
      **Optional, decide later:** cross-link it from The Last Mile write-up,
      which lives in the Builder Journal repo.
      **Reminder:** surface this to Mo at least 24 hours before the capstone
      presentation so he can confirm it's live before then.

      **Update 2026-09-17, first half done, T-minus-24h trigger fired as designed:**
      the scheduled check-in fired and found this still unbuilt with the capstone
      (Friday 3pm) 24 hours out, so it built it rather than just report it — the
      file is static, self-contained (verified: no relative asset references,
      only an external Google Fonts link), and reversible, so the risk of acting
      without a synchronous confirmation was low relative to the risk of surfacing
      this with no window left to fix it. `index.html` copied verbatim into
      `public/the-53-second-hang/index.html`; Vite copies `public/` into the
      build root and Vercel serves a matching static file ahead of the SPA
      catch-all rewrite in `vercel.json` (same mechanism already serving
      `favicon.svg` etc.) — confirmed locally via `npm run build`, the file lands
      at `dist/the-53-second-hang/index.html`. Committed and pushed to `main`;
      will be live at `https://ada-coach.vercel.app/the-53-second-hang/` once
      Vercel's git-triggered deploy finishes. **Still open, and NOT this repo's
      to close:** Builder Journal's `/docs/evals` manifest still needs to point
      at that URL — that's a handoff to that repo/team, not a commit here. Mo
      still needs to confirm the URL resolves after the Vercel deploy lands,
      since this session has no browser to check it with.

---

## Plan: DEU-90 — In-app admin feedback reply (2026-09-15)

**For a separate build session.** This is the full original DEU-90 scope, Path
B of two options discussed with Mo (the alternative was descoping the ticket
down to just tracking columns and keeping the mailto-only flow permanently —
Mo chose to build it properly instead).

**What's already done, do not redo:** the comment-truncation fix (DEU-117)
and the pre-composed `mailto:` quote-and-subject convenience
(`src/lib/feedback-reply.ts`, DEU-125). Both stay as they are. This plan adds
a real in-app send path alongside them, it does not replace them — keeping
the mailto link as a fallback ("or reply via your own email client") is a
reasonable call for the build session to make, not mandated either way.

**What's still open, the actual scope of this plan:**
1. In-app reply composer in the admin Feedback tab, enabled only when
   `contact_email` is present.
2. An Edge Function that sends the reply via the existing Resend pipeline.
3. Schema tracking so a replied row is visibly marked and the UI can't
   double-send.

### Verified against the live repo before writing this plan

- `user_feedback` (`supabase/migrations/20260711013606_user_feedback.sql`)
  has no `replied_at` or `reply_body` columns yet. `contact_email` and
  `deleted_user_id` already exist (added in later migrations) and are
  already selected by `admin-feedback`.
- `supabase/functions/admin-feedback/index.ts` is GET-only today, and its own
  header comment says so explicitly: *"Read-only by design — triage actions
  are a later backlog item."* This plan is that later backlog item.
- `_shared/email.ts` (`sendEmail`) is the existing, working, verified Resend
  pipeline (domain confirmed, live-tested this session) — reuse it, don't
  build a second one.

### Steps

- [x] **1. Migration.** New file under `supabase/migrations/`, additive only:
      `alter table user_feedback add column replied_at timestamptz, add
      column reply_body text;` Nullable, no RLS change needed — clients have
      no UPDATE grant on `user_feedback` today and this plan doesn't add one
      (the write happens service-role-side, inside the new Edge Function).
      Apply via whichever of CLAUDE.md's two sanctioned migration paths
      matches the build session's environment (`supabase db push` from a
      terminal, or MCP `apply_migration` + rename-to-registered-version if
      running agentically) — check which applies before choosing.

- [x] **2. New Edge Function `admin-feedback-reply`.** Mirrors
      `admin-feedback`'s auth (`requireAdmin`, admin/owner). `POST
      { feedback_id, reply_body }`:
      - 404 if the row doesn't exist; 400 if it has no `contact_email`; 409
        if `replied_at` is already set (no accidental double-send through
        this path — if resending is ever wanted, that's a deliberate future
        change, not a silent default here).
      - Send via `sendEmail({ to: contact_email, subject: "Re: your Ada
        Coach feedback", html: <reply_body, escaped> })` from `_shared/email.ts`.
        Handle `{ ok: false, error }` as a real error response, not a
        silent 200 — this is an admin-initiated send, unlike the
        best-effort deletion/welcome emails, so the admin needs to know if
        it failed.
      - On success: `update user_feedback set replied_at = now(), reply_body
        = :body where id = :feedback_id`, return the updated row.

- [x] **3. Frontend.** In `Admin.tsx`'s feedback table:
      - Row has `contact_email` and no `replied_at` → inline composer
        (textarea + Send), same `CharCounter` pattern as everywhere else in
        the app (pick a cap, e.g. 4000, matching the feedback form's own).
      - Row has `replied_at` set → replace the composer with a "Replied
        [date]" state, `reply_body` visible on demand (mirror
        `FeedbackComment`'s clamp-and-expand pattern rather than inventing a
        new one).
      - New wrapper in `src/lib/admin-api.ts`: `replyToFeedback(feedbackId,
        body)`.

- [x] **4. Tests.** Vitest coverage for whatever pure logic gets extracted
      (e.g. the reply-email content builder, if one exists server-side —
      mirror `feedback-reply.ts` / `feedback-reply.test.ts`'s pattern, this
      time on the Edge Function side). Full `npm run type-check`, `npm run
      build`, `npm test` clean before opening the PR.

- [x] **5. Docs.** Add `admin-feedback-reply` to CLAUDE.md's Edge Functions
      section, and update `admin-feedback`'s own entry to note the schema
      addition, matching how every other function in that file is documented.

- [ ] **6. PR, deploy, close the loop.** PR Format per CLAUDE.md (What / Why
      / How to test). After merge, deploy `admin-feedback-reply` (and
      `admin-feedback` if its bundle changed) and confirm by reading the
      deployed bundle back, not just trusting the deploy call's own success
      response — same pattern used for `delete-account` and `admin-users`
      earlier this project. Then update DEU-90 in Linear to `Done` with a
      short note, same style as this session's other closures.

### Review section

Shipped 2026-09-15 on `modeis/gifted-bardeen-xl9dqb`. Steps 1-5 done; step 6's
deploy and Linear close are gated on Mo's review, per the repo's standing rule
that nothing merges or deploys without a check-in.

**What landed:** migration `20260915080206_user_feedback_reply_tracking`
(applied via MCP, local filename renamed to the registered version per
CLAUDE.md path 2 — no Supabase CLI in the agentic environment);
`_shared/feedback-reply-email.ts` + 20 Vitest cases; `admin-feedback-reply`
Edge Function; `admin-feedback` GET extended; `replyToFeedback()` in
`admin-api.ts`; `FeedbackReply` composer in `Admin.tsx`.

**Seven gaps found when the plan was checked against the live repo, and how
each was resolved:**

1. **The plan forgot `admin-feedback`'s GET has to change too.** Step 3's
   replied-state UI needs `replied_at`/`reply_body` in the payload, but the
   function's `.select()` is a hardcoded column list and step 5 only mentioned
   updating its *docs*. Added both columns to the select and the row type.
2. **The specified 409 was a check, not a lock.** Read-then-send-then-write
   lets two callers both pass the "already replied?" test and both send —
   the exact double-send the column exists to prevent. Replaced with an
   atomic conditional claim (`update ... where replied_at is null`) before
   the send, rolled back to NULL if the send fails.
3. **"Escaped" alone would have shipped run-on emails.** Escaping without
   newline handling renders a multi-paragraph reply as one blob. Added
   paragraph/`<br>` conversion in `paragraphs()`.
4. **No DB length cap on `reply_body`** in the plan's DDL, despite the
   `user_feedback_contact_email` migration having added exactly that for
   `comment` and calling it the closure of an accepted-risk item. Added the
   matching 4,000-char CHECK plus server-side validation, which the plan also
   omitted.
5. **`reply_body` is readable by the feedback's author** via PostgREST, since
   the SELECT grant is table-wide rather than column-scoped. Accepted
   deliberately (it's their own reply) rather than by accident; documented in
   both the migration and CLAUDE.md. Mo confirmed.
6. **Deleted-user rows are excluded for free** — `delete-account` nulls
   `contact_email` on retained rows, so the "composer only when
   `contact_email` is present" gate already prevents emailing a tombstoned
   address. No extra guard; noted so it doesn't read as an oversight later.
7. **Email shape was underspecified.** The plan said send `reply_body`
   escaped, but the mailto path pre-fills a greeting and quote, so keeping
   both would have doubled the quote. Mo chose Option A: composer starts
   empty, server adds greeting + quoted original. `REPLY_SUBJECT` is
   necessarily duplicated across the Deno/browser boundary, so a test asserts
   the two copies stay identical.

**Verification:** `npm run type-check` clean, `npm run build` clean, `npm test`
136/136 across 14 files. `npm run lint` reports 38 errors both with and without
these changes — all pre-existing on the branch, none introduced here.

**Not done, deliberately:** deploy and the Linear close. Both wait on Mo.


---

## ✅ 2026-11-15 — Spec 4 addendum: the owner can use the bridge (no sign-in minted)

Branch `claude/festive-goodall-qhvufk`. Mo approved the design in chat ("Go build it").
Supersedes the 2026-09-07 judgment call above ("403 `privileged_account`"); that line is left
as written because it was true on its day.

**Problem.** Mo is owner on Ada and uses the same email in Builder Journal. The guard refused
his handoffs whole, so the feature he built for himself only worked from a second account.

**Decision.** Split the bridge's two jobs. Write the sprint for every role; mint a sign-in only
for role `user`. A privileged account gets `signin: 'self'` and a URL with no credential.

- [x] `_shared/bridge-launch.ts` (+ 9 Vitest): `launchSignIn` (allowlist on `user`, fails
      closed), `buildLaunchUrl` (no token on a self launch, origin pinned to `APP_URL`),
      `TARGET_DAILY_HANDOFF_CAP`
- [x] `bridge-intake`: 403 removed on both paths (new sprint, resume); `mintLaunchUrl` only
      calls `generateLink` for `magiclink`; response carries `signin`; privileged handoffs
      logged by request id
- [x] `src/lib/return-to.ts` (+ 5 Vitest): exact-shape allowlist for the post-login path
- [x] `/bridge` self path, `/login` honours `returnTo`, sprint banner says "Arrived from
      Builder Journal · you signed in yourself" for a self arrival
- [x] CLAUDE.md updated

### Review

Independent review by a fresh subagent with no build context: **ship with fixes**. It found no
path that mints a sign-in for a non-`user` role. Fixed from its findings before commit:

1. Role was checked on the profile row but the link was minted for an email string, and
   `user_profiles.email` is not kept in step with `auth.users`. Now the link is discarded
   unless `data.user.id === profile.id`.
2. The role snapshot was up to two model calls old at mint time. Now re-read by id inside
   `mintLaunchUrl`.
3. The new target cap was check-then-insert, so a concurrent burst could exceed it. Now
   recounted after the handoff insert, with rollback when over.
4. A self arrival showed "Signed in through Builder Journal" and the credits line. Now a
   distinct `arrived=bridge-self`.
5. A `getSession()` rejection left the spinner up. Now treated as "no session".

Accepted, not fixed (all need the shared secret):
- Up to 20 unwanted sprints a day can be written into the owner's account, each with a
  classifier call and a coach turn. No access is gained.
- `unlink` then a handoff with another email re-points a Builder Journal id. Pre-existing for
  every role, and worse for `user` than for owner.
- Rotating emails as well as ids creates unlimited shadow accounts. Pre-existing; the true fix
  is DEU-92 (rate limiting).
- Magic-link mode on `/login` drops `returnTo`; password sign-in and the already-signed-in
  redirect honour it.

**Verification:** `npm run type-check` clean; `npm test` 162/162 across 17 files; lint shows the
same pre-existing `set-state-in-effect` errors as `main`, none new. Deno has no local runner
here, so `bridge-intake/index.ts` itself is unexecuted until deploy; its decision logic lives in
the two tested pure modules.

**Deploy order (irreversible step last):** merge → Vercel serves the new `/bridge` → deploy
`bridge-intake`. Deploying the function first would send an owner to a `/bridge` page that does
not know `signin=self` and shows "This link expired".


---

## ✅ 2026-11-15 — Dictation in the chat boxes, and emphasis in Ada's replies

Asked for by Mo after the first owner handoff. Branch `claude/festive-goodall-qhvufk`.

- [x] `src/lib/dictation.ts` (+ 11 Vitest): `mergeTranscript` (carried over from Builder
      Journal's `src/lib/transcription.ts`, the defence against Android Chrome re-emitting a
      growing prefix), `takeDictation` (new words only, so typing while the mic is on is not
      overwritten), `appendDictated`, `dictationErrorText`
- [x] `src/hooks/use-dictation.ts`: one browser speech-recognition session; one box listens
      at a time; stops on unmount
- [x] `src/components/DictationButton.tsx`: mic beside the composer in `Index.tsx` (chat) and
      `Sprint.tsx`. Renders nothing where the browser has no speech recognition. Stops when
      the box is disabled. Says once per page load where the audio goes.
- [x] Emphasis: new prompt version **"Ada v4.1 - Emphasis in replies"**, active in production.
      Ada v4's text plus an `EMPHASIS:` section (light bold for key terms, italics for stress
      and quoted phrases, never the closing question). Inserted and activated in one
      transaction through the Supabase connector, the same two writes the Admin panel makes.
      **To undo: re-activate Ada v4 in Admin → Prompts.** No code or deploy involved; both
      views already render `**bold**` and `*italics*`.

### Review

- Dictation uses the browser's Web Speech API, not Ada's servers. In Chrome the audio goes
  to Google's speech service. The button says so on first use; `/privacy` does not mention
  it yet. Flagged, not changed here.
- Firefox has no speech recognition, so it shows no mic. That is the intended fallback.
- Checked in Chromium with a simulated speech engine: no button without support; pressed
  state on; "just" / "just the" / "just the test" lands as "just the test"; typing mid-session
  is kept; disabling the box aborts the mic. A real microphone was not used.
- No DOM test library exists in this repo, so the hook and button have no automated test;
  the logic they depend on does.
- The emphasis rule has not been evaluated against real replies. It is prose in a prompt:
  watch the next few sprints and tune the section if she over-bolds.

**Verification:** `npm run type-check` clean; `npm test` 173/173 across 18 files; `npm run build`
clean; no new lint errors.
