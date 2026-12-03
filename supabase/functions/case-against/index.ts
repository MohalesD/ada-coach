// Ada Coach /case-against Edge Function (discovery loop).
// POST { session_id } -> the strongest honest case against building, made
// once, right before the PM concludes. Dispatched by discovery-turn as the
// `make_case_against` action (PM-gated proposal card); callable directly by
// the session owner. Re-running replaces the session's points.
//
// Grounded only in what the sprint already holds: assumptions (with status),
// stored market evidence, blind spots, and the problem evidence bar. A point
// counts as evidence-backed only if it cites a URL market grounding actually
// stored. Malformed model output -> 502 retryable, nothing written.

import "@supabase/functions-js/edge-runtime.d.ts";
import {
  corsHeaders,
  getServiceClient,
  jsonResponse,
  requireUser,
} from "../_shared/auth.ts";
import { callClaude, extractFirstJson } from "../_shared/anthropic.ts";
import { getModelFor } from "../_shared/models.ts";
import { recordModelUsage } from "../_shared/usage.ts";
import { problemSummary, type Coverage } from "../_shared/loop.ts";
import {
  CASE_AGAINST_SYSTEM,
  caseAgainstMessage,
  validateCaseAgainst,
} from "../_shared/case-against-core.ts";

type Body = { session_id?: unknown };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders(req) });
  }
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405, req);
  }

  const authResult = await requireUser(req);
  if (authResult.error) return authResult.error;
  const { user, userClient } = authResult;

  try {
    const body = (await req.json()) as Body;
    const sessionId = typeof body.session_id === "string" ? body.session_id : "";
    if (!sessionId) return jsonResponse({ error: "session_id is required" }, 400, req);

    // RLS: visible only to the session's owner.
    const { data: session, error: sErr } = await userClient
      .from("sessions")
      .select("id, product_id, conversation_id, status, coverage")
      .eq("id", sessionId)
      .maybeSingle();
    if (sErr) {
      console.error("session lookup failed:", sErr);
      return jsonResponse({ error: "Could not load session." }, 500, req);
    }
    if (!session) return jsonResponse({ error: "Session not found" }, 404, req);
    if (session.status !== "in_progress") {
      return jsonResponse({ error: "invalid_state", detail: "Session is not in progress." }, 409, req);
    }

    const { data: assumptions, error: aErr } = await userClient
      .from("assumptions")
      .select("id, statement, category, confidence, impact, status, is_prioritized")
      .eq("session_id", sessionId)
      .order("created_at", { ascending: true });
    if (aErr) {
      console.error("assumptions lookup failed:", aErr);
      return jsonResponse({ error: "Could not load assumptions." }, 500, req);
    }
    if (!assumptions || assumptions.length === 0) {
      return jsonResponse(
        { error: "no_assumptions", detail: "Map your assumptions before making the case against." },
        400,
        req,
      );
    }

    const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");
    if (!anthropicKey) {
      console.error("Missing ANTHROPIC_API_KEY");
      return jsonResponse({ error: "Ada is not configured correctly. Please try again later." }, 500, req);
    }

    const service = getServiceClient();
    const [{ data: evidence }, { data: blindSpots }, { data: product }] = await Promise.all([
      service
        .from("assumption_evidence")
        .select("assumption_id, source_url, title, snippet, stance")
        .eq("session_id", sessionId),
      service.from("blind_spots").select("statement").eq("session_id", sessionId),
      service.from("products").select("name, description").eq("id", session.product_id).maybeSingle(),
    ]);

    type A = { id: string; statement: string; category: string; confidence: number; impact: number; status: string; is_prioritized: boolean };
    const list = assumptions as A[];
    const numbered = list
      .map(
        (a, i) =>
          `${i + 1}. [${a.category}, ${a.status}${a.is_prioritized ? ", prioritized" : ""}, confidence ${a.confidence}/5, impact ${a.impact}/5] ${a.statement}`,
      )
      .join("\n");

    const allowedUrls = new Set<string>();
    const evidenceLines: string[] = [];
    for (const e of (evidence ?? []) as {
      assumption_id: string;
      source_url: string;
      title: string | null;
      snippet: string | null;
      stance: string;
    }[]) {
      allowedUrls.add(e.source_url);
      const idx = list.findIndex((a) => a.id === e.assumption_id);
      evidenceLines.push(
        `- [assumption ${idx >= 0 ? idx + 1 : "general"}] (${e.stance}) ${e.title ?? e.source_url}: ${e.snippet ?? ""} [${e.source_url}]`,
      );
    }

    const coverage = (session.coverage ?? {}) as Coverage;
    const userPrompt = [
      `Product: ${product?.name ?? "Unnamed product"}`,
      product?.description ? `Description: ${product.description}` : null,
      "",
      "Assumptions:",
      numbered,
      "",
      evidenceLines.length
        ? `Market evidence gathered:\n${evidenceLines.join("\n")}`
        : "No market evidence was gathered: reason from the assumptions alone and mark everything evidence_backed: false.",
      "",
      (blindSpots ?? []).length
        ? `Blind spots already raised:\n${(blindSpots as { statement: string }[]).map((b) => `- ${b.statement}`).join("\n")}`
        : null,
      `Problem evidence bar: ${problemSummary(coverage.problem)}`,
      "",
      "Make the case against.",
    ]
      .filter((l) => l !== null)
      .join("\n");

    const model = await getModelFor(service, "case_against");
    const result = await callClaude({
      apiKey: anthropicKey,
      model,
      system: CASE_AGAINST_SYSTEM,
      messages: [{ role: "user", content: userPrompt }],
      maxTokens: 2500,
    });
    await recordModelUsage(service, {
      userId: user.id,
      sessionId: session.id,
      callType: "case_against",
      model,
      inputTokens: result.inputTokens,
      outputTokens: result.outputTokens,
    });

    const caseAgainst = validateCaseAgainst(extractFirstJson(result.text), allowedUrls, list.length);
    if (!caseAgainst) {
      console.error("case-against malformed output:", result.text);
      return jsonResponse({ error: "malformed_model_output", retryable: true }, 502, req);
    }

    const idFor = (n: number | null) => (n !== null ? list[n - 1].id : null);
    const rows = [
      ...caseAgainst.points.map((p) => ({
        user_id: user.id,
        session_id: session.id,
        assumption_id: idFor(p.assumption_number),
        kind: "point",
        argument: p.argument,
        what_would_change: p.what_would_change,
        evidence_backed: p.evidence_backed,
        source_urls: p.source_urls,
      })),
      {
        user_id: user.id,
        session_id: session.id,
        assumption_id: idFor(caseAgainst.crux.assumption_number),
        kind: "crux",
        argument: caseAgainst.crux.statement,
        what_would_change: null,
        evidence_backed: false,
        source_urls: [],
      },
    ];

    // Re-running replaces this session's case against.
    const { error: delErr } = await service.from("case_against_points").delete().eq("session_id", session.id);
    if (delErr) console.error("case against delete failed:", delErr);
    const { data: inserted, error: insErr } = await service
      .from("case_against_points")
      .insert(rows)
      .select("*");
    if (insErr || !inserted) {
      console.error("case against insert failed:", insErr);
      return jsonResponse({ error: "Could not save the case against." }, 500, req);
    }

    // Thread message: the PM reads it in the conversation, and export picks it up.
    const { error: msgErr } = await service.from("messages").insert({
      conversation_id: session.conversation_id,
      role: "assistant",
      content: caseAgainstMessage(caseAgainst),
    });
    if (msgErr) console.error("case against message insert failed:", msgErr);

    return jsonResponse({ case_against: inserted, model }, 201, req);
  } catch (err) {
    console.error("case-against unhandled error:", err);
    return jsonResponse({ error: "Something went wrong." }, 500, req);
  }
});
