# Mega Sprint 2 — Decisions Ledger (memory.md)

Append-only. One entry per decision, dated, with who made it. This file is the
canon for the Claude Code orchestrator session; the chat advisor owns cohort
requirements and assignment framing, and Mo relays between the two. Anything
here is settled and not to be re-litigated by a later session without a new
dated entry that supersedes it.

Related: `sprint-1.md` (the working plan for the first sprint of this mega
sprint), `tasks/todo.md` (checkable build items), `docs/backlog/ada-coach-backlog-v1.md`
(running backlog), Linear project **Ada Coach** (status of record).

---

## 2026-09-19 — Session 1 (planning intake)

**D-001. Operating model for this mega sprint.** (Mo)
Two advisors. Claude Code (Fable 5.1, this session) is the technical
orchestrator: repo access, long runs, sub-agents, `/goal` builds, architecture.
The Claude chat advisor holds Mo's history, cohort context, and assignment
requirements, and sends back targeted refinements. Mo is the relay. Neither
advisor instructs the other directly.

**D-002. Deadlines are the chat advisor's territory, not this session's.** (Mo)
The AI Engineering / AI Evals cohort presentation is 2026-09-25. This session
builds to internal, effort-based deadlines and does not cut scaffolding to hit
the cohort date. What lands by the 25th is the advisor's call; what gets built
is this session's. Estimates are given in AI-assisted build time (Fable plus
sub-agents), not human-developer time.

**D-003. Playbooks stay out of the repo.** (Mo)
Mo's personal playbooks (agentic engineering v8, Fable 5 build v4, Opus 5 v1.1,
code review & verification v1, responsive guidelines v1, design-and-voice v3,
locality-first design philosophy) live in Google Drive under
`~Build-Projects/006_Ada Customer Discovery Coach/Playbooks` and are read each
session through the Drive connector. Repo docs may name them and cite them.
Their text never lands in the repo. Anything derived from them that dictates
the build (rules, CI checks, repo skills, PRDs, QA docs, changelog) belongs in
the repo. Reason: they are diary-style "how I think" notes, noisy in a repo
and not for a future engineer's eyes; the repo's own rules and results speak
for themselves.

**D-004. Drive write policy.** (Mo)
Never edit a Drive playbook in place. Any optimization produces a new version
file (v+1) so revision history is preserved. Build-specific artifacts stay in
the repo and in artifacts, not Drive.

**D-005. Documentation lives in the repo, mirrored to Linear and Notion.** (Mo)
This ledger (`memory.md`) holds decisions only. `sprint-N.md` files hold the
working plan, status, and review for each sprint. PRDs, QA docs, changelog,
and rules stay in their existing homes under `docs/`. Linear and Notion are
synced from the repo as the build proceeds (via the pm-sync reconcile flow,
never written blind).

**D-006. Sprint order.** (Mo)
1. Polish the Portfolio Project feature (Run 4 build, July 2026), reconnecting
   it to the rest of the app.
2. Build the automated trust / safety / security / eval run architecture as a
   repeatable pattern, with the playbooks as the seed.
3. Apply lessons learned to build the Capstone twin feature (helping a cohort
   member choose a capstone project in week 1-2; sits beside the portfolio
   route as a second route into a portfolio).
Cross-cutting: a product-discovery decision on how these features are
displayed, marketed, and accessed in-app.

**D-007. Discovery/marketing split (working assumption, not yet confirmed).** (orchestrator)
Chat advisor owns user-facing framing and positioning against cohort
requirements. This session owns the in-app surface: entry points, `/start`
router, sidebar and header placement, empty states. Mo said "we'll see how
that plays out"; treat as default until overridden.

**D-008. Coordinator-plus-subagents architecture is pending.** (Mo)
The agentic redesign of the portfolio coach (coordinator agent + sub-agents)
is being constructed with the chat advisor and is not available yet. The
polish sprint proceeds without it. Constraint on the polish: leave seams open
(see sprint-1.md, "Architecture readiness") so the later agentic rebuild does
not have to undo polish work on `portfolio-coach` and the router.

**D-009. Scope of "telemetry disconnect" for the portfolio feature.** (Mo + orchestrator, verified against code)
Confirmed by reading the code on 2026-09-19:
- Model spend IS recorded: all five portfolio call types write `model_usage`
  and appear in the admin Spend tab. Not a gap.
- The portfolio coach DOES write to the shared `conversations`/`messages`
  engine (`portfolio_profiles.conversation_id`, one conversation titled
  "Portfolio Coaching" per profile). The engine is shared; the surfaces are not.
- Gaps: no thumbs feedback on portfolio turns; assistant rows are not tagged
  with `coaching_prompt_id`, so `admin-insights` per-prompt analytics exclude
  them; no `kind='summary'` row and no session summary; no credit check or
  decrement on any portfolio call; the "Portfolio Coaching" conversation shows
  in the sidebar and opens in the generic chat UI, not the workspace; no
  client-side analytics anywhere in the app (see D-010).
- RAG eval harness is out of scope for portfolio (no retrieval there).

**D-010. "Client-side analytics" defined.** (orchestrator)
Browser-side event tracking: page views, funnel events (resume saved, ideas
generated, idea chosen, artifact type chosen, first section drafted, plan
generated, shared), drop-off points, and UI errors, sent to an analytics store
(Vercel Analytics, PostHog, or a Supabase `events` table). The app has none.
All current telemetry is server-side (`model_usage`, `messages.feedback`,
`user_feedback`). The blank-page and "what do I do now" problems in the
walkthrough are exactly what a funnel would have surfaced.

**D-011. Process doctrine for this mega sprint, adopted from the playbooks.** (orchestrator, per Mo's D-003)
- Two-tier process: a named protected core gets full rigor (red-first tests,
  fresh-session independent review, QA doc); everything else is built in one
  session and gated by typecheck + tests + build + Vercel preview + Mo's
  walkthrough. The Tier 1 list for Ada is proposed in `sprint-1.md` §3 and
  becomes canon here once Mo confirms it.
- Three-tier verification: machine gates, Playwright pre-human pass, Mo's
  batched walkthrough. A QA "pass" is never recorded while a named criterion
  is unverified; record pending or failed.
- Decisions document before any long run (this file). Review findings are
  logged in a ledger per sprint file. Deferred acceptance gaps ship as
  expected-fail tests, not silence.
- Judgment-heavy UI work goes through Plan Mode with a mockup before any
  `/goal`; `/goal` is reserved for mechanically checkable finish lines.
- Accretive files (this ledger, sprint files, logs) are append-only. No agent
  is ever told to overwrite one.

---

## 2026-12-03: Portfolio feedback after PR 36 and PR 37 (Mo)

Source: Mo's message in the Ada Coach project thread "Fold portfolio feedback
into Ada backlog", quoting his last build prompt, the wrap-up of PR 37, and
his Builder Journal build-log notes of Sep 11 to 12. Working items for each
decision are in `tasks/todo.md` under "Portfolio track rework".

**D-012. The portfolio track is not a customer discovery path.** (Mo)
It serves "I'm in a cohort, or I need a portfolio piece: help me pick or come
up with an idea, then I build." Someone in a cohort may have no time to
interview customers. A Discovery Sprint is never a prerequisite. Supersedes
the earlier framing that the build package is only earned after discovery
work.

**D-013. A sprint can hand off to the portfolio track, optionally.** (Mo)
At the end of a completed sprint, a well-designed button offers "Turn this
into a portfolio item" and opens the portfolio track seeded from the sprint.
Aesthetics are part of the requirement, not polish for later.

**D-014. Depth is offered, never forced.** (Mo)
Two new feature ideas carry this: (a) helper tips, unsolicited and
dismissible nudges from Ada (for example "ask one to three people in your
network whether they feel the pain"), distinct from tooltips; (b) a side
panel where Ada works in parallel with the main chat, such as drafting three
to five quick questions to ask someone in your network, saved to come back
to. Any step can be skipped; whatever was done is saved and Ada can keep
refining it later. Reason: even diligent people drop off when every step is
mandatory.

**D-015. Portfolio outputs and the spec sheet.** (Mo)
Outputs are PRD, prototype spec and product brief. A spec sheet is offered as
an alternative to the PRD, or alongside it. As a coach, Ada explains
spec-based versus PRD-based development in vibe coding and agentic
engineering, and the PM picks. This is new code (no spec sheet exists today).

**D-016. Phase 0 first.** (Mo)
Mo approved all four proposals from the 2026-12-03 portfolio review and said
to start with Phase 0. Phase 0 shipped as PR 36 and its functions are
deployed (version 10, checked 2026-12-03). It covers most of `sprint-1.md`
Pass A1, A4, B1, B2, B3 (header only), B5 and B6; see the status note at the
top of `sprint-1.md`.

**D-017. Credits: first Discovery Sprint free, then Ada's messages charge.** (Mo)
The first sprint costs nothing. After it, Ada's messages cost credits, in
later sprints and in all portfolio work. Today sprint coaching turns are
free and that is a cost risk. Answers `sprint-1.md` §7 Q2 for portfolio (one
credit per idea batch, coaching turn and plan, already live) and settles the
onboarding-incentive question: the incentive is the free first sprint, and
it has to be said in the product.

**D-018. Ada needs a personality pass.** (Mo)
"No soul or personality" was a real complaint. First concrete piece: a warm
arrival for Builder Journal handoffs, with a hand-wave animation on Ada's
first message and warmer copy ("I'm glad you found me", "Let's work
together", a hopeful sign-off).

**Still waiting on Mo:** examples of a PRD, a prompt library, a directory
structure and a CLAUDE.md for the Phase 2 build package.
