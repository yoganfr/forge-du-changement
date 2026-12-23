export type SnapshotValidationValidatorLike = {
  user_id: string
  validated: boolean
}

export type SnapshotValidationDirectionLike = {
  direction_id: string
  satisfied: boolean
  validators: SnapshotValidationValidatorLike[]
}

export type SnapshotValidationStateLike = {
  directions: SnapshotValidationDirectionLike[]
  ready: boolean
  completed_at: string | null
}

export function formatSnapshotValidationMessage(state: SnapshotValidationStateLike): string {
  if (state.completed_at || state.ready) return 'Version figée — prête pour la revue.'
  if (state.directions.length === 0) return 'Aucune validation collective requise.'
  const total = state.directions.length
  const satisfied = state.directions.filter((d) => d.satisfied).length
  return `Version en attente de validation des co-owners (${satisfied}/${total}).`
}

export function canUserValidateSnapshot(params: {
  state: SnapshotValidationStateLike | null
  userId: string | null
  memberDirectionId: string | null
  snapshotStatus: string
  snapshotCompletedAt: string | null
}): boolean {
  const { state, userId, memberDirectionId, snapshotStatus, snapshotCompletedAt } = params
  if (!state || !userId || !memberDirectionId) return false
  if (snapshotStatus !== 'draft' || snapshotCompletedAt) return false
  return state.directions.some(
    (d) =>
      d.direction_id === memberDirectionId &&
      d.validators.some((v) => v.user_id === userId && !v.validated),
  )
}
