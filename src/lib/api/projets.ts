import { supabase } from '../supabase'
import type { Projet } from '../types'
import { invalidateCache } from './cache'

const LINK_CHUNK_SIZE = 200

async function loadContributorDirectionIdsByProjet(
  projetIds: string[],
): Promise<Map<string, string[]>> {
  const unique = [...new Set(projetIds.filter(Boolean))]
  const map = new Map<string, string[]>()
  for (const id of unique) map.set(id, [])
  if (unique.length === 0) return map

  for (let i = 0; i < unique.length; i += LINK_CHUNK_SIZE) {
    const chunk = unique.slice(i, i + LINK_CHUNK_SIZE)
    const { data, error } = await supabase
      .from('projet_directions_contributrices')
      .select('projet_id, direction_id')
      .in('projet_id', chunk)
    if (error) throw error
    for (const row of (data ?? []) as Array<{ projet_id: string; direction_id: string }>) {
      const list = map.get(row.projet_id)
      if (list) list.push(row.direction_id)
    }
  }
  return map
}

async function withContributorDirections(rows: Projet[]): Promise<Projet[]> {
  const links = await loadContributorDirectionIdsByProjet(rows.map((p) => p.id))
  return rows.map((p) => ({
    ...p,
    directions_contributrices: links.get(p.id) ?? [],
  }))
}

function stripLegacyContributorField<T extends Partial<Projet>>(data: T): Partial<Projet> {
  const { directions_contributrices: _legacy, ...rest } = data
  return rest
}

export async function createProjet(data: Partial<Projet>): Promise<Projet> {
  const { data: projet, error } = await supabase
    .from('projets')
    .insert(stripLegacyContributorField(data))
    .select()
    .single()
  if (error) throw error
  if (projet?.workspace_id) invalidateCache([`workspace-directions-projects:${projet.workspace_id}`])
  return { ...(projet as Projet), directions_contributrices: [] }
}

export async function updateProjet(id: string, data: Partial<Projet>): Promise<Projet> {
  const { data: projet, error } = await supabase
    .from('projets')
    .update({ ...stripLegacyContributorField(data), updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  if (projet?.workspace_id) invalidateCache([`workspace-directions-projects:${projet.workspace_id}`])
  const [hydrated] = await withContributorDirections([projet as Projet])
  return hydrated
}

export async function setProjetDirectionsContributrices(
  projetId: string,
  directionIds: string[],
): Promise<void> {
  const wanted = new Set(directionIds.filter(Boolean))
  const { data: projet, error: projetError } = await supabase
    .from('projets')
    .select('workspace_id')
    .eq('id', projetId)
    .maybeSingle()
  if (projetError) throw projetError
  const workspaceId = (projet as { workspace_id?: string } | null)?.workspace_id ?? null

  const { data: currentRows, error: currentError } = await supabase
    .from('projet_directions_contributrices')
    .select('direction_id')
    .eq('projet_id', projetId)
  if (currentError) throw currentError
  const current = new Set(
    ((currentRows ?? []) as Array<{ direction_id: string }>).map((r) => r.direction_id),
  )

  const toRemove = [...current].filter((id) => !wanted.has(id))
  const toAdd = [...wanted].filter((id) => !current.has(id))

  if (toRemove.length > 0) {
    const { error } = await supabase
      .from('projet_directions_contributrices')
      .delete()
      .eq('projet_id', projetId)
      .in('direction_id', toRemove)
    if (error) throw error
  }
  if (toAdd.length > 0) {
    if (!workspaceId) throw new Error('Espace introuvable pour enregistrer les directions contributrices')
    const { error } = await supabase.from('projet_directions_contributrices').insert(
      toAdd.map((direction_id) => ({
        projet_id: projetId,
        direction_id,
        workspace_id: workspaceId,
      })),
    )
    if (error) throw error
  }
  if (workspaceId && (toRemove.length > 0 || toAdd.length > 0)) {
    invalidateCache([`workspace-directions-projects:${workspaceId}`])
  }
}

export async function getDirectionProjets(directionId: string): Promise<Projet[]> {
  const { data, error } = await supabase
    .from('projets')
    .select('*')
    .eq('direction_id', directionId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return withContributorDirections((data ?? []) as Projet[])
}

/** Tous les projets d’un workspace (pour batch directions → projets). */
export async function getProjetsForWorkspace(workspaceId: string): Promise<Projet[]> {
  const { data, error } = await supabase
    .from('projets')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return withContributorDirections((data ?? []) as Projet[])
}

export async function deleteProjet(id: string): Promise<void> {
  const { data: row } = await supabase.from('projets').select('workspace_id').eq('id', id).maybeSingle()
  const { error } = await supabase.from('projets').delete().eq('id', id)
  if (error) throw error
  const wid = (row as { workspace_id?: string } | null)?.workspace_id
  if (wid) invalidateCache([`workspace-directions-projects:${wid}`])
}

export async function getProjet(id: string): Promise<Projet> {
  const { data, error } = await supabase.from('projets').select('*').eq('id', id).single()
  if (error) throw error
  const [hydrated] = await withContributorDirections([data as Projet])
  return hydrated
}
