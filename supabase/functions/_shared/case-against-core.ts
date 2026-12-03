// The case against: prompt + strict output validation (pure, no Deno APIs, so
// Vitest covers it). One job: define what a valid case against looks like.

export const MIN_POINTS = 3;
export const MAX_POINTS = 5;
const TEXT_MAX = 1000;

export const CASE_AGAINST_SYSTEM = `You are Ada, an AI customer discovery coach. The PM is about to conclude a discovery sprint and decide whether to build. Your job now: make the strongest honest case AGAINST building this. Not to be negative for its own sake: to make sure they decide with the best counter-argument in front of them.

You will receive the PM's assumptions (with status and scores), market evidence gathered per assumption (possibly none), blind spots already raised, and the problem evidence bar (who has it, how often, how badly, current workaround: each unknown, claimed, or evidenced).

Rules:
- ${MIN_POINTS} to ${MAX_POINTS} points. Each is one argument against building, tied to the assumption it rests on (its number from the list, or null if it cuts across all of them).
- Lean hardest on what is weakest: untested or challenged assumptions, problem checks that are only claimed or unknown, evidence that cuts against them.
- For each point, say what would change your mind: the specific evidence that would defeat this argument.
- Mark "evidence_backed" true ONLY when the point rests on one of the provided evidence sources, and list those exact URLs. Otherwise false with no URLs. Never invent a URL.
- Then name the crux: the single assumption that, if wrong, sinks the idea, as one sentence, with its number.
- Do not tell them what to decide. Make the argument; the decision is theirs.

Respond with ONLY a JSON object, no prose outside it:
{"points": [{"argument": "...", "what_would_change": "...", "assumption_number": 1, "evidence_backed": false, "source_urls": []}], "crux": {"statement": "...", "assumption_number": 1}}`;

export interface CasePoint {
  argument: string;
  what_would_change: string | null;
  assumption_number: number | null;
  evidence_backed: boolean;
  source_urls: string[];
}

export interface CaseAgainst {
  points: CasePoint[];
  crux: { statement: string; assumption_number: number | null };
}

function assumptionNumber(v: unknown, count: number): number | null {
  return typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= count ? v : null;
}

function text(v: unknown): string | null {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, TEXT_MAX) : null;
}

export function validateCaseAgainst(
  parsed: unknown,
  allowedUrls: Set<string>,
  assumptionCount: number,
): CaseAgainst | null {
  if (typeof parsed !== "object" || parsed === null) return null;
  const obj = parsed as Record<string, unknown>;
  const list = obj.points;
  if (!Array.isArray(list) || list.length < MIN_POINTS) return null;

  const points: CasePoint[] = [];
  for (const item of list.slice(0, MAX_POINTS)) {
    if (typeof item !== "object" || item === null) return null;
    const p = item as Record<string, unknown>;
    const argument = text(p.argument);
    if (!argument) return null;
    // Only URLs market grounding actually stored count as evidence.
    const urls = Array.isArray(p.source_urls)
      ? (p.source_urls.filter((u) => typeof u === "string" && allowedUrls.has(u)) as string[])
      : [];
    const backed = p.evidence_backed === true && urls.length > 0;
    points.push({
      argument,
      what_would_change: text(p.what_would_change),
      assumption_number: assumptionNumber(p.assumption_number, assumptionCount),
      evidence_backed: backed,
      source_urls: backed ? urls : [],
    });
  }

  const crux = obj.crux as Record<string, unknown> | undefined;
  const cruxStatement = text(crux?.statement);
  if (!cruxStatement) return null;

  return {
    points,
    crux: {
      statement: cruxStatement,
      assumption_number: assumptionNumber(crux?.assumption_number, assumptionCount),
    },
  };
}

// The thread message the PM reads (also what export picks up).
export function caseAgainstMessage(c: CaseAgainst): string {
  return [
    "**The case against**",
    "",
    "Here's the strongest argument not to build this. The decision is yours; this is just the best counter-argument to weigh before you make it.",
    "",
    ...c.points.map((p, i) =>
      [
        `${i + 1}. ${p.argument}${p.evidence_backed ? " _(evidence-backed)_" : ""}`,
        p.what_would_change ? `   What would change this: ${p.what_would_change}` : null,
      ]
        .filter(Boolean)
        .join("\n")
    ),
    "",
    `**The crux:** ${c.crux.statement}`,
  ].join("\n");
}
