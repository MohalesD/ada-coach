// Portfolio artifact outlines (Phase 0).
// Pure data + logic, no Deno APIs (Vitest exercises it directly). One job:
// define the fixed section outline for each artifact type and derive what
// the UI and coach need from it (opener, progress, next section).
//
// A fixed outline replaces model-picked section keys, so the draft panel can
// say "2 of 7 sections" and the coach always knows what comes next.

export type ArtifactType = "prd" | "brief" | "prototype_spec";

export interface OutlineSection {
  key: string;
  title: string;
  question: string; // Ada's opening question for this section
}

export const ARTIFACT_LABELS: Record<ArtifactType, string> = {
  prd: "PRD",
  brief: "product brief",
  prototype_spec: "prototype spec",
};

export const OUTLINES: Record<ArtifactType, OutlineSection[]> = {
  prd: [
    { key: "problem", title: "Problem statement", question: "In one or two sentences, what problem does this solve, and for whom does it hurt most?" },
    { key: "user", title: "Target user and job to be done", question: "Who is the user, and what job are they trying to get done when they reach for this?" },
    { key: "goals", title: "Goals and success metrics", question: "If this worked, what would change for the user, and how would you measure it?" },
    { key: "solution", title: "Solution overview", question: "At a high level, what does the product do to solve the problem?" },
    { key: "ai_native", title: "AI-native features", question: "Where does AI concretely show up, and what could it do that a non-AI version couldn't?" },
    { key: "requirements", title: "Requirements and user stories", question: "What are the three or four things the first version must do?" },
    { key: "risks", title: "Risks and open questions", question: "What's the riskiest thing you're assuming, and what would prove it wrong?" },
  ],
  brief: [
    { key: "context", title: "Context", question: "What's happening in the market or with users that makes this worth looking at now?" },
    { key: "problem", title: "The problem", question: "What problem are you solving, and who has it?" },
    { key: "opportunity", title: "Opportunity and AI angle", question: "Why is this an opportunity, and where does AI change what's possible?" },
    { key: "direction", title: "Proposed direction", question: "What direction would you take, and what would you deliberately not do?" },
    { key: "success", title: "Success measures", question: "How would you know, six months in, that this was the right bet?" },
    { key: "next_steps", title: "Next steps", question: "What are the first two or three things you'd do to move this forward?" },
  ],
  prototype_spec: [
    { key: "concept", title: "Concept", question: "In a sentence or two, what is the prototype and who is it for?" },
    { key: "flows", title: "Primary user flows", question: "Walk me through the main thing a user does, start to finish." },
    { key: "screens", title: "Key screens and surfaces", question: "Which screens or surfaces does that flow need?" },
    { key: "ai_patterns", title: "AI interaction patterns", question: "Where does AI show up in the experience, and how does the user feel it?" },
    { key: "data_model", title: "Data and model needs", question: "What data does this need, and which model work does it lean on?" },
    { key: "build_plan", title: "Prototype build plan", question: "What's the smallest version you could build to show it working?" },
  ],
};

export function isArtifactType(v: unknown): v is ArtifactType {
  return v === "prd" || v === "brief" || v === "prototype_spec";
}

export function outlineFor(type: ArtifactType): OutlineSection[] {
  return OUTLINES[type];
}

interface DraftedSection {
  key: string;
}

// Outline sections not yet drafted, in order.
export function remainingSections(
  outline: OutlineSection[],
  drafted: DraftedSection[],
): OutlineSection[] {
  const done = new Set(drafted.map((s) => s.key));
  return outline.filter((s) => !done.has(s.key));
}

export function outlineProgress(
  outline: OutlineSection[],
  drafted: DraftedSection[],
): { done: number; total: number; next: OutlineSection | null } {
  const remaining = remainingSections(outline, drafted);
  return {
    done: outline.length - remaining.length,
    total: outline.length,
    next: remaining[0] ?? null,
  };
}

// Ada's first message in a freshly chosen project's workspace. Deterministic
// (no model call, no credit): it confirms the pick so the PM never wonders
// whether Ada knows what they chose, lays out the plan, and asks question one.
export function openingMessage(ideaTitle: string, type: ArtifactType): string {
  const outline = outlineFor(type);
  const first = outline[0];
  const list = outline.map((s, i) => `${i + 1}. ${s.title}`).join("\n");
  return [
    `Let's build this. You picked **${ideaTitle}**, and we're turning it into a **${ARTIFACT_LABELS[type]}**.`,
    `Here's the plan: ${outline.length} sections, one at a time. I'll ask one question at a time, push back where a skeptical interviewer would, and write each section into the draft on the right once we've got it.`,
    list,
    "Skip around whenever you like. Everything saves as we go, so you can leave and pick up where you left off.",
    `First up, **${first.title}**. ${first.question}`,
  ].join("\n\n");
}
