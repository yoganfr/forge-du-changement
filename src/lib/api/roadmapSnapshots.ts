import { supabase } from '../supabase'
import type { SnapshotValidationState } from './roadmapValidations'

export type RoadmapSnapshotStatus = 'draft' | 'in_review' | 'closed'

export type RoadmapSnapshot = {
  id: string
  workspace_id: string
  projet_id: string | null
  direction_id: string | null
  label: string
  status: RoadmapSnapshotStatus
  frozen_at: string
  closed_at: string | null
  review_deadline: string | null
  validation_completed_at: string | null
  created_by: string | null
  created_by_email: string | null
  created_at: string
}

export type RoadmapSnapshotItem = {
  id: string
  snapshot_id: string
  kind: 'chantier' | 'jalon'
  source_id: string
  payload: Record<string, unknown>
  created_at: string
}

export type RoadmapSnapshotCreateResult = {
  snapshot: RoadmapSnapshot
  validation: SnapshotValidationState
}

export async function listRoadmapSnapshots(workspaceId: string, projetId?: string | null): Promise<RoadmapSnapshot[]> {
  let query = supabase
    .from('roadmap_snapshots')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('created_at', { ascending: false })
    .limit(30)

  if (projetId) {
    query = query.eq('projet_id', projetId)
  }

  const { data, error } = await query
  if (error) throw error
  return (data ?? []) as RoadmapSnapshot[]
}

export async function getRoadmapSnapshotById(snapshotId: string): Promise<RoadmapSnapshot | null> {
  const { data, error } = await supabase.from('roadmap_snapshots').select('*').eq('id', snapshotId).maybeSingle()
  if (error) throw error
  return (data ?? null) as RoadmapSnapshot | null
}

export async function listRoadmapSnapshotItems(snapshotId: string): Promise<RoadmapSnapshotItem[]> {
  const { data, error } = await supabase
    .from('roadmap_snapshot_items')
    .select('*')
    .eq('snapshot_id', snapshotId)
    .order('created_at', { ascending: true })
  if (error) throw error
  return (data ?? []) as RoadmapSnapshotItem[]
}

/**
 * Crée une version figée par la fonction serveur atomique :
 * le contenu (chantiers, jalons, parties prenantes) est construit côté serveur
 * depuis les tables réelles ; aucun INSERT direct client n'est possible.
 */
export async function createRoadmapSnapshot(params: {
  workspaceId: string
  directionId?: string | null
  projetId?: string | null
  label: string
}): Promise<RoadmapSnapshotCreateResult> {
  const { data, error } = await supabase.rpc('create_roadmap_snapshot_version', {
    p_workspace_id: params.workspaceId,
    p_direction_id: params.directionId ?? null,
    p_projet_id: params.projetId ?? null,
    p_label: params.label,
  })
  if (error) throw error
  const result = data as RoadmapSnapshotCreateResult | null
  if (!result?.snapshot) throw new Error('Impossible de créer le snapshot roadmap')
  return result
}
