import { supabase } from '../supabase'

export type ReviewKind = 'reaction' | 'decision' | 'proposition_chantier'
export type ReviewTargetType = 'projet' | 'chantier' | 'jalon' | 'raci_chantier' | 'proposition'
export type ReviewerStatus = 'pending' | 'draft' | 'submitted' | 'closed'
export type CodirDecisionStatus = 'pending' | 'ok' | 'nok' | 'sous_condition'

export type RoadmapSnapshotReviewer = {
  id: string
  snapshot_id: string
  user_id: string
  status: ReviewerStatus
  invited_at: string
  submitted_at: string | null
  closed_at: string | null
  invited_by: string | null
  invited_by_email: string | null
  invitation_sent_at?: string | null
  submission_notified_at?: string | null
  reviewer_notified_contributions_arbitrated_at?: string | null
}

export type RoadmapReviewFeedback = {
  id: string
  snapshot_id: string
  reviewer_user_id: string
  kind: ReviewKind
  target_type: ReviewTargetType
  target_id: string | null
  comment: string | null
  constat: string | null
  proposition: string | null
  benefice: string | null
  projet_pere_id: string | null
  axe: 'PROCESSUS' | 'ORGANISATION' | 'OUTILS' | 'KPI' | null
  titre_chantier: string | null
  codir_status: CodirDecisionStatus | null
  codir_motivation: string | null
  codir_user_id: string | null
  codir_at: string | null
  parent_id: string | null
  created_at: string
  updated_at: string
  /** Date à laquelle le CODIR a lu la réaction ; remise à zéro si le texte est modifié. */
  reaction_acknowledged_at: string | null
  /** Verrou optimiste (REF-7b.9). */
  version: number
}

export async function listSnapshotReviewers(snapshotId: string): Promise<RoadmapSnapshotReviewer[]> {
  const { data, error } = await supabase
    .from('roadmap_snapshot_reviewers')
    .select('*')
    .eq('snapshot_id', snapshotId)
    .order('invited_at', { ascending: true })
  if (error) throw error
  return (data ?? []) as RoadmapSnapshotReviewer[]
}

/** Ligne reviewer pour un utilisateur sur ce snapshot (null si non invité). */
export async function getReviewerRowForUser(
  snapshotId: string,
  userId: string,
): Promise<RoadmapSnapshotReviewer | null> {
  const rows = await listSnapshotReviewers(snapshotId)
  return rows.find((r) => r.user_id === userId) ?? null
}

/** Revues où l'utilisateur est reviewer, restreint au workspace (après jointure snapshot). */
export type ReviewerWorkspaceAssignment = {
  snapshot_id: string
  snapshot_label: string
  snapshot_status: string
  review_deadline: string | null
  frozen_at: string
  reviewer_status: ReviewerStatus
  submitted_at: string | null
  /** Renseigné si `viewerIsPlatformSuperadmin` : ligne reviewer distincte par assignation. */
  reviewer_user_id?: string
  reviewer_email?: string | null
  reviewer_display_name?: string | null
}

export type ListReviewerAssignmentsOptions = {
  /**
   * Super-admin plateforme (REF-7b.2 §6.4) : liste toutes les assignations reviewers du workspace,
   * pas seulement celles du compte courant — lecture transverse « partie Manager ».
   */
  viewerIsPlatformSuperadmin?: boolean
}

export async function listReviewerAssignmentsForWorkspace(
  workspaceId: string,
  userId: string,
  options?: ListReviewerAssignmentsOptions,
): Promise<ReviewerWorkspaceAssignment[]> {
  const viewerIsPlatformSuperadmin = options?.viewerIsPlatformSuperadmin === true

  let q = supabase.from('roadmap_snapshot_reviewers').select(
    `
      user_id,
      status,
      submitted_at,
      snapshot_id,
      users!roadmap_snapshot_reviewers_user_id_fkey ( email, prenom, nom ),
      roadmap_snapshots (
        id,
        workspace_id,
        label,
        status,
        review_deadline,
        frozen_at
      )
    `,
  )
  if (!viewerIsPlatformSuperadmin) {
    q = q.eq('user_id', userId)
  }

  const { data, error } = await q

  if (error) throw error

  type SnapRow = {
    id: string
    workspace_id: string
    label: string
    status: string
    review_deadline: string | null
    frozen_at: string
  }

  type UserRow = { email: string | null; prenom: string | null; nom: string | null }

  type Row = {
    user_id: string
    status: ReviewerStatus
    submitted_at: string | null
    snapshot_id: string
    users: UserRow | UserRow[] | null
    roadmap_snapshots: SnapRow | SnapRow[] | null
  }

  const rows = (data ?? []) as Row[]
  const out: ReviewerWorkspaceAssignment[] = []
  for (const r of rows) {
    const raw = r.roadmap_snapshots
    const snap = Array.isArray(raw) ? raw[0] ?? null : raw
    if (!snap || snap.workspace_id !== workspaceId) continue

    const uRaw = r.users
    const u = Array.isArray(uRaw) ? uRaw[0] ?? null : uRaw
    const display =
      [u?.prenom, u?.nom].filter(Boolean).join(' ').trim() || u?.email?.trim() || null

    const base: ReviewerWorkspaceAssignment = {
      snapshot_id: snap.id,
      snapshot_label: snap.label,
      snapshot_status: snap.status,
      review_deadline: snap.review_deadline,
      frozen_at: snap.frozen_at,
      reviewer_status: r.status,
      submitted_at: r.submitted_at,
    }
    if (viewerIsPlatformSuperadmin) {
      base.reviewer_user_id = r.user_id
      base.reviewer_email = u?.email ?? null
      base.reviewer_display_name = display
    }
    out.push(base)
  }
  out.sort((a, b) => Date.parse(b.frozen_at) - Date.parse(a.frozen_at))
  return out
}

export async function openSnapshotReview(params: {
  snapshotId: string
  reviewerUserIds: string[]
  invitedBy?: string | null
  invitedByEmail?: string | null
  reviewDeadline?: string | null
}): Promise<void> {
  const { data: snapshotGuard, error: snapshotGuardError } = await supabase
    .from('roadmap_snapshots')
    .select('validation_completed_at')
    .eq('id', params.snapshotId)
    .maybeSingle()
  if (snapshotGuardError) throw snapshotGuardError
  if (!snapshotGuard) throw new Error('Version introuvable')
  if (!(snapshotGuard as { validation_completed_at?: string | null }).validation_completed_at) {
    throw new Error(
      'Impossible d’ouvrir la revue : la version n’est pas figée (validations CODIR co-owners incomplètes).',
    )
  }

  const existing = await listSnapshotReviewers(params.snapshotId)
  const existingIds = new Set(existing.map((row) => row.user_id))
  const reviewerRows = params.reviewerUserIds
    .filter((userId) => !existingIds.has(userId))
    .map((userId) => ({
      snapshot_id: params.snapshotId,
      user_id: userId,
      status: 'draft',
      invited_by: params.invitedBy ?? null,
      invited_by_email: params.invitedByEmail ?? null,
    }))

  if (reviewerRows.length > 0) {
    const { error: reviewersError } = await supabase
      .from('roadmap_snapshot_reviewers')
      .insert(reviewerRows)
    if (reviewersError) throw reviewersError
  }

  const { data, error: snapshotError } = await supabase
    .from('roadmap_snapshots')
    .update({
      status: 'in_review',
      review_deadline: params.reviewDeadline ?? null,
    })
    .eq('id', params.snapshotId)
    .select('id')
  if (snapshotError) throw snapshotError
  if (!data?.length) {
    throw new Error(
      'Impossible d’ouvrir la revue : aucun droit de gestion sur cette version. Seuls le CODIR propriétaire, le consultant du dossier, un admin de l’espace ou le superadmin peuvent le faire.',
    )
  }
}

/** Repasse le snapshot en brouillon : fin de la campagne « revue ouverte » (statut `in_review`). */
export async function closeSnapshotReview(snapshotId: string): Promise<void> {
  const { data, error } = await supabase
    .from('roadmap_snapshots')
    .update({ status: 'draft' })
    .eq('id', snapshotId)
    .eq('status', 'in_review')
    .select('id')
  if (error) throw error
  if (!data?.length) {
    throw new Error(
      'Impossible de fermer la revue : aucune mise à jour effectuée. Vérifiez vos droits (CODIR propriétaire, consultant du dossier, admin de l’espace ou superadmin) ou rechargez la page.',
    )
  }
}

export async function listSnapshotFeedbacks(snapshotId: string): Promise<RoadmapReviewFeedback[]> {
  const { data, error } = await supabase
    .from('roadmap_review_feedbacks')
    .select('*')
    .eq('snapshot_id', snapshotId)
    .order('created_at', { ascending: true })
  if (error) throw error
  return (data ?? []) as RoadmapReviewFeedback[]
}

export async function listReviewerFeedbacks(
  snapshotId: string,
  reviewerUserId: string,
): Promise<RoadmapReviewFeedback[]> {
  const { data, error } = await supabase
    .from('roadmap_review_feedbacks')
    .select('*')
    .eq('snapshot_id', snapshotId)
    .eq('reviewer_user_id', reviewerUserId)
    .order('created_at', { ascending: true })
  if (error) throw error
  return (data ?? []) as RoadmapReviewFeedback[]
}

export async function createReviewFeedback(
  payload: Omit<
    RoadmapReviewFeedback,
    'id' | 'created_at' | 'updated_at' | 'codir_at' | 'codir_user_id' | 'version' | 'reaction_acknowledged_at'
  >,
): Promise<RoadmapReviewFeedback> {
  const { data, error } = await supabase
    .from('roadmap_review_feedbacks')
    .insert(payload)
    .select('*')
    .single()
  if (error || !data) throw error ?? new Error('Impossible de créer le feedback')
  return data as RoadmapReviewFeedback
}

async function invokeReviewNotification(body: Record<string, unknown>): Promise<void> {
  try {
    const { error } = await supabase.functions.invoke('review-notifications', { body })
    if (error) console.warn('review-notifications', error.message)
  } catch (err) {
    console.warn('review-notifications', err)
  }
}

export async function markReviewerInvitationSent(snapshotId: string, userId: string): Promise<void> {
  const { data, error } = await supabase
    .from('roadmap_snapshot_reviewers')
    .update({ invitation_sent_at: new Date().toISOString() })
    .eq('snapshot_id', snapshotId)
    .eq('user_id', userId)
    .select('id')
  if (error) throw error
  if (!data?.length) throw new Error('Impossible d’enregistrer la date d’envoi de l’invitation.')
}

export async function reopenSnapshotReviewer(snapshotId: string, userId: string): Promise<void> {
  const { data, error } = await supabase
    .from('roadmap_snapshot_reviewers')
    .update({ status: 'draft', submission_notified_at: null })
    .eq('snapshot_id', snapshotId)
    .eq('user_id', userId)
    .in('status', ['submitted', 'closed'])
    .select('id')
  if (error) throw error
  if (!data?.length) {
    throw new Error('Impossible de rouvrir cette revue : participant introuvable, déjà en brouillon, ou droit de gestion manquant.')
  }
}

export async function removeSnapshotReviewer(snapshotId: string, userId: string): Promise<void> {
  const { data, error } = await supabase
    .from('roadmap_snapshot_reviewers')
    .delete()
    .eq('snapshot_id', snapshotId)
    .eq('user_id', userId)
    .select('id')
  if (error) throw error
  if (!data?.length) {
    throw new Error('Impossible de retirer ce participant : une revue soumise ne peut pas être retirée, ou droit de gestion manquant.')
  }
}

export async function submitReviewerReview(snapshotId: string, reviewerUserId: string): Promise<void> {
  const { data, error } = await supabase
    .from('roadmap_snapshot_reviewers')
    .update({
      status: 'submitted',
      submitted_at: new Date().toISOString(),
    })
    .eq('snapshot_id', snapshotId)
    .eq('user_id', reviewerUserId)
    .eq('status', 'draft')
    .select('id')
  if (error) throw error
  if (!data?.length) {
    throw new Error('Cette revue n’est plus en brouillon : elle a déjà été soumise ou fermée.')
  }
  await invokeReviewNotification({
    event: 'review_submitted',
    snapshot_id: snapshotId,
    reviewer_user_id: reviewerUserId,
  })
}

export async function arbitrateFeedback(
  feedbackId: string,
  codirStatus: CodirDecisionStatus,
  codirMotivation: string,
  codirUserId?: string | null,
  expectedVersion?: number,
): Promise<void> {
  let q = supabase
    .from('roadmap_review_feedbacks')
    .update({
      codir_status: codirStatus,
      codir_motivation: codirMotivation,
      codir_user_id: codirUserId ?? null,
      codir_at: new Date().toISOString(),
    })
    .eq('id', feedbackId)
  if (typeof expectedVersion === 'number') {
    q = q.eq('version', expectedVersion)
  }
  const { data, error } = await q.select('id')
  if (error) throw error
  if (!data?.length) {
    throw new Error('Ce retour a été modifié par quelqu’un d’autre. Rechargez la page et réessayez.')
  }
  await invokeReviewNotification({ event: 'feedback_arbitrated', feedback_id: feedbackId })
}

/**
 * Met à jour un feedback existant (réaction, décision ou proposition).
 * Seuls les champs éditables par le reviewer sont autorisés.
 * La RLS backend vérifie que le reviewer est propriétaire et que le feedback n'a pas été lu/arbitré.
 */
export async function updateReviewFeedback(
  feedbackId: string,
  updates: Partial<
    Pick<
      RoadmapReviewFeedback,
      'comment' | 'constat' | 'proposition' | 'benefice' | 'titre_chantier' | 'projet_pere_id' | 'axe'
    >
  >,
  expectedVersion: number,
): Promise<RoadmapReviewFeedback> {
  const { data, error } = await supabase
    .from('roadmap_review_feedbacks')
    .update(updates)
    .eq('id', feedbackId)
    .eq('version', expectedVersion)
    .select('*')
    .maybeSingle()
  if (error) throw error
  if (!data) {
    throw new Error('Ce retour a été modifié par quelqu’un d’autre. Rechargez la page et réessayez.')
  }
  return data as RoadmapReviewFeedback
}

/**
 * Supprime un feedback. La RLS backend vérifie que le reviewer est propriétaire
 * et que le statut reviewer est 'draft' (non soumis).
 */
export async function deleteReviewFeedback(feedbackId: string): Promise<void> {
  const { error } = await supabase.from('roadmap_review_feedbacks').delete().eq('id', feedbackId)
  if (error) throw error
}
