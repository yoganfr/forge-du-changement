/**
 * Notifications email du cycle de revue (REF-7b.9).
 *
 * POST JSON :
 *   { "event": "review_submitted", "snapshot_id": "uuid", "reviewer_user_id": "uuid" }
 *   { "event": "feedback_arbitrated", "feedback_id": "uuid" }
 *
 * Auth : Authorization: Bearer <JWT session> (verify_jwt côté plateforme).
 * Secrets : SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY (injectés),
 *           RESEND_API_KEY, et optionnellement RESEND_FROM_EMAIL et APP_URL.
 */

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.103.3"
import { z } from "https://esm.sh/zod@3.24.1"
const ALLOWED_ORIGINS = [
  "https://forge-du-changement.vercel.app",
  "https://forge-du-changement-kgyg-xi.vercel.app",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]

function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("Origin") ?? ""
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  }
  if (ALLOWED_ORIGINS.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin
  }
  return headers
}

const BodySchema = z.discriminatedUnion("event", [
  z.object({
    event: z.literal("review_submitted"),
    snapshot_id: z.string().uuid(),
    reviewer_user_id: z.string().uuid(),
  }),
  z.object({
    event: z.literal("feedback_arbitrated"),
    feedback_id: z.string().uuid(),
  }),
])

type Json = { status: number; body: Record<string, unknown> }

function jsonResponse(res: Json, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(res.body), {
    status: res.status,
    headers: { ...cors, "Content-Type": "application/json" },
  })
}

function escapeHtml(raw: unknown): string {
  return String(raw ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

function displayName(row: { prenom?: string | null; nom?: string | null; email?: string | null } | null): string {
  if (!row) return "Un membre de l’équipe"
  const name = [row.prenom, row.nom].filter(Boolean).join(" ").trim()
  return name || row.email?.trim() || "Un membre de l’équipe"
}

async function sendResendEmail(params: {
  to: string
  subject: string
  html: string
  apiKey: string
  from: string
}): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      subject: params.subject,
      html: params.html,
    }),
  })
  if (!response.ok) {
    const detail = await response.text().catch(() => "")
    throw new Error(`Resend ${response.status}: ${detail.slice(0, 300)}`)
  }
}

Deno.serve(async (req) => {
  const cors = corsHeaders(req)
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: { ...cors } })
  }
  if (req.method !== "POST") {
    return jsonResponse({ status: 405, body: { error: "Méthode non autorisée" } }, cors)
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")
  const supabaseAnon = Deno.env.get("SUPABASE_ANON_KEY")
  const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")
  const resendKey = Deno.env.get("RESEND_API_KEY")
  const resendFrom =
    Deno.env.get("RESEND_FROM_EMAIL")?.trim() ||
    "La Forge du Changement <noreply@laforgeduchangement.com>"
  const appUrl = (Deno.env.get("APP_URL")?.trim() || "https://forge-du-changement.vercel.app").replace(/\/+$/, "")

  if (!supabaseUrl || !supabaseAnon || !serviceRole) {
    return jsonResponse({ status: 500, body: { error: "Configuration Supabase manquante" } }, cors)
  }
  if (!resendKey) {
    return jsonResponse(
      { status: 500, body: { error: "RESEND_API_KEY manquant pour cette fonction (secret projet)." } },
      cors,
    )
  }

  const authHeader = req.headers.get("Authorization")
  if (!authHeader?.toLowerCase().startsWith("bearer ")) {
    return jsonResponse({ status: 401, body: { error: "Authentification requise" } }, cors)
  }

  const userClient = createClient(supabaseUrl, supabaseAnon, {
    global: { headers: { Authorization: authHeader } },
  })
  const { data: { user }, error: userErr } = await userClient.auth.getUser()
  if (userErr || !user) {
    return jsonResponse({ status: 401, body: { error: "Session invalide ou expirée" } }, cors)
  }

  let parsedBody: z.infer<typeof BodySchema>
  try {
    parsedBody = BodySchema.parse(await req.json())
  } catch (err) {
    return jsonResponse(
      { status: 400, body: { error: "Requête invalide", details: String(err).slice(0, 300) } },
      cors,
    )
  }

  const adminDb = createClient(supabaseUrl, serviceRole, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  const { data: actorId, error: actorIdErr } = await userClient.rpc("current_app_user_id")
  if (actorIdErr || !actorId) {
    return jsonResponse({ status: 403, body: { error: "Profil utilisateur introuvable" } }, cors)
  }
  const { data: actor, error: actorErr } = await adminDb
    .from("users")
    .select("id, email, prenom, nom, role, workspace_id, is_platform_superadmin")
    .eq("id", actorId)
    .maybeSingle()
  if (actorErr || !actor) {
    return jsonResponse({ status: 403, body: { error: "Profil utilisateur introuvable" } }, cors)
  }

  if (parsedBody.event === "review_submitted") {
    const { snapshot_id: snapshotId, reviewer_user_id: reviewerUserId } = parsedBody
    if (actorId !== reviewerUserId) {
      return jsonResponse({ status: 403, body: { error: "Seul le participant peut déclencher cette notification" } }, cors)
    }

    const { data: reviewerRow, error: reviewerErr } = await adminDb
      .from("roadmap_snapshot_reviewers")
      .select("id, status, submission_notified_at")
      .eq("snapshot_id", snapshotId)
      .eq("user_id", reviewerUserId)
      .maybeSingle()
    if (reviewerErr || !reviewerRow) {
      return jsonResponse({ status: 404, body: { error: "Assignation participant introuvable" } }, cors)
    }
    if (reviewerRow.status !== "submitted") {
      return jsonResponse({ status: 409, body: { error: "La revue n’est pas soumise" } }, cors)
    }
    if (reviewerRow.submission_notified_at) {
      return jsonResponse({ status: 200, body: { ok: true, skipped: "already_notified" } }, cors)
    }

    const { data: snapshot, error: snapErr } = await adminDb
      .from("roadmap_snapshots")
      .select("id, workspace_id, label, created_by, created_by_email")
      .eq("id", snapshotId)
      .maybeSingle()
    if (snapErr || !snapshot) {
      return jsonResponse({ status: 404, body: { error: "Version introuvable" } }, cors)
    }

    const { data: claimed, error: claimErr } = await adminDb
      .from("roadmap_snapshot_reviewers")
      .update({ submission_notified_at: new Date().toISOString() })
      .eq("id", reviewerRow.id)
      .is("submission_notified_at", null)
      .select("id")
    if (claimErr) {
      console.error("review-notifications: claim submitted", claimErr)
      return jsonResponse({ status: 500, body: { error: "Impossible de réserver la notification" } }, cors)
    }
    if (!claimed?.length) {
      return jsonResponse({ status: 200, body: { ok: true, skipped: "already_notified" } }, cors)
    }

    let recipientEmail: string | null = null
    let recipientName = "Responsable de la revue"
    if (snapshot.created_by) {
      const { data: owner } = await adminDb
        .from("users")
        .select("email, prenom, nom")
        .eq("id", snapshot.created_by)
        .maybeSingle()
      recipientEmail = owner?.email?.trim() || null
      recipientName = displayName(owner)
    }
    if (!recipientEmail && snapshot.created_by_email) {
      recipientEmail = snapshot.created_by_email.trim()
    }
    if (!recipientEmail) {
      await adminDb
        .from("roadmap_snapshot_reviewers")
        .update({ submission_notified_at: null })
        .eq("id", reviewerRow.id)
      return jsonResponse({ status: 200, body: { ok: true, skipped: "no_recipient" } }, cors)
    }

    const { data: feedbacks, error: fbErr } = await adminDb
      .from("roadmap_review_feedbacks")
      .select("kind")
      .eq("snapshot_id", snapshotId)
      .eq("reviewer_user_id", reviewerUserId)
    if (fbErr) {
      console.error("review-notifications: count feedbacks", fbErr)
      await adminDb.from("roadmap_snapshot_reviewers").update({ submission_notified_at: null }).eq("id", reviewerRow.id)
      return jsonResponse({ status: 500, body: { error: "Impossible de lire les contributions" } }, cors)
    }
    const counts = { reaction: 0, decision: 0, proposition_chantier: 0 }
    for (const row of feedbacks ?? []) {
      if (row.kind in counts) counts[row.kind as keyof typeof counts] += 1
    }
    const reviewerDisplay = displayName({
      prenom: actor.prenom,
      nom: actor.nom,
      email: actor.email,
    })
    const label = snapshot.label?.trim() || "Version figée"
    const link = `${appUrl}/`
    const html = `
      <p>Bonjour ${escapeHtml(recipientName)},</p>
      <p><strong>${escapeHtml(reviewerDisplay)}</strong> a soumis sa revue de <strong>${escapeHtml(label)}</strong>.</p>
      <ul>
        <li>Réactions : ${counts.reaction}</li>
        <li>Demandes de décision : ${counts.decision}</li>
        <li>Propositions de chantier : ${counts.proposition_chantier}</li>
      </ul>
      <p><a href="${escapeHtml(link)}">Ouvrir la roadmap pour arbitrer</a></p>
      <p>La Forge du Changement</p>
    `
    try {
      await sendResendEmail({
        to: recipientEmail,
        subject: `Revue soumise — ${label}`,
        html,
        apiKey: resendKey,
        from: resendFrom,
      })
    } catch (err) {
      console.error("review-notifications: send submitted", err)
      await adminDb.from("roadmap_snapshot_reviewers").update({ submission_notified_at: null }).eq("id", reviewerRow.id)
      return jsonResponse({ status: 502, body: { error: "Envoi de l’email impossible" } }, cors)
    }
    return jsonResponse({ status: 200, body: { ok: true, sent: "review_submitted" } }, cors)
  }

  // event === "feedback_arbitrated"
  const feedbackId = parsedBody.feedback_id
  const { data: feedback, error: fbErr } = await adminDb
    .from("roadmap_review_feedbacks")
    .select("id, snapshot_id, reviewer_user_id, kind")
    .eq("id", feedbackId)
    .maybeSingle()
  if (fbErr || !feedback) {
    return jsonResponse({ status: 404, body: { error: "Retour introuvable" } }, cors)
  }
  if (feedback.kind === "reaction") {
    return jsonResponse({ status: 200, body: { ok: true, skipped: "reaction" } }, cors)
  }

  const { data: snapshot, error: snapErr } = await adminDb
    .from("roadmap_snapshots")
    .select("id, workspace_id, label")
    .eq("id", feedback.snapshot_id)
    .maybeSingle()
  if (snapErr || !snapshot) {
    return jsonResponse({ status: 404, body: { error: "Version introuvable" } }, cors)
  }

  let canArbitrate =
    actor.is_platform_superadmin === true ||
    actor.role === "admin" ||
    ((actor.role === "codir" || actor.role === "pilote") && actor.workspace_id === snapshot.workspace_id)
  if (!canArbitrate) {
    const { data: consultantRow } = await adminDb
      .from("workspace_consultants")
      .select("id")
      .eq("workspace_id", snapshot.workspace_id)
      .eq("user_id", actorId)
      .eq("status", "active")
      .maybeSingle()
    canArbitrate = Boolean(consultantRow)
  }
  if (!canArbitrate) {
    return jsonResponse({ status: 403, body: { error: "Droit d’arbitrage requis" } }, cors)
  }

  const { data: structured, error: structuredErr } = await adminDb
    .from("roadmap_review_feedbacks")
    .select("codir_status")
    .eq("snapshot_id", feedback.snapshot_id)
    .eq("reviewer_user_id", feedback.reviewer_user_id)
    .in("kind", ["decision", "proposition_chantier"])
  if (structuredErr) {
    console.error("review-notifications: structured feedbacks", structuredErr)
    return jsonResponse({ status: 500, body: { error: "Impossible de vérifier les arbitrages" } }, cors)
  }
  const rows = structured ?? []
  const allArbitrated =
    rows.length > 0 && rows.every((row) => ["ok", "nok", "sous_condition"].includes(String(row.codir_status)))
  if (!allArbitrated) {
    return jsonResponse({ status: 200, body: { ok: true, skipped: "arbitrage_incomplet" } }, cors)
  }

  const { data: reviewerRow, error: reviewerErr } = await adminDb
    .from("roadmap_snapshot_reviewers")
    .select("id, reviewer_notified_contributions_arbitrated_at")
    .eq("snapshot_id", feedback.snapshot_id)
    .eq("user_id", feedback.reviewer_user_id)
    .maybeSingle()
  if (reviewerErr || !reviewerRow) {
    return jsonResponse({ status: 404, body: { error: "Assignation participant introuvable" } }, cors)
  }
  if (reviewerRow.reviewer_notified_contributions_arbitrated_at) {
    return jsonResponse({ status: 200, body: { ok: true, skipped: "already_notified" } }, cors)
  }

  const { data: claimed, error: claimErr } = await adminDb
    .from("roadmap_snapshot_reviewers")
    .update({ reviewer_notified_contributions_arbitrated_at: new Date().toISOString() })
    .eq("id", reviewerRow.id)
    .is("reviewer_notified_contributions_arbitrated_at", null)
    .select("id")
  if (claimErr) {
    console.error("review-notifications: claim arbitrated", claimErr)
    return jsonResponse({ status: 500, body: { error: "Impossible de réserver la notification" } }, cors)
  }
  if (!claimed?.length) {
    return jsonResponse({ status: 200, body: { ok: true, skipped: "already_notified" } }, cors)
  }

  const { data: reviewer } = await adminDb
    .from("users")
    .select("email, prenom, nom")
    .eq("id", feedback.reviewer_user_id)
    .maybeSingle()
  const reviewerEmail = reviewer?.email?.trim()
  if (!reviewerEmail) {
    await adminDb
      .from("roadmap_snapshot_reviewers")
      .update({ reviewer_notified_contributions_arbitrated_at: null })
      .eq("id", reviewerRow.id)
    return jsonResponse({ status: 200, body: { ok: true, skipped: "no_recipient" } }, cors)
  }

  const label = snapshot.label?.trim() || "Version figée"
  const arbiterDisplay = displayName(actor)
  const reviewerDisplay = displayName(reviewer)
  const link = `${appUrl}/review/${snapshot.id}`
  const html = `
    <p>Bonjour ${escapeHtml(reviewerDisplay)},</p>
    <p>Vos contributions à la revue <strong>${escapeHtml(label)}</strong> ont été arbitrées par <strong>${escapeHtml(arbiterDisplay)}</strong>.</p>
    <p><a href="${escapeHtml(link)}">Consulter la revue</a></p>
    <p>La Forge du Changement</p>
  `
  try {
    await sendResendEmail({
      to: reviewerEmail,
      subject: `Vos contributions à la revue ${label} ont été arbitrées`,
      html,
      apiKey: resendKey,
      from: resendFrom,
    })
  } catch (err) {
    console.error("review-notifications: send arbitrated", err)
    await adminDb
      .from("roadmap_snapshot_reviewers")
      .update({ reviewer_notified_contributions_arbitrated_at: null })
      .eq("id", reviewerRow.id)
    return jsonResponse({ status: 502, body: { error: "Envoi de l’email impossible" } }, cors)
  }
  return jsonResponse({ status: 200, body: { ok: true, sent: "feedback_arbitrated" } }, cors)
})
