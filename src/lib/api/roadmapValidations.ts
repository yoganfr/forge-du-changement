import { supabase } from '../supabase'

export type SnapshotValidationValidator = {
  user_id: string
  email: string | null
  prenom: string | null
  nom: string | null
  validated: boolean
  validated_at: string | null
}

export type SnapshotValidationDirection = {
  direction_id: string
  direction_nom: string
  has_active_codir: boolean
  validators: SnapshotValidationValidator[]
  waiver: {
    id: string
    granted_by_user_id: string
    granted_at: string
  } | null
  satisfied: boolean
}

export type SnapshotValidationState = {
  snapshot_id: string
  workspace_id: string
  direction_id: string | null
  is_transverse: boolean
  directions: SnapshotValidationDirection[]
  ready: boolean
  completed_at: string | null
  status: string
}

export async function getSnapshotValidationState(
  snapshotId: string,
): Promise<SnapshotValidationState> {
  const { data, error } = await supabase.rpc('roadmap_snapshot_validation_state', {
    p_snapshot_id: snapshotId,
  })
  if (error) throw error
  return data as SnapshotValidationState
}

export async function validateSnapshotVersion(
  snapshotId: string,
): Promise<SnapshotValidationState> {
  const { data, error } = await supabase.rpc('register_snapshot_validation', {
    p_snapshot_id: snapshotId,
  })
  if (error) throw error
  return data as SnapshotValidationState
}

export async function grantSnapshotValidationWaiver(
  snapshotId: string,
  missingDirectionId: string,
): Promise<SnapshotValidationState> {
  const { data, error } = await supabase.rpc('grant_snapshot_validation_waiver', {
    p_snapshot_id: snapshotId,
    p_missing_direction_id: missingDirectionId,
  })
  if (error) throw error
  return data as SnapshotValidationState
}
