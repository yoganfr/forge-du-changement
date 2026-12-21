import type { RoadmapReviewFeedback } from './api/roadmapReviews'

/**
 * Règles d'édition/suppression des retours côté écran (REF-7b.9) :
 * - réaction : modifiable tant que la revue est ouverte (snapshot `in_review`), même après soumission ;
 * - décision/proposition : seulement en brouillon, et jamais un retour créé avant la dernière soumission
 *   (gel conservé après réouverture via `submitted_at`) ;
 * - suppression : seulement ses propres retours en brouillon non déjà soumis.
 */
export function canEditReviewFeedback(
  fb: Pick<RoadmapReviewFeedback, 'kind' | 'created_at'>,
  reviewerStatus: string | null,
  snapshotStatus: string | null,
  reviewerSubmittedAt: string | null,
  observerReadOnly = false,
): boolean {
  if (observerReadOnly || snapshotStatus !== 'in_review') return false
  if (reviewerStatus === 'closed') return false
  if (fb.kind === 'reaction') return true
  if (reviewerStatus !== 'draft') return false
  return !reviewerSubmittedAt || fb.created_at > reviewerSubmittedAt
}

export function canDeleteReviewFeedback(
  fb: Pick<RoadmapReviewFeedback, 'created_at'>,
  reviewerStatus: string | null,
  reviewerSubmittedAt: string | null,
): boolean {
  if (reviewerStatus !== 'draft') return false
  return !reviewerSubmittedAt || fb.created_at > reviewerSubmittedAt
}
