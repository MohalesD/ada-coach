// Problem evidence bar assessor (frame phase).
// One job: read the recent framing conversation and grade the four problem
// checks (who has it, how often, how badly, what they do about it now) as
// unknown / claimed / evidenced. Cheap Haiku call, short structured output.
// Runs only while the sprint is framing; a failure is non-fatal (the prior
// state stands and the turn goes on).

import { callClaude, extractFirstJson } from "./anthropic.ts";
import {
  PROBLEM_CHECKS,
  PROBLEM_CHECK_LABELS,
  type ProblemCheckState,
  type ProblemChecks,
  type ProblemStatus,
  problemSummary,
} from "./loop.ts";

const NOTE_MAX = 160;

const CHECKS_LIST = PROBLEM_CHECKS.map((k) => `- "${k}": ${PROBLEM_CHECK_LABELS[k]}`).join("\n");

const SYSTEM = `You grade how well a product manager has defined a customer problem, for Ada, a customer-discovery coach. You never talk to the PM.

There are four checks:
${CHECKS_LIST}

Grade each one from what the PM has actually said in the conversation:
- "unknown": not addressed yet.
- "claimed": the PM asserted something, but only in general terms ("lots of people", "all the time", "it's really painful", "they use spreadsheets I think").
- "evidenced": the PM named something specific and observed: a particular customer or segment they've talked to, a concrete frequency they saw, a real cost or consequence, a workaround they watched someone use.

Be strict. Confident wording is not evidence. Ada's own questions and suggestions are never evidence; only what the PM said counts.

For each check give a short note (max 20 words) paraphrasing what the PM said, or null when unknown.

Respond with ONLY a JSON object, no prose:
{"who": {"status": "unknown"|"claimed"|"evidenced", "note": string|null}, "frequency": {...}, "severity": {...}, "workaround": {...}}`;

const STATUSES: ReadonlySet<string> = new Set(["unknown", "claimed", "evidenced"]);

// Strict validation of the model's output. Returns null when malformed.
export function validateProblemChecks(parsed: unknown): ProblemChecks | null {
  if (typeof parsed !== "object" || parsed === null) return null;
  const obj = parsed as Record<string, unknown>;
  const out: Partial<ProblemChecks> = {};
  for (const key of PROBLEM_CHECKS) {
    const raw = obj[key];
    if (typeof raw !== "object" || raw === null) return null;
    const { status, note } = raw as Record<string, unknown>;
    if (typeof status !== "string" || !STATUSES.has(status)) return null;
    const cleanNote =
      typeof note === "string" && note.trim() ? note.trim().slice(0, NOTE_MAX) : null;
    const state: ProblemCheckState = {
      status: status as ProblemStatus,
      note: status === "unknown" ? null : cleanNote,
    };
    out[key] = state;
  }
  return out as ProblemChecks;
}

export interface ProblemAssessment {
  checks: ProblemChecks;
  inputTokens: number | null;
  outputTokens: number | null;
}

export async function assessProblemChecks(opts: {
  apiKey: string;
  model: string;
  prior: ProblemChecks | undefined;
  transcript: string; // recent PM/Ada turns, oldest first
}): Promise<ProblemAssessment> {
  const result = await callClaude({
    apiKey: opts.apiKey,
    model: opts.model,
    system: SYSTEM,
    messages: [
      {
        role: "user",
        content: `Previous grading (for reference; re-grade from the conversation): ${problemSummary(opts.prior)}\n\nConversation:\n${opts.transcript}`,
      },
    ],
    maxTokens: 400,
  });
  const checks = validateProblemChecks(extractFirstJson(result.text));
  if (!checks) {
    console.error("problem checks malformed output:", result.text);
    throw new Error("Problem checks returned malformed output");
  }
  return { checks, inputTokens: result.inputTokens, outputTokens: result.outputTokens };
}
