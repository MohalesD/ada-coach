# Ada Coach Backlog v1

Reconciled 2026-07-05. This is the single running list. If another
backlog file exists in the repo, treat this one as authoritative and
retire the other, don't maintain two.

---

## Blocking, do before anything else merges

- [ ] **Supabase redirect allowlist**: replace with exactly
  `http://localhost:5175/**` and `https://ada-coach.vercel.app/**`
  (Dashboard, Authentication, URL Configuration).
- [ ] **Supabase email-sending quota**: confirm Resend, not Supabase's
  built-in sender, handles password recovery emails specifically. This
  is what's currently blocking real end-to-end testing.
- [ ] **Run one real password reset, click-through, end to end**, by a
  human, not automatable by design (the AI's own safety layer correctly
  refuses to script this).
- [ ] **Run 5's one remaining unverified Must-Have**: a real, live
  competitive-intelligence run (identify, confirm, profile, gap), now
  that Anthropic API credits are funded. Steps are in
  `docs/logs/build-log-run5.md` section 5.
- [ ] Determine actual branch state (`git status`, `git log`, `git
  branch`) before merging Run 5 or the password fix; don't assume which
  branch holds what.

---

## Architecture decision needed before writing any more PRD (one fork, three requests)

These three requests are the same underlying decision, not three
separate features. Decide once, in a real Plan Mode session with Opus,
before scoping any of them individually:

- [ ] **Agent-loop redesign** of the discovery coaching flow (ask,
  answer, decide next step, repeat until criteria met, instead of a
  fixed script). Rajesh's original suggestion, still unbuilt.
- [ ] **User-selectable framework library** (let a PM choose MoSCoW,
  RICE, or others instead of Ada always defaulting to the Mom Test),
  with a lightweight teaching area for PMs unfamiliar with a framework.
  No quizzes, no full EdTech buildout, just enough to understand when
  and how to use one. Full EdTech layer is icebox, not now.
- [ ] **Multi-persona / personality layer** (a "Soul MD," selectable
  tone and behavior, possibly multiple named coaches beyond Ada, a
  red-team or contrarian voice a PM can invite into a session on
  demand). This is the same "does Ada become a multi-agent platform or
  stay one scoped coach" question as the agent-loop redesign, just
  wearing different clothes. Resolve the identity question once.

---

## Ready for a Fable run, if tokens allow before July 7

- [ ] Promote the Portfolio track to a top-level tab (alongside
  Discovery), not buried inside the router flow. Reflects its real
  strategic weight as a beachhead market, not a fallback path.
- [ ] Grammar pass on router copy ("Aspiring PMs welcome. Skip anytime."
  as two sentences, not one comma-joined line; check the rest of the
  router screen for the same issue).
- [ ] "Save for later" queue or backlog sidebar, letting a user park
  options, questions, or planned artifacts instead of losing them
  mid-session.
- [ ] Branding on shared/downloaded artifacts: "Coached by Ada" (not
  "Created by Ada," preserves the PM's ownership of the work), footer
  logo on PDF, DOCX, and Markdown exports, domain included on share
  links.
- [ ] Referral credit mechanic: extra usage credit for a successful
  referral. Must gate on the referred person completing a real action
  (account creation plus one finished session), not just a link click,
  or it's trivially gameable by self-referral.
- [ ] RAG scaffolding only (retrieval debug view showing chunks and
  similarity scores, extending the existing eval harness, a short
  architecture doc). The actual RAG redesign logic stays Mo's own
  learning lane, not delegated to Fable.

---

## Sonnet follow-ups (mechanical, apply an existing pattern; no Fable needed)

Small, low-ambiguity technical follow-ups from the agent-loop frontend +
production-401 work (2026-07-06). Each applies a known pattern, not a design
call.

- [ ] Replace the fixed 2-origin CORS allowlist (`ALLOWED_ORIGINS`) with a
  pattern match that trusts any `*.vercel.app` preview URL for this project,
  so preview branches don't need manual allowlisting. Scope: the `corsHeaders`
  check in `supabase/functions/_shared/auth.ts`; keep the exact-match
  localhost + prod origins and add a wildcard only for this project's Vercel
  preview subdomain (`https://ada-coach-*.vercel.app`). Distinct from the
  "Supabase redirect allowlist" blocking item above — that's the Auth URL
  config in the Dashboard; this is the Edge Function CORS secret.
- [ ] Add the same `isEdgeAuthError` / `recoverSession` 401-retry wrapper
  (from `src/lib/discovery-api.ts`'s `invoke()`, commit `3df42f2`; helper in
  `src/lib/session-recovery.ts`) to `portfolio-api.ts` and `admin-api.ts`, so
  an expired session on the portfolio and admin surfaces refreshes-and-retries
  or bounces to `/login` instead of a generic error. Frontend only; the helper
  already exists.

---

## Hypothesis-stage, needs validation before it's a real feature

- [ ] **Product discovery and product development coaching expansion.**
  The portfolio track earned its spot from firsthand, repeated evidence
  (the same question asked by real aspiring PMs across multiple live
  sessions). This does not have that evidence yet; it's an extrapolation
  from the portfolio pattern, not a validated gap. Before this becomes a
  PRD line: watch for the same real pattern specifically around product
  discovery and development in the Maven Lightning sessions.

---

## Password hardening, triaged 2026-07-05 from Mo's standard Lovable prompt

Bundled into the active `fix/password-reset-flow` branch (cheap, same
files already open, directly relevant):
- [x] Eye-icon reveal toggle: autoCapitalize/autoCorrect/spellCheck off,
  correct autoComplete hints, toggle is tabIndex=-1 and ARIA-labeled,
  paste deliberately allowed (NIST SP 800-63B).
- [x] Auto-hide the revealed password after 10 seconds.
- [x] Caps Lock warning indicator on password fields.
- [x] Password strength meter (zxcvbn or lightweight equivalent) on
  signup and reset, color-coded, with inline tips.

Check first, may already be a dashboard toggle, not a build task:
- [ ] HaveIBeenPwned breach checking. Supabase Auth has a built-in
  leaked-password-protection setting; check Authentication settings
  before asking anyone to build this from scratch.

Deferred, with the specific reason for each:
- [ ] Email notification on password change: blocked on the Resend
  domain fix (tomorrow), no point building before that pipeline works.
- [ ] "Sign out of all other sessions" button.
- [ ] Last-sign-in and active-session-count display in Settings.
- [ ] Rate-limit/lockout indicator with a friendly cooldown countdown.
- [ ] TOTP (Time-based One-Time Password) two-factor authentication with
  QR enrollment. Real standalone feature, own scoped session, not a
  bundle-in. Note: appears twice in Mo's own source prompt, once main,
  once "optional," pick one home before scoping.
- [ ] (Optional, per Mo) Security audit log table (sign-ins, password
  changes, session revocations) with a Settings viewer.

## Deferred past July 7, Sonnet/Opus or by hand, no Fable needed

- [ ] Visible requirement hints on password fields (missing characters,
  capital letters, etc.), separate from the strength meter above.
- [ ] First-time-user onboarding walkthrough and guided tooltips.
- [ ] Full email domain authentication (SPF, DKIM, DMARC records) and
  branded email templates, replacing the generic Resend default sender.
- [ ] Favicon (missing, two-minute fix, just needs doing).
- [ ] npm dependency audit (known lodash vulnerability).
- [ ] Migration bookkeeping cleanup (local files and Supabase's tracking
  table disagree about which migrations were "officially" applied; a
  record-keeping mismatch, not a functional bug).
- [ ] Linear workspace setup (separate chat, per Mo).
- [ ] RAG Debug admin tab: test-message textarea is too small for
  realistic input length, needs a larger default height or
  auto-grow.

---

## Needs real content and judgment, not a build task

- [ ] Privacy policy (must accurately describe actual data handling,
  including the document-retention decision below; a generated policy
  that doesn't match reality is worse than none).
- [ ] Terms of use.
- [ ] A "how to get the most out of Ada" guidebook.
- [ ] Landing page (doesn't exist yet).
- [ ] Pilot-program disclosure banner and a live feedback form, both
  needed before the first friend or outside tester logs in, per the
  standing rule that a friend testing the app is still a real external
  user.

---

## Intel engine — direction decided 2026-09-12, sprint scoping pending

Full analysis, cost model, risk register, product-brief draft, and open
decisions D-3 through D-6 in
`docs/analysis/2026-09-12-tavily-and-agent-architecture.md` (also .docx
and branded .html for sharing). Decision D-1: hybrid, not swap — keep
Anthropic `web_search` for open-ended research, add Tavily Extract for
targeted URL reads. Linear issue not yet created (no Linear connector in
the authoring session); create it when reordering the backlog.

- [ ] **Tavily Extract spike for `competitor-profile`** (capstone lane).
  Feature-flagged via `app_settings`, `TAVILY_API_KEY` secret,
  `_shared/tavily.ts` wrapper, extracts fenced as untrusted data,
  spend traced, counted against `intel_search_budget`. Blocked on
  decisions D-3 (how non-LLM spend lands in `model_usage`) and D-4
  (candidate-URL allowlist). Phase 1 is Extract only — no Crawl/Map/
  Research endpoints, no search swap.
- [ ] **A/B eval: hybrid vs current profiles** (capstone centerpiece).
  Groundedness, confidence-label distribution, field coverage, p95
  latency, cost per profile from `model_usage` traces; include one
  planted prompt-injection page. Extends the RAG eval harness pattern.
- [ ] **Self-correction retry on malformed model JSON**
  (`assumption-mapping` first): one bounded re-attempt with the
  validation error fed back; retry success rate as an eval metric.
- [ ] **Prompt caching on stable system prompts** (chat/coach raw-fetch
  calls) — token-management quick win, measurable in `model_usage`.
- [ ] **DECIDE (D-6): coach/research agent split** — async research
  agent as the L3 autonomy architecture; scheduled re-grounding of
  prioritized assumptions rides on it. Beyond capstone unless time
  allows.

---

## Portfolio track, billing and personality (added 2026-12-03)

Decisions behind these are D-012 to D-018 in `docs/mega-sprint-2/memory.md`;
build checklists are in `tasks/todo.md` under "Portfolio track rework".

Built now, or next in line:
- [x] **Portfolio Phase 0** (PR 36, deployed): per-project threads, a clean
  opener that confirms the pick, "N of M sections", credits on portfolio
  calls, app header, sidebar opens the workspace.
- [ ] **Billing: first Discovery Sprint free, then Ada's messages charge.**
  Sprint coaching turns (`discovery-turn`) charge nothing today. Tier 1
  (credits ledger). Proposed thread: "Charge credits after the free sprint".
- [ ] **Phase 1: "Turn this into a portfolio item"** button at the end of a
  completed sprint, optional, well designed. Proposed thread: "Add sprint to
  portfolio handoff".
- [ ] **Phase 2: build package.** PRD, spec sheet or both (Ada explains the
  difference), prototype spec, product brief, prompt library, directory
  structure, CLAUDE.md starter, Mermaid diagrams, repo-starter .zip.
  Blocked on Mo's examples.

Later:
- [ ] Helper tips: dismissible nudges from Ada, not tooltips.
- [ ] Side panel: Ada works in parallel beside the main chat (rapid
  discovery questions for your network), saved to return to.
- [ ] Persistent chat-history rail on every surface; optional focus mode.
- [ ] Idea management: archive, shortlist or finalist (the gap-filler
  thread's "saved-ideas tray"), generate more with a steering box, step back
  to the list after choosing (drop the 409 `already_chosen` lock); optional
  intake questions.
- [ ] Gap-filler idea and "Dig into this" interview per idea, target role
  from pasted job descriptions. Proposed by the gap-filler thread; nothing
  is built until a Wizard of Oz mockup test passes. Dig-in credit rule rides
  on the billing decision.
- [ ] Rename "Ada's read on me" as the background Ada works from; make the
  profile digest reliable.
- [ ] Portfolio telemetry: thumbs, prompt tags, session summary, funnel events.
- [ ] Fourth portfolio option, "Discover customers first" (deferred).
- [ ] UX pass: progressive disclosure, graceful degradation, undo.
- [ ] **Personality pass**, starting with a warm Builder Journal arrival: a
  hand-wave animation on Ada's first message and warmer copy. Proposed
  thread: "Give Ada a warmer personality".

---

## Open product decisions, not code tasks

- [x] **DECIDE: RAG similarity threshold.** Decided 2026-07-10: shipped
  at 0.45 (between the 12/15-retrieval 0.35 and the near-silent 1/15
  0.60), and the `ARM B EVAL: RAG DISABLED` gate in
  `supabase/functions/chat/index.ts` was removed — Arm A (RAG on) is
  now live in production, ending the Arm A/B eval. See
  `docs/qa/2026-07-10-rag-arm-b-gate-removed.md`.
- [ ] **Document retention claim, pick one and state it precisely.**
  Current real behavior: uploaded documents are session-scoped and
  purged when the conversation ends, genuinely no persistence. A
  proposed addition (keeping a summary of what was learned from a
  document even after the file itself is deleted) is still a form of
  retention. Decide which claim is actually true before it ships:
  "we never keep anything from your documents" and "we don't keep the
  files but we do remember key facts" are both honest claims,
  separately. Can't say both.
- [ ] Freemium and pricing structure. Partly decided 2026-12-03 (D-017):
  the first Discovery Sprint is free, then Ada's messages cost credits.
  Paid plans are still open. Early ideas on the table: a
  capped free tier with a preview-then-paywall pattern for
  search-heavy features specifically (the most expensive call type per
  the Run 5 cost data), and near-break-even entry pricing with a small
  margin (5 to 10 percent) to start. Revisit once real per-user cost
  data exists from actual usage, not just test runs.
- [ ] Download format options: PDF, DOCX, Markdown, each carrying the
  "Coached by Ada" branding (acknowledged that Markdown and DOCX
  branding can be stripped by the user; shared links cannot have it
  removed).

---

## Removed, not deferred

- Cohort dashboard. The cohort/instructor model no longer applies to
  Ada; there's no coach or instructor role left to build it for.

## Post-demo, cosmetic

- [ ] Consider whether precise book-title citation on RAG-hit
  responses (vs. generic voice on RAG-miss) creates a detectable
  style tell across questions. Not a literal authenticity breach,
  current system-prompt rule explicitly allows author/book
  references as recommendations. Revisit only if it becomes a real
  signal in practice, not preemptively.
