import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Axe, Direction, Jalon, JalonFacette, JalonStatut, Projet, RaciRole, User } from './lib/types'
import {
  arbitrateFeedback,
  createChantier,
  createJalon,
  deleteChantier,
  deleteJalon,
  getChantierJalons,
  getJalonById,
  getJalonsByChantierIds,
  getJalonRaci,
  getProjetChantiers,
  getRoadmapEligibleProjects,
  getWorkspaceUsers,
  getWorkspaceDirections,
  getProjetsForWorkspace,
  getSnapshotValidationState,
  validateSnapshotVersion,
  grantSnapshotValidationWaiver,
  insertAuditEvent,
  listSnapshotFeedbacks,
  listSnapshotReviewers,
  markReviewerInvitationSent,
  closeSnapshotReview,
  listRoadmapSnapshots,
  listRoadmapSnapshotItems,
  monthToQuarter,
  openSnapshotReview,
  removeSnapshotReviewer,
  reopenSnapshotReviewer,
  recalculateOrdreSequentielForChantierAxe,
  removeRaci,
  setRaci,
  updateChantier,
  updateChantierAndReparentProject,
  createRoadmapSnapshot,
  updateJalon,
} from './lib/api'
import { directionDisplayNamesMatch } from './lib/directionLabels'
import { getCurrentUser, sendReviewAccessEmail } from './lib/auth'
import type { RoadmapSnapshotReviewer } from './lib/api/roadmapReviews'
import CreateDirectionDialog from './CreateDirectionDialog'
import ReviewDeadlineDialog, { formatDeadlinePreview } from './ReviewDeadlineDialog'
import OpenReviewDialog from './OpenReviewDialog'
import { buildReviewAudience, type ReviewAudience } from './lib/openReviewAudience'
import { formatReviewOpenResult, reviewEmailFailureReason } from './lib/reviewOpenNotice'
import SnapshotVersionDialog from './SnapshotVersionDialog'
import TransverseRoadmapDialog from './TransverseRoadmapDialog'
import ArbitrateFeedbackDialog, { type ArbitrableStatus } from './ArbitrateFeedbackDialog'
import ChantierLineModal from './ChantierLineModal'
import JalonQuickAddModal from './JalonQuickAddModal'
import RoadmapTimelineGrid from './RoadmapTimelineGrid'
import { usePciMatrix } from './usePciMatrix'
import type { CanonicalStakeholder } from './pciMatrixTypes'
import type { TimelineColumn } from './lib/roadmapTimelineColumns'
import {
  assignJalonToColumn,
  buildTimelineColumns,
  monthYearFromTimelineColumnKey,
} from './lib/roadmapTimelineColumns'
import { assignRoadmapProjectColors } from './lib/projectRoadmapColor'
import { mrBackdropProps, useBackdropPointerClose } from './lib/useBackdropPointerClose'
import {
  buildKpiMirrorNom,
  findKpiMirrorJalonByParent,
  syncKpiMirrorForParentJalon,
} from './lib/kpiMirrorSync'
import type { RoadmapSnapshot } from './lib/api/roadmapSnapshots'
import type { SnapshotValidationState } from './lib/api/roadmapValidations'
import {
  canUserValidateSnapshot,
  formatSnapshotValidationMessage,
} from './lib/snapshotValidation'
import { AXE_META, MSG_CHANTIER_DROP_INTERDIT_AXE_MESURE } from './lib/axeMeta'
import './MaturityRoadmap.css'

function snapshotStatusLabelFr(status: string): string {
  switch (status) {
    case 'draft':
      return 'Brouillon'
    case 'in_review':
      return 'En revue'
    case 'closed':
      return 'Clôturé'
    default:
      return status
  }
}

/** Libellés courts pour tenir sur une ligne dans la grille des versions figées. */
function formatRevReviewersCount(n: number): string {
  if (n <= 0) return 'Aucun assigné'
  if (n === 1) return '1 assigné'
  return `${n} assignés`
}

const STATUT_LABEL: Record<JalonStatut, string> = {
  a_venir: 'À venir',
  en_cours: 'En cours',
  realise: 'Réalisé',
  bloque: 'Bloqué',
}

const FACETTE_OPTIONS: { value: JalonFacette; label: string }[] = [
  { value: 'CONCEPTUALISATION', label: 'Conceptualisation' },
  { value: 'FORMATION', label: 'Formation' },
  { value: 'ACQUISITION', label: 'Acquisition pratique' },
  { value: 'PRODUCTION', label: 'Production' },
  { value: 'COMMUNICATION', label: 'Communication' },
  { value: 'AUTRE', label: 'Autre' },
]

/**
 * Direction rattachée au membre (alignée sur Projets transformants / `users.direction_id`).
 * Pas de repli sur « la première direction » : évite d’afficher les roadmaps d’un autre CODIR.
 */
function resolveMemberDirectionId(dirs: Direction[], u: User | null): string | null {
  if (!u) return null
  if (u.direction_id) {
    const byId = dirs.find((d) => d.id === u.direction_id)
    if (byId) return byId.id
  }
  const want = u.direction_nom?.trim()
  if (want) {
    const byName = dirs.find(
      (d) => !d.is_transverse && directionDisplayNamesMatch(want, d.nom ?? ''),
    )
    if (byName) return byName.id
  }
  return null
}

export type MaturityRoadmapProps = {
  workspaceId: string
  /** Ouverture depuis un projet : ne coche que ce projet dans la légende. */
  focusProjetId?: string | null
  readOnly?: boolean
  onBack: () => void
}

type JalonDrawerMacroPciEntry = {
  key: string
  entiteType: 'direction' | 'autre'
  entiteNom: string
  personneNom: string | null
  isPilote: boolean
  isContributeur: boolean
  isInforme: boolean
  motivation: string | null
}

function pciRoleRank(input: { isPilote: boolean; isContributeur: boolean; isInforme: boolean }): number {
  if (input.isPilote) return 0
  if (input.isContributeur) return 1
  if (input.isInforme) return 2
  return 3
}

function toJalonDrawerMacroPciEntry(
  stakeholder: CanonicalStakeholder,
  row: { is_pilote: boolean; is_contributeur: boolean; is_informe: boolean; motivation: string | null } | null,
): JalonDrawerMacroPciEntry {
  return {
    key: stakeholder.key,
    entiteType: stakeholder.entite_type,
    entiteNom: stakeholder.entite_nom,
    personneNom: stakeholder.personne_nom,
    isPilote: Boolean(row?.is_pilote),
    isContributeur: Boolean(row?.is_contributeur),
    isInforme: Boolean(row?.is_informe),
    motivation: row?.motivation ?? null,
  }
}

export default function MaturityRoadmap({
  workspaceId,
  focusProjetId = null,
  readOnly = false,
  onBack,
}: MaturityRoadmapProps) {
  const [roadmapProjects, setRoadmapProjects] = useState<Projet[]>([])
  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([])
  const [chantiers, setChantiers] = useState<Awaited<ReturnType<typeof getProjetChantiers>>>([])
  const [jalonsByChantier, setJalonsByChantier] = useState<Record<string, Jalon[]>>({})
  const [directions, setDirections] = useState<Direction[]>([])
  const [loading, setLoading] = useState(true)
  /** Échec technique (réseau, RLS, etc.) — affiche l’aide script SQL en bas. */
  const [error, setError] = useState<string | null>(null)
  /** Aucun projet éligible : message métier uniquement, sans indiquer une panne Supabase. */
  const [eligibleEmptyInfo, setEligibleEmptyInfo] = useState<string | null>(null)
  const [chantierSaving, setChantierSaving] = useState(false)
  const [memberDirectionId, setMemberDirectionId] = useState<string | null>(null)
  const [memberDirectionName, setMemberDirectionName] = useState<string | null>(null)
  const [memberDirectionLabel, setMemberDirectionLabel] = useState<string | null>(null)
  const [workspaceRoadmapProjects, setWorkspaceRoadmapProjects] = useState<Projet[]>([])
  /** CODIR co-owner : direction porteuse dont il ouvre la roadmap transverse partagée. */
  const [viewDirectionId, setViewDirectionId] = useState<string | null>(null)
  const [validationState, setValidationState] = useState<SnapshotValidationState | null>(null)
  const [chantierModal, setChantierModal] = useState<{
    mode: 'create' | 'edit'
    chantierId: string | null
    /** Axe du bloc où la création a été lancée (type Processus / … / KPI). */
    axeForCreate?: Axe
  } | null>(null)
  const [axeFilter, setAxeFilter] = useState<'all' | Axe>('all')
  const [drawerJalonId, setDrawerJalonId] = useState<string | null>(null)
  const [drawerChantierId, setDrawerChantierId] = useState<string | null>(null)
  /** Jalon tout juste créé (évite un tiroir bloqué si le cache réseau était encore en cours). */
  const [drawerSeedJalon, setDrawerSeedJalon] = useState<Jalon | null>(null)
  const [quickAdd, setQuickAdd] = useState<{
    chantierId: string
    column: TimelineColumn
    axe: Axe
  } | null>(null)
  const [quickAddSaving, setQuickAddSaving] = useState(false)
  const [snapshotSaving, setSnapshotSaving] = useState(false)
  const [snapshotFeedback, setSnapshotFeedback] = useState<string | null>(null)
  const [snapshots, setSnapshots] = useState<RoadmapSnapshot[]>([])
  const [workspaceUsers, setWorkspaceUsers] = useState<User[]>([])
  const [currentAppUser, setCurrentAppUser] = useState<User | null>(null)
  const [reviewersDetail, setReviewersDetail] = useState<{
    snapshotId: string
    rows: RoadmapSnapshotReviewer[]
  } | null>(null)
  const [snapshotFeedbacks, setSnapshotFeedbacks] = useState<
    Array<{
      id: string
      kind: string
      codir_status: string | null
      reviewer_user_id: string
      comment: string | null
      constat: string | null
      proposition: string | null
      benefice: string | null
      version: number
    }>
  >([])
  const [reviewersBySnapshot, setReviewersBySnapshot] = useState<Record<string, number>>({})
  const [openingReview, setOpeningReview] = useState(false)
  const [openReviewDialog, setOpenReviewDialog] = useState<{
    snapshotId: string
    snapshotLabel: string
    audience: ReviewAudience
    selectedIds: string[]
  } | null>(null)
  const [reviewDeadlineDialog, setReviewDeadlineDialog] = useState<{
    snapshotId: string
    reviewerIds: string[]
    reopen: {
      snapshotLabel: string
      audience: ReviewAudience
      selectedIds: string[]
    }
  } | null>(null)
  const [validationDialogOpen, setValidationDialogOpen] = useState(false)
  const [transverseDialogOpen, setTransverseDialogOpen] = useState(false)
  const [arbitrateTarget, setArbitrateTarget] = useState<{ feedbackId: string; version: number } | null>(
    null,
  )
  /** `live` = grille éditable ; sinon id de snapshot (revue, arbitrage, cohérence métier). */
  const [snapshotFocusId, setSnapshotFocusId] = useState<'live' | string>('live')
  const [roadmapToast, setRoadmapToast] = useState<{
    message: string
    variant: 'error' | 'info' | 'warning'
  } | null>(null)
  useEffect(() => {
    if (!roadmapToast) return
    const t = window.setTimeout(() => setRoadmapToast(null), 4500)
    return () => window.clearTimeout(t)
  }, [roadmapToast])

  useEffect(() => {
    if (snapshotFocusId === 'live') return
    if (!snapshots.some((s) => s.id === snapshotFocusId)) {
      setSnapshotFocusId('live')
    }
  }, [snapshots, snapshotFocusId])

  const loadAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    setEligibleEmptyInfo(null)
    try {
      const [dirs, appUser] = await Promise.all([
        getWorkspaceDirections(workspaceId),
        getCurrentUser(),
      ])
      const users = await getWorkspaceUsers(workspaceId)
      setWorkspaceUsers(users)
      setCurrentAppUser(appUser ?? null)
      setDirections(dirs)
      const memberDirId = resolveMemberDirectionId(dirs, appUser)
      const dirLabel = memberDirId ? dirs.find((d) => d.id === memberDirId)?.nom ?? null : null
      setMemberDirectionId(memberDirId)
      setMemberDirectionName(appUser?.direction_nom?.trim() ? appUser.direction_nom.trim() : null)
      setMemberDirectionLabel(dirLabel)

      const restrictsRoadmapPerimeter = Boolean(
        appUser && (appUser.role === 'codir' || appUser.role === 'contributeur'),
      )

      const allEligible = await getRoadmapEligibleProjects(workspaceId)
      setWorkspaceRoadmapProjects(allEligible)
      const sharedExists =
        appUser?.role === 'codir' && memberDirId
          ? allEligible.some(
              (p) =>
                p.direction_id !== memberDirId &&
                (p.directions_contributrices ?? []).includes(memberDirId),
            )
          : false
      const effectiveViewDir = restrictsRoadmapPerimeter
        ? (viewDirectionId ?? memberDirId)
        : null
      const projects = restrictsRoadmapPerimeter
        ? allEligible.filter((p) => p.direction_id === effectiveViewDir)
        : allEligible

      if (projects.length === 0) {
        setRoadmapProjects([])
        setSelectedProjectIds([])
        setChantiers([])
        setJalonsByChantier({})
        if (restrictsRoadmapPerimeter && sharedExists && effectiveViewDir === memberDirId) {
          return
        }
        setEligibleEmptyInfo(
          restrictsRoadmapPerimeter
            ? memberDirId
              ? 'Aucun projet BUILD retenu pour le décideur et validé par lui dans votre périmètre (votre direction et les périmètres transverses). Utilisez Projets transformants pour soumettre un top 5, puis la Vue décideur pour valider avant d’éditer la roadmap.'
              : 'Aucun projet BUILD retenu et validé sur les périmètres transverses accessibles. Rattachez-vous à une direction dans votre profil si votre CODIR a un périmètre dédié, ou attendez des projets transverses validés.'
            : 'Aucun projet BUILD retenu pour le décideur et validé pour la roadmap. Créez un BUILD dans Projets transformants, retenez-le pour le décideur, puis validez-le dans la Vue décideur (section « Projets BUILD soumis pour la roadmap »).',
        )
        return
      }
      setRoadmapProjects(projects)
      const ids = projects.map((p) => p.id)
      const focus =
        focusProjetId && ids.includes(focusProjetId) ? [focusProjetId] : [...ids]
      setSelectedProjectIds(focus)

      const projectOrder = new Map(projects.map((p, i) => [p.id, i]))
      const allChs: Awaited<ReturnType<typeof getProjetChantiers>> = []
      const jMap: Record<string, Jalon[]> = {}
      await Promise.all(
        projects.map(async (p) => {
          const chs = await getProjetChantiers(p.id)
          for (const c of chs) {
            allChs.push(c)
          }
        }),
      )
      allChs.sort((a, b) => {
        const oa = projectOrder.get(a.projet_id) ?? 999
        const ob = projectOrder.get(b.projet_id) ?? 999
        if (oa !== ob) return oa - ob
        return a.ordre - b.ordre || a.created_at.localeCompare(b.created_at)
      })
      setChantiers(allChs)
      const byChantier = await getJalonsByChantierIds(allChs.map((c) => c.id))
      for (const c of allChs) {
        jMap[c.id] = byChantier[c.id] ?? []
      }
      setJalonsByChantier(jMap)
    } catch (e) {
      const msg =
        typeof e === 'object' && e && 'message' in e
          ? String((e as { message?: unknown }).message ?? '')
          : 'Erreur de chargement'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [workspaceId, focusProjetId, viewDirectionId])

  useEffect(() => {
    setViewDirectionId(null)
    setSnapshotFocusId('live')
  }, [workspaceId])

  useEffect(() => {
    void loadAll()
  }, [loadAll])

  const sharedTransverseDirections = useMemo(() => {
    if (!currentAppUser || currentAppUser.role !== 'codir' || !memberDirectionId) return []
    const map = new Map<string, string>()
    for (const p of workspaceRoadmapProjects) {
      if (!p.direction_id || p.direction_id === memberDirectionId) continue
      if ((p.directions_contributrices ?? []).includes(memberDirectionId)) {
        const nom = directions.find((d) => d.id === p.direction_id)?.nom ?? p.direction_id
        map.set(p.direction_id, nom)
      }
    }
    return [...map.entries()]
      .map(([id, nom]) => ({ id, nom }))
      .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
  }, [currentAppUser, memberDirectionId, workspaceRoadmapProjects, directions])

  const workspaceTransverseDirections = useMemo(() => {
    const set = new Set<string>()
    for (const p of workspaceRoadmapProjects) {
      if ((p.directions_contributrices?.length ?? 0) === 0) continue
      if (p.direction_id) set.add(p.direction_id)
      for (const id of p.directions_contributrices ?? []) set.add(id)
    }
    return set
  }, [workspaceRoadmapProjects])

  const scopedSnapshots = useMemo(() => {
    if (!currentAppUser) return snapshots
    if (currentAppUser.role !== 'codir' || !memberDirectionId) return snapshots
    const allowed = new Set([
      memberDirectionId,
      ...sharedTransverseDirections.map((d) => d.id),
    ])
    return snapshots.filter((s) => {
      if (s.direction_id) {
        return allowed.has(s.direction_id) || s.created_by === currentAppUser.id
      }
      if (s.validation_completed_at) {
        return s.created_by === currentAppUser.id
      }
      return (
        workspaceTransverseDirections.has(memberDirectionId) ||
        s.created_by === currentAppUser.id
      )
    })
  }, [
    snapshots,
    currentAppUser,
    memberDirectionId,
    sharedTransverseDirections,
    workspaceTransverseDirections,
  ])

  const effectiveViewDirectionId = viewDirectionId ?? memberDirectionId
  const viewDirectionLabel = effectiveViewDirectionId
    ? directions.find((d) => d.id === effectiveViewDirectionId)?.nom ?? null
    : null
  const isSharedTransverseView = Boolean(
    viewDirectionId && memberDirectionId && viewDirectionId !== memberDirectionId,
  )

  const dialogCandidates = useMemo(() => {
    if (!currentAppUser) return []
    if (currentAppUser.role === 'codir') {
      const viewDir = effectiveViewDirectionId
      return scopedSnapshots.filter(
        (s) => s.direction_id === viewDir || s.direction_id === null,
      )
    }
    return scopedSnapshots.filter((s) => s.direction_id === null)
  }, [currentAppUser, scopedSnapshots, effectiveViewDirectionId])

  const pendingDialogSnapshot =
    dialogCandidates.find((s) => s.status === 'draft' && !s.validation_completed_at) ?? null
  const readyDialogSnapshot =
    dialogCandidates.find((s) => s.status === 'draft' && s.validation_completed_at) ?? null

  useEffect(() => {
    let cancelled = false
    if (snapshotFocusId === 'live') {
      setValidationState(null)
      return
    }
    void getSnapshotValidationState(snapshotFocusId)
      .then((state) => {
        if (!cancelled) setValidationState(state)
      })
      .catch(() => {
        if (!cancelled) setValidationState(null)
      })
    return () => {
      cancelled = true
    }
  }, [snapshotFocusId, snapshots])

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const list = await listRoadmapSnapshots(workspaceId)
        if (cancelled) return
        setSnapshots(list)
        const reviewerCounts: Record<string, number> = {}
        const idsToFetch = new Set(list.slice(0, 5).map((s) => s.id))
        const inReviewSnap = list.find((x) => x.status === 'in_review')
        if (inReviewSnap) idsToFetch.add(inReviewSnap.id)
        for (const sid of idsToFetch) {
          try {
            const reviewers = await listSnapshotReviewers(sid)
            reviewerCounts[sid] = reviewers.length
          } catch {
            reviewerCounts[sid] = 0
          }
        }
        if (!cancelled) setReviewersBySnapshot((prev) => ({ ...prev, ...reviewerCounts }))
        const targetSnapshot = list.find((s) => s.status === 'in_review') ?? list[0]
        if (targetSnapshot) {
          const feedbacks = await listSnapshotFeedbacks(targetSnapshot.id)
          if (!cancelled) setSnapshotFeedbacks(feedbacks)
        } else {
          setSnapshotFeedbacks([])
        }
      } catch {
        if (!cancelled) {
          setSnapshots([])
          setSnapshotFeedbacks([])
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [workspaceId])

  const projectsById = useMemo(
    () => new Map(roadmapProjects.map((p) => [p.id, p])),
    [roadmapProjects],
  )

  const visibleChantiers = useMemo(
    () => chantiers.filter((c) => selectedProjectIds.includes(c.projet_id)),
    [chantiers, selectedProjectIds],
  )

  const pciMatrix = usePciMatrix({
    loadMode: 'roadmap',
    chantiers: visibleChantiers,
    workspaceId,
    workspaceDirections: directions,
    readOnly,
    onDirectionCreated: async () => {
      const dirs = await getWorkspaceDirections(workspaceId)
      setDirections(dirs)
    },
  })

  const projectColorById = useMemo(
    () => assignRoadmapProjectColors(roadmapProjects.map((p) => p.id)),
    [roadmapProjects],
  )

  const projetNomById = useMemo(() => {
    const m: Record<string, string> = {}
    for (const p of roadmapProjects) {
      m[p.id] = p.nom
    }
    return m
  }, [roadmapProjects])

  /** Aligné sur `RoadmapTimelineGrid` (colonnes temps stables pour la session). */
  const roadmapTimeColumns = useMemo(() => buildTimelineColumns(new Date()), [])

  function toggleLegendProject(id: string) {
    setSelectedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  function selectAllLegendProjects() {
    setSelectedProjectIds(roadmapProjects.map((p) => p.id))
  }

  function deselectAllLegendProjects() {
    setSelectedProjectIds([])
  }

  const refreshChantierJalons = useCallback(async (chantierId: string) => {
    const list = await getChantierJalons(chantierId)
    setJalonsByChantier((prev) => ({ ...prev, [chantierId]: list }))
  }, [])

  const pushRoadmapToast = useCallback((message: string, variant: 'error' | 'info' | 'warning') => {
    setRoadmapToast({ message, variant })
  }, [])

  const handleChantierAxisChange = useCallback(
    async (chantierId: string, newAxe: Axe) => {
      if (readOnly) return
      if (newAxe === 'KPI') {
        pushRoadmapToast(MSG_CHANTIER_DROP_INTERDIT_AXE_MESURE, 'error')
        return
      }
      const c = chantiers.find((x) => x.id === chantierId)
      const resolved = c?.axe != null && String(c.axe).trim() !== '' ? c.axe : null
      if (resolved !== null && resolved === newAxe) return
      try {
        const updated = await updateChantier(chantierId, { axe: newAxe })
        const jalons = await getChantierJalons(chantierId)
        await Promise.all(jalons.map((j) => updateJalon(j.id, { axe: newAxe })))
        await refreshChantierJalons(chantierId)
        setChantiers((prev) => prev.map((x) => (x.id === chantierId ? { ...x, ...updated } : x)))
        pushRoadmapToast(`Chantier déplacé vers ${AXE_META[newAxe].title}.`, 'info')
      } catch (e) {
        const msg =
          typeof e === 'object' && e !== null && 'message' in e
            ? String((e as { message?: unknown }).message ?? '').trim()
            : ''
        pushRoadmapToast(msg || 'Erreur lors du déplacement du chantier.', 'error')
      }
    },
    [readOnly, chantiers, pushRoadmapToast, refreshChantierJalons],
  )

  const handleJalonDateChange = useCallback(
    async (jalonId: string, targetColumnKey: string) => {
      if (readOnly) return
      let jalon: Jalon | null = null
      let chantierId: string | null = null
      for (const [chId, list] of Object.entries(jalonsByChantier)) {
        const j = list.find((x) => x.id === jalonId)
        if (j) {
          jalon = j
          chantierId = chId
          break
        }
      }
      if (!jalon || !chantierId) {
        pushRoadmapToast('Jalon introuvable.', 'error')
        return
      }
      const { mois, annee } = monthYearFromTimelineColumnKey(targetColumnKey, roadmapTimeColumns)
      if (mois == null || annee == null) {
        pushRoadmapToast('Période cible invalide.', 'error')
        return
      }
      const sameAxe = (jalonsByChantier[chantierId] ?? []).filter((x) => x.axe === jalon.axe)
      for (const other of sameAxe) {
        if (other.id === jalonId) continue
        const k = assignJalonToColumn(other, roadmapTimeColumns)
        if (k === targetColumnKey) {
          pushRoadmapToast(
            'Cette période contient déjà un jalon. Libérez la cellule ou choisissez une autre période.',
            'warning',
          )
          return
        }
      }
      try {
        await updateJalon(jalonId, { mois_cible: mois, annee_cible: annee })
        await recalculateOrdreSequentielForChantierAxe(chantierId, jalon.axe)
        await refreshChantierJalons(chantierId)
      } catch (e) {
        const msg =
          typeof e === 'object' && e !== null && 'message' in e
            ? String((e as { message?: unknown }).message ?? '').trim()
            : ''
        pushRoadmapToast(msg || 'Erreur lors du déplacement du jalon.', 'error')
      }
    },
    [readOnly, jalonsByChantier, roadmapTimeColumns, pushRoadmapToast, refreshChantierJalons],
  )

  async function handleChantierModalSubmit(projetId: string, nom: string) {
    if (readOnly) return
    setChantierSaving(true)
    try {
      if (chantierModal?.mode === 'edit' && chantierModal.chantierId) {
        await updateChantierAndReparentProject(chantierModal.chantierId, { nom, projet_id: projetId })
        setSelectedProjectIds((prev) => (prev.includes(projetId) ? prev : [...prev, projetId]))
        setChantierModal(null)
        await loadAll()
        return
      }
      const axeForCreate = chantierModal?.axeForCreate
      if (axeForCreate == null) {
        window.alert(
          'L’axe du chantier est obligatoire. Fermez cette fenêtre et utilisez la ligne en bas du bloc d’axe souhaité (Processus / Métier, Organisation, Leviers d’exécution ou Mesure des effets).',
        )
        return
      }
      const sameCh = chantiers.filter((c) => c.projet_id === projetId && c.axe === axeForCreate)
      const ordre = (sameCh.reduce((m, c) => Math.max(m, c.ordre), 0) || 0) + 1
      const c = await createChantier({
        projet_id: projetId,
        workspace_id: workspaceId,
        nom,
        ordre,
        axe: axeForCreate,
      })
      setSelectedProjectIds((prev) => (prev.includes(projetId) ? prev : [...prev, projetId]))
      setChantierModal(null)
      setChantiers((prev) => {
        const created = { ...c, axe: c.axe ?? axeForCreate }
        const next = [...prev, created]
        const order = new Map(roadmapProjects.map((p, i) => [p.id, i]))
        return next.sort((a, b) => {
          const oa = order.get(a.projet_id) ?? 999
          const ob = order.get(b.projet_id) ?? 999
          if (oa !== ob) return oa - ob
          return a.ordre - b.ordre || a.created_at.localeCompare(b.created_at)
        })
      })
      setJalonsByChantier((prev) => ({ ...prev, [c.id]: [] }))
    } catch (e) {
      const msg =
        typeof e === 'object' && e !== null && 'message' in e
          ? String((e as { message?: unknown }).message ?? '').trim()
          : ''
      window.alert(msg || 'Impossible de créer le chantier.')
    } finally {
      setChantierSaving(false)
    }
  }

  async function handleChantierModalDelete() {
    if (readOnly || !chantierModal || chantierModal.mode !== 'edit' || !chantierModal.chantierId) return
    if (!window.confirm('Supprimer ce chantier et tous ses jalons ?')) return
    setChantierSaving(true)
    try {
      await deleteChantier(chantierModal.chantierId)
      setChantierModal(null)
      await loadAll()
    } catch (e) {
      const msg =
        typeof e === 'object' && e !== null && 'message' in e
          ? String((e as { message?: unknown }).message ?? '').trim()
          : ''
      window.alert(msg || 'Impossible de supprimer le chantier.')
    } finally {
      setChantierSaving(false)
    }
  }

  async function handleQuickAddSubmit(data: {
    nom: string
    axe: Axe
    mois_cible: number | null
    annee_cible: number | null
  }) {
    if (!quickAdd || readOnly) return
    const { chantierId } = quickAdd
    const ch = chantiers.find((c) => c.id === chantierId)
    const proj = ch ? projectsById.get(ch.projet_id) : undefined
    if (!ch || !proj) return
    /** Jalons : même axe que le chantier si typé ; sinon axe de la case (chantiers historiques). */
    const axe = ch.axe ?? quickAdd.axe
    setQuickAddSaving(true)
    try {
      const j = await createJalon({
        chantier_id: chantierId,
        axe,
        nom: data.nom,
        mois_cible: data.mois_cible,
        annee_cible: data.annee_cible,
        direction_id: proj.direction_id,
        projet_id: proj.id,
        workspace_id: workspaceId,
      })
      setQuickAdd(null)
      setDrawerSeedJalon(j)
      setDrawerChantierId(chantierId)
      setDrawerJalonId(j.id)
      await refreshChantierJalons(chantierId)
    } catch (e) {
      const msg =
        typeof e === 'object' && e !== null && 'message' in e
          ? String((e as { message?: unknown }).message ?? '').trim()
          : ''
      window.alert(msg || 'Impossible de créer le jalon.')
    } finally {
      setQuickAddSaving(false)
    }
  }

  function suggestedVersionLabel(): string {
    const now = new Date()
    const monthLabel = now.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
    return `V${scopedSnapshots.length + 1} ${monthLabel}`
  }

  function openValidationDialog() {
    if (snapshotSaving || readOnly) return
    setSnapshotFeedback(null)
    const focusedInCandidates =
      snapshotFocusId !== 'live'
        ? dialogCandidates.find((s) => s.id === snapshotFocusId) ?? null
        : null
    const pending = dialogCandidates.find(
      (s) => s.status === 'draft' && !s.validation_completed_at,
    )
    const target = focusedInCandidates ?? pending ?? dialogCandidates[0] ?? null
    if (target) {
      if (snapshotFocusId !== target.id) setValidationState(null)
      setSnapshotFocusId(target.id)
    } else if (snapshotFocusId !== 'live') {
      setValidationState(null)
      setSnapshotFocusId('live')
    }
    setValidationDialogOpen(true)
  }

  function handleSelectRoadmapDirection(directionId: string | null) {
    setViewDirectionId(directionId)
    setSnapshotFocusId('live')
    setValidationState(null)
    setTransverseDialogOpen(false)
    setValidationDialogOpen(false)
  }

  async function reloadSnapshots() {
    const list = await listRoadmapSnapshots(workspaceId)
    setSnapshots(list)
    return list
  }

  async function persistFreezeRoadmapSnapshot(label: string) {
    if (snapshotSaving) return
    try {
      setSnapshotSaving(true)
      const selectedProjectId = selectedProjectIds.length === 1 ? selectedProjectIds[0] : null
      const directionId = currentAppUser?.role === 'codir' ? memberDirectionId : null
      const result = await createRoadmapSnapshot({
        workspaceId,
        directionId,
        projetId: selectedProjectId,
        label,
      })
      await reloadSnapshots()
      setSnapshotFocusId(result.snapshot.id)
      setValidationState(result.validation)
      if (result.validation.completed_at) {
        setSnapshotFeedback(`Version figée : ${label}`)
      } else {
        setSnapshotFeedback(formatSnapshotValidationMessage(result.validation))
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible de créer le snapshot roadmap'
      setSnapshotFeedback(message)
    } finally {
      setSnapshotSaving(false)
    }
  }

  async function handleValidateFocusedSnapshot() {
    if (snapshotFocusId === 'live' || snapshotSaving) return
    try {
      setSnapshotSaving(true)
      const state = await validateSnapshotVersion(snapshotFocusId)
      setValidationState(state)
      await reloadSnapshots()
      setSnapshotFeedback(
        state.completed_at
          ? 'Validation enregistrée — version figée, prête pour la revue.'
          : 'Validation enregistrée — en attente des autres CODIR co-owners.',
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible de valider cette version'
      setSnapshotFeedback(message)
    } finally {
      setSnapshotSaving(false)
    }
  }

  async function handleGrantValidationWaiver(missingDirectionId: string) {
    if (snapshotFocusId === 'live' || snapshotSaving) return
    try {
      setSnapshotSaving(true)
      const state = await grantSnapshotValidationWaiver(snapshotFocusId, missingDirectionId)
      setValidationState(state)
      await reloadSnapshots()
      setSnapshotFeedback(
        state.completed_at
          ? 'Dérogation tracée accordée — version figée, prête pour la revue.'
          : 'Dérogation tracée accordée.',
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible d’accorder la dérogation'
      setSnapshotFeedback(message)
    } finally {
      setSnapshotSaving(false)
    }
  }

  async function handleOpenReview(snapshotIdOverride?: string) {
    if (readOnly || openingReview) return
    const snapshotId =
      snapshotIdOverride ??
      (snapshotFocusId !== 'live'
        ? snapshotFocusId
        : (scopedSnapshots.find((s) => s.status === 'in_review')?.id ??
            scopedSnapshots[0]?.id ??
            null))
    if (!snapshotId) {
      setSnapshotFeedback('Figez d’abord une version de roadmap pour ouvrir une revue.')
      return
    }
    const snapshot = snapshots.find((item) => item.id === snapshotId)
    if (snapshot && !snapshot.validation_completed_at) {
      setSnapshotFeedback(
        'Impossible d’ouvrir la revue : la version n’est pas figée (validations CODIR co-owners incomplètes).',
      )
      return
    }
    try {
      setOpeningReview(true)
      const [items, projets] = await Promise.all([
        listRoadmapSnapshotItems(snapshotId),
        getProjetsForWorkspace(workspaceId),
      ])
      const audience = buildReviewAudience({
        items,
        projets,
        users: workspaceUsers,
        memberDirectionId,
        directions,
      })
      setOpenReviewDialog({
        snapshotId,
        snapshotLabel: snapshot?.label?.trim() || 'Version figée',
        audience,
        selectedIds: [],
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible de préparer la revue'
      setSnapshotFeedback(message)
    } finally {
      setOpeningReview(false)
    }
  }

  async function completeOpenReview(
    snapshotId: string,
    reviewerIds: string[],
    reviewDeadline: string | null,
  ) {
    try {
      const me = await getCurrentUser()
      await openSnapshotReview({
        snapshotId,
        reviewerUserIds: reviewerIds,
        invitedBy: me?.id ?? null,
        invitedByEmail: me?.email ?? null,
        reviewDeadline,
      })
      const reviewerUrl = `${window.location.origin}/review/${snapshotId}`
      const list = await listRoadmapSnapshots(workspaceId)
      setSnapshots(list)
      const openedLabel =
        list.find((item) => item.id === snapshotId)?.label?.trim() || 'cette version'
      let copied = false
      try {
        await navigator.clipboard.writeText(reviewerUrl)
        copied = true
      } catch {
        copied = false
      }
      const sent: string[] = []
      const failed: { name: string; reason: string }[] = []
      for (const reviewerId of reviewerIds) {
        const member = workspaceUsers.find((user) => user.id === reviewerId)
        const name =
          [member?.prenom, member?.nom].filter(Boolean).join(' ').trim() ||
          member?.email?.trim() ||
          'Une personne'
        const email = member?.email?.trim()
        if (!email) {
          failed.push({ name, reason: 'e-mail manquant' })
          continue
        }
        try {
          await sendReviewAccessEmail(email, snapshotId)
          try {
            await markReviewerInvitationSent(snapshotId, reviewerId)
          } catch {
            /* la date d'envoi ne doit pas bloquer l'invitation */
          }
          sent.push(name)
        } catch (error) {
          failed.push({ name, reason: reviewEmailFailureReason(error) })
        }
      }
      const traced = await insertAuditEvent({
        workspace_id: workspaceId,
        action: 'snapshot_review_opened',
        payload: {
          snapshot_id: snapshotId,
          reviewer_ids: reviewerIds,
          deadline: reviewDeadline,
        },
      })
      setSnapshotFeedback(
        formatReviewOpenResult({
          label: openedLabel,
          copied,
          link: reviewerUrl,
          sent,
          failed,
          traced,
        }),
      )
      const idsToFetch = new Set(list.slice(0, 5).map((s) => s.id))
      const openedInReview = list.find((x) => x.status === 'in_review')
      if (openedInReview) idsToFetch.add(openedInReview.id)
      const merged: Record<string, number> = {}
      for (const sid of idsToFetch) {
        try {
          const reviewers = await listSnapshotReviewers(sid)
          merged[sid] = reviewers.length
        } catch {
          merged[sid] = 0
        }
      }
      setReviewersBySnapshot((prev) => ({ ...prev, ...merged }))
      await refreshReviewersDetail(snapshotId)
      const targetSnapshot = list.find((s) => s.status === 'in_review') ?? list[0]
      if (targetSnapshot) {
        const feedbacks = await listSnapshotFeedbacks(targetSnapshot.id)
        setSnapshotFeedbacks(feedbacks)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Impossible d’ouvrir la revue'
      setSnapshotFeedback(msg)
    }
  }

  async function handleArbitrateFeedback(status: ArbitrableStatus, motivation: string) {
    if (readOnly || !arbitrateTarget) return
    const feedback = snapshotFeedbacks.find((item) => item.id === arbitrateTarget.feedbackId)
    if (!feedback) throw new Error('Retour introuvable : rechargez la page et réessayez.')
    if (feedback.kind === 'reaction') {
      throw new Error('Une réaction ne s’arbitre pas : seul « lu / non lu » s’applique.')
    }
    const me = await getCurrentUser()
    await arbitrateFeedback(
      feedback.id,
      status,
      motivation,
      me?.id ?? null,
      arbitrateTarget.version,
    )
    if (snapshots.length > 0) {
      const targetSnapshot = snapshots.find((s) => s.status === 'in_review') ?? snapshots[0]
      const feedbacks = await listSnapshotFeedbacks(targetSnapshot.id)
      setSnapshotFeedbacks(feedbacks)
    }
    setSnapshotFeedback('Arbitrage enregistré.')
    setArbitrateTarget(null)
  }

  async function openDrawer(jalon: Jalon, chantierId: string) {
    setDrawerSeedJalon(null)
    setDrawerChantierId(chantierId)
    setDrawerJalonId(jalon.id)
  }

  const drawerChantier = drawerChantierId
    ? chantiers.find((c) => c.id === drawerChantierId)
    : null
  const drawerProjetId = drawerChantier?.projet_id ?? ''
  const drawerProjetNom = drawerProjetId ? projectsById.get(drawerProjetId)?.nom ?? '' : ''
  const { canonicalStakeholders, getRowFor } = pciMatrix
  const drawerMacroPciEntries = useMemo<JalonDrawerMacroPciEntry[]>(() => {
    if (!drawerChantierId) return []
    return canonicalStakeholders.map((stakeholder) =>
      toJalonDrawerMacroPciEntry(stakeholder, getRowFor(drawerChantierId, stakeholder.key)),
    )
  }, [drawerChantierId, canonicalStakeholders, getRowFor])

  /** Snapshots dont la revue est encore ouverte (peut être > 1 si plusieurs figements + ouvertures). */
  const snapshotsInReview = useMemo(
    () => scopedSnapshots.filter((s) => s.status === 'in_review'),
    [scopedSnapshots],
  )

  /** Référence principale pour le bandeau : le plus récent en revue (liste déjà triée du plus récent au plus ancien). */
  const activeReviewSnapshot = snapshotsInReview[0] ?? null

  const refreshReviewersDetail = useCallback(async (snapshotId: string) => {
    const rows = await listSnapshotReviewers(snapshotId)
    setReviewersDetail({ snapshotId, rows })
    setReviewersBySnapshot((prev) => ({ ...prev, [snapshotId]: rows.length }))
    return rows
  }, [])

  useEffect(() => {
    const sid = activeReviewSnapshot?.id
    if (!sid) {
      setReviewersDetail(null)
      return
    }
    void refreshReviewersDetail(sid).catch(() => {
      setReviewersDetail({ snapshotId: sid, rows: [] })
    })
  }, [activeReviewSnapshot?.id, refreshReviewersDetail])

  function canManageSnapshotReview(snapshot: (typeof snapshots)[number] | null): boolean {
    if (!snapshot || !currentAppUser) return false
    if (currentAppUser.is_platform_superadmin) return true
    if (currentAppUser.role === 'admin' || currentAppUser.role === 'consultant') return true
    return (
      (currentAppUser.role === 'codir' || currentAppUser.role === 'pilote') &&
      snapshot.created_by === currentAppUser.id
    )
  }

  const focusedSnapshot =
    snapshotFocusId !== 'live'
      ? (scopedSnapshots.find((s) => s.id === snapshotFocusId) ?? null)
      : null
  const canGrantWaiver = Boolean(
    currentAppUser &&
      focusedSnapshot &&
      focusedSnapshot.status === 'draft' &&
      !focusedSnapshot.validation_completed_at &&
      (currentAppUser.is_platform_superadmin ||
        currentAppUser.role === 'admin' ||
        currentAppUser.role === 'consultant'),
  )
  const canValidateFocused = canUserValidateSnapshot({
    state: validationState,
    userId: currentAppUser?.id ?? null,
    memberDirectionId,
    snapshotStatus: focusedSnapshot?.status ?? '',
    snapshotCompletedAt: focusedSnapshot?.validation_completed_at ?? null,
  })
  const canCreateVersion = Boolean(
    currentAppUser &&
      !(currentAppUser.role === 'codir' && isSharedTransverseView),
  )
  const headerActionLabel = pendingDialogSnapshot
    ? currentAppUser?.role === 'codir'
      ? 'Valider la version en attente'
      : 'Suivre la validation'
    : canCreateVersion
      ? 'Valider / figer la version'
      : dialogCandidates.length > 0
        ? 'Voir la version'
        : null

  async function handleReopenReviewer(snapshotId: string, userId: string) {
    try {
      await reopenSnapshotReviewer(snapshotId, userId)
      await refreshReviewersDetail(snapshotId)
      setSnapshotFeedback('La revue du participant a été rouverte.')
    } catch (err) {
      setSnapshotFeedback(err instanceof Error ? err.message : 'Impossible de rouvrir la revue du participant')
    }
  }

  async function handleRemoveReviewer(snapshotId: string, userId: string) {
    if (!window.confirm('Retirer ce participant de la revue ? Ses retours restent supprimés avec son assignation.')) return
    try {
      await removeSnapshotReviewer(snapshotId, userId)
      await refreshReviewersDetail(snapshotId)
      setSnapshotFeedback('Participant retiré de la revue.')
    } catch (err) {
      setSnapshotFeedback(err instanceof Error ? err.message : 'Impossible de retirer le participant')
    }
  }

  async function handleCloseReview() {
    if (readOnly) return
    const toClose = scopedSnapshots.filter((s) => s.status === 'in_review')
    if (toClose.length === 0) return
    if (
      !window.confirm(
        toClose.length > 1
          ? `Fermer les ${toClose.length} revues encore indiquées comme ouvertes ? Les campagnes ne seront plus actives pour les participants.`
          : 'Fermer la revue ? La campagne ne sera plus indiquée comme ouverte pour les participants.',
      )
    )
      return
    try {
      for (const snap of toClose) {
        await closeSnapshotReview(snap.id)
      }
      const list = await listRoadmapSnapshots(workspaceId)
      setSnapshots(list)
      const idsToFetch = new Set(list.slice(0, 5).map((s) => s.id))
      const inReviewSnap = list.find((x) => x.status === 'in_review')
      if (inReviewSnap) idsToFetch.add(inReviewSnap.id)
      const merged: Record<string, number> = {}
      for (const sid of idsToFetch) {
        try {
          const reviewers = await listSnapshotReviewers(sid)
          merged[sid] = reviewers.length
        } catch {
          merged[sid] = 0
        }
      }
      setReviewersBySnapshot((prev) => ({ ...prev, ...merged }))
      const targetSnapshot = list.find((s) => s.status === 'in_review') ?? list[0]
      if (targetSnapshot) {
        const feedbacks = await listSnapshotFeedbacks(targetSnapshot.id)
        setSnapshotFeedbacks(feedbacks)
      } else {
        setSnapshotFeedbacks([])
      }
      setSnapshotFeedback('Revue fermée.')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Impossible de fermer la revue'
      setSnapshotFeedback(msg)
    }
  }

  if (loading) {
    return (
      <div className="mr-root">
        <p className="mr-muted">Chargement de la roadmap…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mr-root">
        <button type="button" className="mr-back" onClick={onBack}>
          ← Retour aux projets
        </button>
        <div className="mr-error" role="alert">
          {error}
          <p className="mr-hint" style={{ marginTop: 8 }}>
            Vérifiez que le script SQL « maturity roadmap phase 1 » a bien été appliqué sur Supabase.
          </p>
        </div>
      </div>
    )
  }

  if (eligibleEmptyInfo) {
    return (
      <div className="mr-root">
        <button type="button" className="mr-back" onClick={onBack}>
          ← Retour aux projets
        </button>
        <div className="mr-error mr-error--info" role="status">
          {eligibleEmptyInfo}
        </div>
      </div>
    )
  }

  return (
    <div className="mr-root">
      <button type="button" className="mr-back" onClick={onBack}>
        ← Retour aux projets
      </button>
      <div className="mr-title-row">
        <h1 className="mr-title">Maturity Roadmap</h1>
        {!readOnly && currentAppUser?.role === 'codir' && (sharedTransverseDirections.length > 0 || isSharedTransverseView) && (
          <div className="mr-scope-switch" role="group" aria-label="Périmètre de roadmap">
            <button
              type="button"
              className={`mr-scope-switch__btn ${!isSharedTransverseView ? 'mr-scope-switch__btn--active' : ''}`}
              onClick={() => handleSelectRoadmapDirection(null)}
            >
              Ma direction
            </button>
            {sharedTransverseDirections.length === 1 ? (
              <button
                type="button"
                className={`mr-scope-switch__btn ${isSharedTransverseView ? 'mr-scope-switch__btn--active' : ''}`}
                onClick={() => handleSelectRoadmapDirection(sharedTransverseDirections[0].id)}
              >
                Transverse · {sharedTransverseDirections[0].nom}
              </button>
            ) : (
              <button
                type="button"
                className={`mr-scope-switch__btn ${isSharedTransverseView ? 'mr-scope-switch__btn--active' : ''}`}
                onClick={() => setTransverseDialogOpen(true)}
              >
                {isSharedTransverseView
                  ? `Transverse · ${viewDirectionLabel ?? 'Choisir'}`
                  : 'Transverse · Choisir'}
              </button>
            )}
          </div>
        )}
        {!readOnly && headerActionLabel && (
          <button
            type="button"
            className="mr-btn-primary mr-title-row__action"
            onClick={openValidationDialog}
            disabled={snapshotSaving}
          >
            {headerActionLabel}
          </button>
        )}
      </div>
      {!readOnly && isSharedTransverseView && (
        <p className="mr-scope-hint">
          Vous éditez la roadmap transverse partagée — mêmes chantiers et jalons pour tous ses co-owners.
        </p>
      )}
      {!readOnly && pendingDialogSnapshot ? (
        <div className="mr-status-banner mr-status-banner--info" role="status">
          <span>
            <strong>{pendingDialogSnapshot.label}</strong> · en attente de validation des co-owners.
          </span>
          <button type="button" className="mr-toolbar__link" onClick={openValidationDialog}>
            Voir la validation
          </button>
        </div>
      ) : !readOnly && readyDialogSnapshot && !activeReviewSnapshot ? (
        <div className="mr-status-banner mr-status-banner--ok" role="status">
          <span>
            <strong>{readyDialogSnapshot.label}</strong> · version figée
            {canManageSnapshotReview(readyDialogSnapshot) ? ' — prête pour la revue.' : '.'}
          </span>
          <div className="mr-status-banner__actions">
            {canManageSnapshotReview(readyDialogSnapshot) && (
              <button
                type="button"
                className="mr-btn-open-review"
                disabled={openingReview || snapshotSaving}
                onClick={() => {
                  setSnapshotFocusId(readyDialogSnapshot.id)
                  void handleOpenReview(readyDialogSnapshot.id)
                }}
              >
                {openingReview ? 'Préparation…' : 'Ouvrir la revue'}
              </button>
            )}
            <button type="button" className="mr-toolbar__link" onClick={openValidationDialog}>
              Voir la version
            </button>
          </div>
        </div>
      ) : null}
      {(!readOnly || scopedSnapshots.length > 0) && (
        <details className="mr-versions-accordion">
          <summary className="mr-versions-accordion__summary">Historique des versions & revue</summary>
          <div className="mr-versions-accordion__body">
            {!readOnly && (
              <div className="mr-snapshot-toolbar">
                <div className="mr-snapshot-toolbar__top">
                  <div className="mr-snapshot-toolbar__version">
                    <span id="mr-snapshot-version-label">Version roadmap</span>
                    <select
                      id="mr-snapshot-version"
                      aria-labelledby="mr-snapshot-version-label"
                      value={snapshotFocusId}
                      onChange={(e) => {
                        const v = e.target.value
                        setSnapshotFocusId(v === 'live' ? 'live' : v)
                      }}
                    >
                      <option value="live">Roadmap en cours (édition)</option>
                      {scopedSnapshots.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label} · {snapshotStatusLabelFr(s.status)} ·{' '}
                          {new Date(s.created_at).toLocaleDateString('fr-FR')}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mr-snapshot-toolbar__feedback-row" aria-live="polite">
                  {snapshotFeedback ? (
                    <span
                      className={
                        snapshotFeedback === 'Revue fermée.'
                          ? 'mr-snapshot-toolbar__feedback mr-snapshot-toolbar__feedback--closed'
                          : 'mr-muted mr-snapshot-toolbar__feedback'
                      }
                    >
                      {snapshotFeedback}
                    </span>
                  ) : (
                    <span className="mr-snapshot-toolbar__feedback-slot" aria-hidden="true" />
                  )}
                </div>
                {activeReviewSnapshot ? (
                  <div
                    className="mr-review-banner"
                    role="region"
                    aria-labelledby="mr-review-banner-title"
                  >
                    <div className="mr-review-banner__head">
                      <h2 id="mr-review-banner-title" className="mr-review-banner__title">
                        Revue collective
                      </h2>
                      <p className="mr-review-banner__snapshot-label">{activeReviewSnapshot.label}</p>
                      {snapshotsInReview.length > 1 ? (
                        <p className="mr-review-banner__multi">
                          + {snapshotsInReview.length - 1} autre(s) version(s) encore en revue — « Fermer la revue » les
                          clôture toutes.
                        </p>
                      ) : null}
                      {canManageSnapshotReview(activeReviewSnapshot) && (
                        <button
                          type="button"
                          className="mr-btn-review-close"
                          onClick={() => {
                            void handleCloseReview()
                          }}
                          disabled={snapshotSaving}
                        >
                          Fermer la revue
                        </button>
                      )}
                    </div>
                    <ul className="mr-review-banner__stats">
                      <li>
                        <span className="mr-review-banner__k">Reviewers</span>
                        <span className="mr-review-banner__v">
                          {reviewersBySnapshot[activeReviewSnapshot.id] ?? '—'}
                        </span>
                      </li>
                      <li>
                        <span className="mr-review-banner__k">Deadline</span>
                        <span className="mr-review-banner__v">
                          {activeReviewSnapshot.review_deadline
                            ? formatDeadlinePreview(activeReviewSnapshot.review_deadline)
                            : '—'}
                        </span>
                      </li>
                      <li>
                        <span className="mr-review-banner__k">Lien reviewers</span>
                        <button
                          type="button"
                          className="mr-review-banner__copy"
                          onClick={() => {
                            const reviewerUrl = `${window.location.origin}/review/${activeReviewSnapshot.id}`
                            void navigator.clipboard?.writeText(reviewerUrl)
                            setSnapshotFeedback('Lien copié dans le presse-papiers.')
                          }}
                        >
                          Copier le lien
                        </button>
                      </li>
                    </ul>
                  </div>
                ) : null}
                {snapshotFocusId !== 'live' ? (
                  <p className="mr-snapshot-toolbar__hint">
                    La grille affiche toujours la roadmap éditable ; la sélection indique la version figée utilisée pour les
                    actions revue et, plus tard, les rattachements PAE / plans de charge.
                  </p>
                ) : null}
              </div>
            )}
            {scopedSnapshots.length > 0 && (
              <div className="mr-recent-snapshots">
                <p className="mr-recent-snapshots__title">Dernières versions figées</p>
                <ul className="mr-recent-snapshots__list">
                  {scopedSnapshots.slice(0, 3).map((s) => {
                    const n = reviewersBySnapshot[s.id] ?? 0
                    const created = new Date(s.created_at).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })
                    const focused = snapshotFocusId === s.id
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          className="mr-recent-snapshots__row"
                          onClick={() => {
                            setSnapshotFocusId(s.id)
                          }}
                          aria-current={focused ? 'true' : undefined}
                          aria-label={`Afficher « ${s.label} » dans le menu Version roadmap`}
                        >
                          <span className="mr-recent-snapshots__label">{s.label}</span>
                          <span className="mr-recent-snapshots__date">{created}</span>
                          <span className="mr-recent-snapshots__status">{snapshotStatusLabelFr(s.status)}</span>
                          <span className="mr-recent-snapshots__reviewers">{formatRevReviewersCount(n)}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
                <p className="mr-recent-snapshots__hint">
                  Cliquez une ligne pour l’aligner sur le menu « Version roadmap » (ci-dessus dans ce panneau).
                </p>
              </div>
            )}
          </div>
        </details>
      )}
      <div className="mr-help-block">
        <p className="mr-sub-lead">
          {(viewDirectionLabel ?? memberDirectionLabel) ? (
            <>
              Direction : <strong>{viewDirectionLabel ?? memberDirectionLabel}</strong>
              {isSharedTransverseView ? ' (roadmap transverse co-détenue)' : ''}
              {' — '}
            </>
          ) : null}
          {roadmapProjects.length} projet{roadmapProjects.length > 1 ? 's' : ''} transformant
          {roadmapProjects.length > 1 ? 's' : ''}.
        </p>
        <ul className="mr-help-list">
          <li>Cochez les projets dans la légende ci-dessous (couleurs sur la grille).</li>
          <li>Choisissez ensuite l’axe affiché.</li>
          <li>
            Cliquez sur l’intitulé d’une ligne (ou sur la ligne dédiée en bas de chaque axe) pour le nom et le
            rattachement au projet.
          </li>
          <li>
            Vous pouvez aussi <strong>glisser-déposer l’intitulé du chantier</strong> vers une autre ligne d’axe
            (Processus / Métier, Organisation ou Leviers d’exécution) pour déplacer tout le chantier.
          </li>
          <li>
            L’axe <strong>Mesure des effets &amp; indicateurs de suivi</strong> reste réservé aux jalons
            synchronisés automatiquement.
          </li>
        </ul>
      </div>
      {activeReviewSnapshot && reviewersDetail?.snapshotId === activeReviewSnapshot.id && reviewersDetail.rows.length > 0 && (
        <div className="mr-panel" style={{ marginBottom: 16 }}>
          <h3 style={{ margin: '0 0 8px' }}>Participants de la revue ouverte</h3>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8 }}>
            {reviewersDetail.rows.map((r) => {
              const member = workspaceUsers.find((u) => u.id === r.user_id)
              const name =
                [member?.prenom, member?.nom].filter(Boolean).join(' ').trim() ||
                member?.email ||
                r.user_id
              const statusLabel =
                r.status === 'submitted'
                  ? 'Revue soumise'
                  : r.status === 'closed'
                    ? 'Revue close'
                    : r.status === 'pending'
                      ? 'Invitation envoyée'
                      : 'En cours'
              const canManage = canManageSnapshotReview(activeReviewSnapshot)
              return (
                <li key={r.id}>
                  <strong>{name}</strong> · {statusLabel}
                  {canManage && (r.status === 'submitted' || r.status === 'closed') ? (
                    <button
                      type="button"
                      className="mr-toolbar__link"
                      style={{ marginLeft: 8 }}
                      onClick={() => { void handleReopenReviewer(activeReviewSnapshot.id, r.user_id) }}
                    >
                      Rouvrir
                    </button>
                  ) : null}
                  {canManage && (r.status === 'pending' || r.status === 'draft') ? (
                    <button
                      type="button"
                      className="mr-toolbar__link"
                      style={{ marginLeft: 8 }}
                      onClick={() => { void handleRemoveReviewer(activeReviewSnapshot.id, r.user_id) }}
                    >
                      Retirer
                    </button>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </div>
      )}
      {!readOnly && snapshotFeedbacks.some((f) => f.kind !== 'reaction') && (
        <div className="mr-panel" style={{ marginBottom: 16 }}>
          <h3 style={{ margin: '0 0 8px' }}>Arbitrage CODIR (décisions et propositions)</h3>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8 }}>
            {snapshotFeedbacks.filter((f) => f.kind !== 'reaction').slice(0, 8).map((f) => (
              <li key={f.id}>
                <strong>{f.kind}</strong> · statut: {f.codir_status ?? 'pending'} · {f.comment ?? f.constat ?? f.proposition ?? '—'}
                {f.codir_status && f.codir_status !== 'pending' ? null : (
                  <button
                    type="button"
                    className="mr-toolbar__link"
                    style={{ marginLeft: 8 }}
                    onClick={() => setArbitrateTarget({ feedbackId: f.id, version: f.version })}
                  >
                    Arbitrer
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mr-toolbar">
        <div className="mr-toolbar__field mr-toolbar__field--projects-legend">
          <span className="mr-toolbar__label">Projets transformants affichés</span>
          {(viewDirectionLabel ?? memberDirectionLabel) ? (
            <span className="mr-toolbar__direction">
              Direction {viewDirectionLabel ?? memberDirectionLabel}
              {isSharedTransverseView ? ' (co-détenue)' : ''}
            </span>
          ) : null}
          <div
            className="mr-toolbar__projects-panel"
            role="group"
            aria-label="Légende couleur et filtre des projets transformants"
          >
            <div className="mr-toolbar__projects-actions">
              <button type="button" className="mr-toolbar__link" onClick={selectAllLegendProjects}>
                Tout afficher
              </button>
              <span className="mr-toolbar__sep" aria-hidden>
                ·
              </span>
              <button type="button" className="mr-toolbar__link" onClick={deselectAllLegendProjects}>
                Tout masquer
              </button>
              <span className="mr-toolbar__projects-count" aria-live="polite">
                {selectedProjectIds.length}/{roadmapProjects.length} dans la vue
              </span>
            </div>
            <ul className="mr-toolbar__projects-list">
              {roadmapProjects.map((p) => (
                <li key={p.id}>
                  <label className="mr-toolbar__project-row">
                    <input
                      type="checkbox"
                      className="mr-toolbar__project-check"
                      checked={selectedProjectIds.includes(p.id)}
                      onChange={() => toggleLegendProject(p.id)}
                    />
                    <span className="mr-toolbar__project-line">
                      <span
                        className="mr-toolbar__project-swatch mr-toolbar__project-swatch--legend"
                        style={{ background: projectColorById[p.id] }}
                        aria-hidden
                      />
                      <span className="mr-toolbar__project-name">{p.nom}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {pciMatrix.loadError ? <p className="rcm-error">{pciMatrix.loadError}</p> : null}
      {pciMatrix.loading ? <p className="rcm-loading">Chargement des parties prenantes…</p> : null}

      <RoadmapTimelineGrid
        chantiers={visibleChantiers}
        jalonsByChantier={jalonsByChantier}
        timelineColumns={roadmapTimeColumns}
        axeFilter={axeFilter}
        onAxeFilterChange={setAxeFilter}
        readOnly={readOnly}
        projectColorById={projectColorById}
        projetNomById={projetNomById}
        onOpenJalon={(j, chId) => void openDrawer(j, chId)}
        onQuickAddInCell={(chId, col, axe) => setQuickAdd({ chantierId: chId, column: col, axe })}
        onChantierCellClick={
          readOnly
            ? undefined
            : (chantierId, axeForCreate) => {
                if (chantierId === null) {
                  if (roadmapProjects.length === 0) {
                    window.alert(
                      'Aucun projet BUILD validé par le décideur pour cette direction. Validez un projet dans la Vue décideur avant d’ajouter des chantiers.',
                    )
                    return
                  }
                  if (axeForCreate == null) {
                    window.alert('Impossible de déterminer l’axe du chantier. Rechargez la page et réessayez.')
                    return
                  }
                  setChantierModal({ mode: 'create', chantierId: null, axeForCreate })
                  return
                }
                setChantierModal({ mode: 'edit', chantierId })
              }
        }
        onChantierDrop={readOnly ? undefined : handleChantierAxisChange}
        onRoadmapToast={readOnly ? undefined : pushRoadmapToast}
        onJalonDrop={readOnly ? undefined : handleJalonDateChange}
        pci={{
          canonicalStakeholders: pciMatrix.canonicalStakeholders,
          readOnly: pciMatrix.readOnly,
          getRowFor: pciMatrix.getRowFor,
          openCell: pciMatrix.openCell,
          openNewStakeholder: pciMatrix.openNewStakeholder,
          openEditStakeholder: pciMatrix.openEditStakeholder,
          firstChantierId: pciMatrix.firstChantierId,
        }}
      />

      {pciMatrix.popoverNode}

      <ChantierLineModal
        open={chantierModal !== null}
        onClose={() => setChantierModal(null)}
        mode={chantierModal?.mode ?? 'create'}
        projects={roadmapProjects.map((p) => ({
          id: p.id,
          nom: p.nom,
          color: projectColorById[p.id] ?? '#8E3B46',
        }))}
        initialNom={
          chantierModal?.mode === 'edit' && chantierModal.chantierId
            ? chantiers.find((c) => c.id === chantierModal.chantierId)?.nom ?? ''
            : ''
        }
        initialProjetId={
          chantierModal?.mode === 'edit' && chantierModal.chantierId
            ? chantiers.find((c) => c.id === chantierModal.chantierId)?.projet_id ?? null
            : null
        }
        axeTypeLabel={(() => {
          if (chantierModal?.mode === 'create' && chantierModal.axeForCreate) {
            return AXE_META[chantierModal.axeForCreate].title
          }
          if (chantierModal?.mode === 'edit' && chantierModal.chantierId) {
            const ec = chantiers.find((c) => c.id === chantierModal.chantierId)
            if (ec?.axe) return AXE_META[ec.axe].title
            return 'Non défini (données antérieures)'
          }
          return null
        })()}
        directionLabel={viewDirectionLabel ?? memberDirectionLabel}
        readOnly={readOnly}
        saving={chantierSaving}
        onSubmit={async (projetId, nom) => {
          await handleChantierModalSubmit(projetId, nom)
        }}
        onDelete={
          chantierModal?.mode === 'edit' && !readOnly ? () => handleChantierModalDelete() : undefined
        }
      />

      <JalonQuickAddModal
        open={quickAdd !== null}
        onClose={() => setQuickAdd(null)}
        chantierNom={visibleChantiers.find((c) => c.id === quickAdd?.chantierId)?.nom ?? chantiers.find((c) => c.id === quickAdd?.chantierId)?.nom ?? ''}
        initialColumnKey={quickAdd?.column.key ?? ''}
        saving={quickAddSaving}
        fixedAxe={
          quickAdd
            ? chantiers.find((c) => c.id === quickAdd.chantierId)?.axe ?? quickAdd.axe
            : null
        }
        onSubmit={async (data) => {
          await handleQuickAddSubmit(data)
        }}
      />

      {drawerJalonId && drawerChantierId && drawerProjetId && (
        <JalonDrawer
          workspaceId={workspaceId}
          projetId={drawerProjetId}
          chantierId={drawerChantierId}
          jalonId={drawerJalonId}
          seedJalon={drawerSeedJalon}
          projetNom={drawerProjetNom}
          chantierNom={chantiers.find((c) => c.id === drawerChantierId)?.nom ?? ''}
          directions={directions}
          memberDirectionId={memberDirectionId}
          memberDirectionName={memberDirectionName}
          macroPciEntries={drawerMacroPciEntries}
          readOnly={readOnly}
          onDirectionsUpdated={async () => {
            const dirs = await getWorkspaceDirections(workspaceId)
            setDirections(dirs)
          }}
          onClose={() => {
            setDrawerJalonId(null)
            setDrawerChantierId(null)
            setDrawerSeedJalon(null)
          }}
          onSaved={async () => {
            await refreshChantierJalons(drawerChantierId)
            await loadAll()
          }}
        />
      )}

      {roadmapToast ? (
        <div className={`mr-toast mr-toast--${roadmapToast.variant}`} role="status">
          {roadmapToast.message}
        </div>
      ) : null}

      <SnapshotVersionDialog
        open={validationDialogOpen}
        snapshot={focusedSnapshot}
        validationState={validationState}
        canCreateVersion={canCreateVersion}
        canValidate={canValidateFocused}
        canGrantWaiver={canGrantWaiver}
        canManageReview={canManageSnapshotReview(focusedSnapshot)}
        activeReviewSnapshot={activeReviewSnapshot}
        suggestedLabel={suggestedVersionLabel()}
        submitLabel={
          currentAppUser?.role === 'codir'
            ? 'Valider et figer la version'
            : 'Créer la version figée'
        }
        feedback={snapshotFeedback}
        saving={snapshotSaving}
        onClose={() => setValidationDialogOpen(false)}
        onCreate={(label) => {
          void persistFreezeRoadmapSnapshot(label)
        }}
        onValidate={() => {
          void handleValidateFocusedSnapshot()
        }}
        onGrantWaiver={(directionId) => {
          void handleGrantValidationWaiver(directionId)
        }}
        onOpenReview={(snapshotId) => {
          setValidationDialogOpen(false)
          setSnapshotFocusId(snapshotId)
          void handleOpenReview(snapshotId)
        }}
      />

      <TransverseRoadmapDialog
        open={transverseDialogOpen}
        ownDirectionLabel={memberDirectionLabel}
        sharedDirections={sharedTransverseDirections}
        activeDirectionId={isSharedTransverseView ? viewDirectionId : null}
        onClose={() => setTransverseDialogOpen(false)}
        onSelect={handleSelectRoadmapDirection}
      />

      <ArbitrateFeedbackDialog
        open={arbitrateTarget !== null}
        feedback={
          arbitrateTarget
            ? snapshotFeedbacks.find((f) => f.id === arbitrateTarget.feedbackId) ?? null
            : null
        }
        onCancel={() => setArbitrateTarget(null)}
        onSubmit={handleArbitrateFeedback}
      />

      <OpenReviewDialog
        open={openReviewDialog !== null}
        snapshotLabel={openReviewDialog?.snapshotLabel ?? ''}
        transverse={openReviewDialog?.audience.transverse ?? false}
        sameDirection={openReviewDialog?.audience.sameDirection ?? []}
        otherDirections={openReviewDialog?.audience.otherDirections ?? []}
        memberHasDirection={Boolean(memberDirectionId)}
        initialSelectedIds={openReviewDialog?.selectedIds ?? []}
        onCancel={() => setOpenReviewDialog(null)}
        onConfirm={(reviewerIds) => {
          const flow = openReviewDialog
          if (!flow) return
          setOpenReviewDialog(null)
          setReviewDeadlineDialog({
            snapshotId: flow.snapshotId,
            reviewerIds,
            reopen: {
              snapshotLabel: flow.snapshotLabel,
              audience: flow.audience,
              selectedIds: reviewerIds,
            },
          })
        }}
      />

      <ReviewDeadlineDialog
        open={reviewDeadlineDialog !== null}
        onCancel={() => {
          const flow = reviewDeadlineDialog
          setReviewDeadlineDialog(null)
          if (!flow) return
          setOpenReviewDialog({
            snapshotId: flow.snapshotId,
            snapshotLabel: flow.reopen.snapshotLabel,
            audience: flow.reopen.audience,
            selectedIds: flow.reviewerIds,
          })
        }}
        onConfirm={(reviewDeadline) => {
          const flow = reviewDeadlineDialog
          setReviewDeadlineDialog(null)
          if (!flow) return
          void completeOpenReview(flow.snapshotId, flow.reviewerIds, reviewDeadline)
        }}
      />
    </div>
  )
}

function JalonDrawer({
  workspaceId,
  projetId,
  chantierId,
  jalonId,
  seedJalon,
  projetNom,
  chantierNom,
  directions,
  memberDirectionId,
  memberDirectionName,
  macroPciEntries,
  readOnly,
  onClose,
  onSaved,
  onDirectionsUpdated,
}: {
  workspaceId: string
  projetId: string
  chantierId: string
  jalonId: string
  /** Réponse de `createJalon` si la liste chantier n’est pas encore à jour. */
  seedJalon: Jalon | null
  projetNom: string
  chantierNom: string
  directions: Direction[]
  memberDirectionId: string | null
  memberDirectionName: string | null
  macroPciEntries: JalonDrawerMacroPciEntry[]
  readOnly: boolean
  onClose: () => void
  onSaved: () => Promise<void>
  onDirectionsUpdated: () => Promise<void>
}) {
  const [jalon, setJalon] = useState<Jalon | null>(null)
  const [dirCreateOpen, setDirCreateOpen] = useState(false)
  const [piloteId, setPiloteId] = useState<string>('')
  const [implIds, setImplIds] = useState<Set<string>>(new Set())
  const [infIds, setInfIds] = useState<Set<string>>(new Set())
  const [saving, setSaving] = useState(false)
  const timelineCols = useMemo(() => buildTimelineColumns(), [])
  const [echeanceColKey, setEcheanceColKey] = useState('')
  const { onBackdropPointerDown } = useBackdropPointerClose(onClose, true)
  const normalizedMemberDirectionName = (memberDirectionName ?? '').trim()

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const [jList, raci] = await Promise.all([getChantierJalons(chantierId), getJalonRaci(jalonId)])
      if (cancelled) return
      const j =
        jList.find((x) => x.id === jalonId) ??
        (seedJalon?.id === jalonId ? seedJalon : null) ??
        null
      setJalon(j)
      const pilote = raci.find((r) => r.role === 'PILOTE')
      const fallbackPiloteId = memberDirectionId ?? directions[0]?.id ?? ''
      setPiloteId(pilote?.direction_id ?? fallbackPiloteId)
      setImplIds(new Set(raci.filter((r) => r.role === 'IMPLIQUE').map((r) => r.direction_id)))
      setInfIds(new Set(raci.filter((r) => r.role === 'INFORME').map((r) => r.direction_id)))
    })()
    return () => {
      cancelled = true
    }
  }, [chantierId, jalonId, projetId, seedJalon, directions, memberDirectionId])

  useEffect(() => {
    if (!jalon) {
      setEcheanceColKey('')
      return
    }
    setEcheanceColKey(assignJalonToColumn(jalon, timelineCols))
  }, [jalon, timelineCols])

  const echeanceSelectValue = useMemo(() => {
    const keys = new Set(timelineCols.map((c) => c.key))
    if (keys.has(echeanceColKey)) return echeanceColKey
    return timelineCols[0]?.key ?? ''
  }, [timelineCols, echeanceColKey])

  const axeLabel = jalon ? AXE_META[jalon.axe].title : ''
  const macroPciActiveEntries = useMemo(
    () =>
      macroPciEntries
        .filter((entry) => entry.isPilote || entry.isContributeur || entry.isInforme)
        .sort((a, b) => pciRoleRank(a) - pciRoleRank(b)),
    [macroPciEntries],
  )
  const finePciActiveEntries = directions
    .map((direction) => ({
      directionId: direction.id,
      label: directionDisplayLabel(direction),
      isPilote: piloteId === direction.id,
      isContributeur: implIds.has(direction.id),
      isInforme: infIds.has(direction.id),
    }))
    .filter((entry) => entry.isPilote || entry.isContributeur || entry.isInforme)
    .sort((a, b) => pciRoleRank(a) - pciRoleRank(b))

  function macroPciLabel(entry: JalonDrawerMacroPciEntry): string {
    if (entry.personneNom) return `${entry.entiteNom} — ${entry.personneNom}`
    return entry.entiteNom
  }

  function macroPciRoles(entry: JalonDrawerMacroPciEntry): string[] {
    const tags: string[] = []
    if (entry.isPilote) tags.push('P')
    if (entry.isContributeur) tags.push('C')
    if (entry.isInforme) tags.push('I')
    return tags
  }

  function pciBadgeClass(tag: string): string {
    const normalized = tag.toUpperCase()
    if (normalized === 'P') return 'mr-pci-role-badge mr-pci-role-badge--p'
    if (normalized === 'C') return 'mr-pci-role-badge mr-pci-role-badge--c'
    return 'mr-pci-role-badge mr-pci-role-badge--i'
  }

  async function syncRaci(targetJalonId: string) {
    const raci = await getJalonRaci(targetJalonId)
    const desired = new Map<string, RaciRole>()
    if (piloteId) desired.set(piloteId, 'PILOTE')
    for (const id of implIds) {
      if (id !== piloteId) desired.set(id, 'IMPLIQUE')
    }
    for (const id of infIds) {
      if (id !== piloteId && !implIds.has(id)) desired.set(id, 'INFORME')
    }
    for (const row of raci) {
      if (!desired.has(row.direction_id)) {
        await removeRaci(targetJalonId, row.direction_id)
      }
    }
    for (const [dirId, role] of desired) {
      await setRaci(targetJalonId, dirId, role)
    }
  }

  async function handleSave() {
    if (!jalon || readOnly) return
    setSaving(true)
    try {
      const isMirror = Boolean(jalon.kpi_source_jalon_id)
      if (isMirror) {
        const parentId = jalon.kpi_source_jalon_id!
        const parent = await getJalonById(parentId)
        if (!parent) {
          window.alert('Jalon parent introuvable.')
          return
        }
        const d = (jalon.kpi_description ?? '').trim()
        const v = (jalon.kpi_valeur_cible ?? '').trim()
        const parentSaved = await updateJalon(parentId, {
          kpi_description: d || null,
          kpi_valeur_cible: v || null,
        })
        const parentChantiers = await getProjetChantiers(parentSaved.projet_id)
        const parentChantierNom =
          parentChantiers.find((c) => c.id === parentSaved.chantier_id)?.nom ?? 'Chantier'
        await syncKpiMirrorForParentJalon({ parent: parentSaved, parentChantierNom })
        const mirror = await findKpiMirrorJalonByParent(parentId)
        if (mirror) {
          const nomLocked = d && v ? buildKpiMirrorNom(d, v) : mirror.nom
          await updateJalon(mirror.id, {
            chantier_id: mirror.chantier_id,
            nom: nomLocked,
            description: jalon.description,
            mois_cible: parentSaved.mois_cible,
            annee_cible: parentSaved.annee_cible,
            statut: jalon.statut,
            facette: jalon.facette,
            responsable: jalon.responsable,
            decideur: jalon.decideur,
            kpi_description: d || null,
            kpi_valeur_cible: v || null,
            note_contexte: jalon.note_contexte,
            jalon_dependance_id: jalon.jalon_dependance_id,
            direction_id: jalon.direction_id,
          })
          await syncRaci(mirror.id)
          await onSaved()
          onClose()
          return
        }
        await onSaved()
        onClose()
        return
      } else {
        const saved = await updateJalon(jalonId, {
          nom: jalon.nom,
          description: jalon.description,
          mois_cible: jalon.mois_cible,
          annee_cible: jalon.annee_cible,
          statut: jalon.statut,
          facette: jalon.facette,
          responsable: jalon.responsable,
          decideur: jalon.decideur,
          kpi_description: jalon.kpi_description,
          kpi_valeur_cible: jalon.kpi_valeur_cible,
          note_contexte: jalon.note_contexte,
          jalon_dependance_id: jalon.jalon_dependance_id,
          direction_id: jalon.direction_id,
        })
        await syncKpiMirrorForParentJalon({ parent: saved, parentChantierNom: chantierNom })
        await syncRaci(jalonId)
        await onSaved()
        onClose()
        return
      }
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (readOnly) return
    if (!window.confirm('Supprimer ce jalon ?')) return
    const j = jalon
    if (j?.kpi_source_jalon_id) {
      await updateJalon(j.kpi_source_jalon_id, { kpi_description: null, kpi_valeur_cible: null })
    }
    await deleteJalon(jalonId)
    await onSaved()
    onClose()
  }

  if (!jalon) {
    return (
      <div
        className="mr-drawer-overlay"
        role="presentation"
        {...mrBackdropProps}
        onPointerDown={onBackdropPointerDown}
      >
        <div className="mr-drawer" onPointerDown={(e) => e.stopPropagation()}>
          <p>Chargement…</p>
        </div>
      </div>
    )
  }

  const trimLabel =
    jalon.mois_cible && jalon.annee_cible
      ? `${monthToQuarter(jalon.mois_cible)} ${jalon.annee_cible}`
      : '—'

  function directionDisplayLabel(d: Direction): string {
    const isMemberDirection = memberDirectionId === d.id
    const isGenericMine = d.nom.trim().toLowerCase() === 'ma direction'
    const base =
      isMemberDirection && isGenericMine && normalizedMemberDirectionName
        ? normalizedMemberDirectionName
        : d.nom
    return isMemberDirection ? `${base} (ma direction)` : base
  }

  return (
    <div
      className="mr-drawer-overlay"
      role="presentation"
      {...mrBackdropProps}
      onPointerDown={onBackdropPointerDown}
    >
      <div className="mr-drawer" onPointerDown={(e) => e.stopPropagation()}>
        <button type="button" className="mr-back" onClick={onClose}>
          ✕ Fermer
        </button>
        <h2>Détail jalon</h2>
        <p className="mr-muted">
          Projet : {projetNom}
          <br />
          Chantier : {chantierNom}
          <br />
          Axe : {axeLabel}
        </p>

        <div className="mr-field">
          <label htmlFor="jalon-nom">Nom du jalon (formulé au passé)</label>
          <input
            id="jalon-nom"
            value={jalon.nom}
            disabled={readOnly || Boolean(jalon.kpi_source_jalon_id)}
            onChange={(e) => setJalon((prev) => (prev ? { ...prev, nom: e.target.value } : null))}
            placeholder="L'équipe a été formée"
          />
          <p className="mr-hint">
            Un jalon est une réalisation à date, formulée au passé, spécifique, concise. Pas une action.
          </p>
        </div>

        <div className="mr-field">
          <label htmlFor="jalon-desc">Description</label>
          <textarea
            id="jalon-desc"
            value={jalon.description ?? ''}
            disabled={readOnly}
            onChange={(e) => setJalon((prev) => (prev ? { ...prev, description: e.target.value || null } : null))}
          />
        </div>

        <div className="mr-field">
          <label htmlFor="jalon-echeance-timeline">Échéance (alignée timeline)</label>
          <select
            id="jalon-echeance-timeline"
            value={echeanceSelectValue}
            disabled={readOnly || Boolean(jalon.kpi_source_jalon_id)}
            onChange={(e) => {
              const key = e.target.value
              setEcheanceColKey(key)
              const { mois, annee } = monthYearFromTimelineColumnKey(key, timelineCols)
              setJalon((prev) => (prev ? { ...prev, mois_cible: mois, annee_cible: annee } : null))
            }}
          >
            {timelineCols.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
          <p className="mr-hint">
            Choisissez l'échéance de ce jalon avec le même repère que le tableau. Repère actuel : {trimLabel}.
          </p>
        </div>

        <div className="mr-field">
          <label htmlFor="jalon-statut">Statut</label>
          <select
            id="jalon-statut"
            value={jalon.statut}
            disabled={readOnly}
            onChange={(e) =>
              setJalon((prev) =>
                prev ? { ...prev, statut: e.target.value as JalonStatut } : null,
              )
            }
          >
            {(Object.keys(STATUT_LABEL) as JalonStatut[]).map((k) => (
              <option key={k} value={k}>
                {STATUT_LABEL[k]}
              </option>
            ))}
          </select>
        </div>

        <div className="mr-field">
          <label htmlFor="jalon-facette">Facette (optionnel)</label>
          <select
            id="jalon-facette"
            value={jalon.facette ?? ''}
            disabled={readOnly}
            onChange={(e) => {
              const v = e.target.value as JalonFacette | ''
              setJalon((prev) =>
                prev ? { ...prev, facette: v === '' ? null : v } : null,
              )
            }}
          >
            <option value="">—</option>
            {FACETTE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <p className="mr-hint">Ces catégories aident à vérifier que vous avez pensé à tous les types de jalons nécessaires.</p>
        </div>

        <div className="mr-field">
          <label htmlFor="jalon-resp">Responsable</label>
          <input
            id="jalon-resp"
            value={jalon.responsable ?? ''}
            disabled={readOnly}
            onChange={(e) => setJalon((prev) => (prev ? { ...prev, responsable: e.target.value || null } : null))}
          />
        </div>
        <div className="mr-field">
          <label htmlFor="jalon-dec">Décideur</label>
          <input
            id="jalon-dec"
            value={jalon.decideur ?? ''}
            disabled={readOnly}
            onChange={(e) => setJalon((prev) => (prev ? { ...prev, decideur: e.target.value || null } : null))}
          />
        </div>

        <h3 className="mr-drawer-section-title">Mesure des effets (indicateur)</h3>
        <div className="mr-field">
          <label htmlFor="kpi-desc">Indicateur</label>
          <input
            id="kpi-desc"
            value={jalon.kpi_description ?? ''}
            disabled={readOnly}
            placeholder="% de décrochés sous 3 sonneries"
            onChange={(e) =>
              setJalon((prev) => (prev ? { ...prev, kpi_description: e.target.value || null } : null))
            }
          />
        </div>
        <div className="mr-field">
          <label htmlFor="kpi-val">Valeur cible</label>
          <input
            id="kpi-val"
            value={jalon.kpi_valeur_cible ?? ''}
            disabled={readOnly}
            placeholder="90%"
            onChange={(e) =>
              setJalon((prev) => (prev ? { ...prev, kpi_valeur_cible: e.target.value || null } : null))
            }
          />
        </div>
        {jalon.kpi_source_jalon_id ? (
          <p className="mr-hint">
            Ce jalon de mesure est lié au jalon parent : modifier l’indicateur ou la cible ici met aussi à jour le
            parent.
          </p>
        ) : null}

        <h3 className="mr-drawer-section-title">Gouvernance des parties prenantes (chantier vs jalon)</h3>
        <div className="mr-pci-pair">
          <section className="mr-pci-panel">
            <h4 className="mr-pci-panel-title">Répartition des rôles pour le chantier (hérité)</h4>
            <p className="mr-hint">
              Ce bloc reprend les rôles définis au niveau du chantier.
            </p>
            {macroPciActiveEntries.length === 0 ? (
              <p className="mr-muted">Aucune partie prenante PCI définie au niveau du chantier pour l’instant.</p>
            ) : (
              <div className="mr-raci-grid">
                {macroPciActiveEntries.map((entry) => (
                  <div key={entry.key} className="mr-raci-row">
                    <span>{macroPciLabel(entry)}</span>
                    <span className="mr-pci-role-badges">
                      {macroPciRoles(entry).map((tag) => (
                        <span key={`${entry.key}-${tag}`} className={pciBadgeClass(tag)}>
                          {tag}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="mr-pci-panel">
            <h4 className="mr-pci-panel-title">Répartition des rôles du jalon</h4>
            <p className="mr-hint">
              Ce bloc précise les rôles réellement mobilisés sur ce jalon.
            </p>
            {finePciActiveEntries.length === 0 ? (
              <p className="mr-muted">Aucun rôle PCI fin défini sur ce jalon pour l’instant.</p>
            ) : (
              <div className="mr-raci-grid">
                {finePciActiveEntries.map((entry) => {
                  const tags: string[] = []
                  if (entry.isPilote) tags.push('P')
                  if (entry.isContributeur) tags.push('C')
                  if (entry.isInforme) tags.push('I')
                  return (
                    <div key={entry.directionId} className="mr-raci-row">
                      <span>{entry.label}</span>
                      <span className="mr-pci-role-badges">
                        {tags.map((tag) => (
                          <span key={`${entry.directionId}-${tag}`} className={pciBadgeClass(tag)}>
                            {tag}
                          </span>
                        ))}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        </div>
        <p className="mr-pci-legend">
          <span className={pciBadgeClass('P')}>P</span> = Pilote
          {' · '}
          <span className={pciBadgeClass('C')}>C</span> = Contributeur
          {' · '}
          <span className={pciBadgeClass('I')}>I</span> = Informé
        </p>

        <h3 className="mr-drawer-section-title">Éditer les rôles PCI de ce jalon</h3>
        <div className="mr-field">
          <span className="mr-raci-block-title">Pilote (une direction)</span>
          <div className="mr-raci-cell-grid">
            {directions.map((d) => (
              <label key={d.id} className="mr-raci-row">
                <input
                  type="radio"
                  name={`mr-pilote-${jalonId}`}
                  checked={piloteId === d.id}
                  disabled={readOnly}
                  onChange={() => {
                    setPiloteId(d.id)
                    setImplIds((prev) => {
                      const n = new Set(prev)
                      n.delete(d.id)
                      return n
                    })
                    setInfIds((prev) => {
                      const n = new Set(prev)
                      n.delete(d.id)
                      return n
                    })
                  }}
                />
                <span>{directionDisplayLabel(d)}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="mr-field">
          <span className="mr-raci-block-title">Contributeurs</span>
          <div className="mr-raci-cell-grid">
            {directions
              .filter((d) => d.id !== piloteId)
              .map((d) => (
                <label key={d.id} className="mr-raci-row">
                  <input
                    type="checkbox"
                    checked={implIds.has(d.id)}
                    disabled={readOnly}
                    onChange={() => {
                      setImplIds((prev) => {
                        const n = new Set(prev)
                        if (n.has(d.id)) n.delete(d.id)
                        else {
                          n.add(d.id)
                          setInfIds((inf) => {
                            const nn = new Set(inf)
                            nn.delete(d.id)
                            return nn
                          })
                        }
                        return n
                      })
                    }}
                  />
                  <span>{directionDisplayLabel(d)}</span>
                </label>
              ))}
          </div>
        </div>
        <div className="mr-field">
          <span className="mr-raci-block-title">Informés</span>
          <div className="mr-raci-cell-grid">
            {directions
              .filter((d) => d.id !== piloteId && !implIds.has(d.id))
              .map((d) => (
                <label key={d.id} className="mr-raci-row">
                  <input
                    type="checkbox"
                    checked={infIds.has(d.id)}
                    disabled={readOnly}
                    onChange={() => {
                      setInfIds((prev) => {
                        const n = new Set(prev)
                        if (n.has(d.id)) n.delete(d.id)
                        else n.add(d.id)
                        return n
                      })
                    }}
                  />
                  <span>{directionDisplayLabel(d)}</span>
                </label>
              ))}
          </div>
        </div>

        {!readOnly && (
          <p className="mr-hint" style={{ marginTop: 12 }}>
            <button type="button" className="mr-tgrid-legend__link" onClick={() => setDirCreateOpen(true)}>
              Nouvelle direction…
            </button>
          </p>
        )}
        <CreateDirectionDialog
          open={dirCreateOpen}
          workspaceId={workspaceId}
          existingDirections={directions}
          onClose={() => setDirCreateOpen(false)}
          onResolved={async (direction: Direction) => {
            void direction
            await onDirectionsUpdated()
          }}
        />

        <div className="mr-field">
          <label htmlFor="jalon-note">Note de contexte</label>
          <textarea
            id="jalon-note"
            value={jalon.note_contexte ?? ''}
            disabled={readOnly}
            onChange={(e) => setJalon((prev) => (prev ? { ...prev, note_contexte: e.target.value || null } : null))}
          />
        </div>
        <p className="mr-hint">
          Les actions terrain pour atteindre ce jalon seront construites plus tard via le module Plan d&apos;Action d&apos;Équipe (PAE).
        </p>

        {!readOnly && (
          <div className="mr-drawer-actions">
            <button type="button" className="mr-btn-ghost mr-btn-danger" onClick={() => void handleDelete()}>
              Supprimer jalon
            </button>
            <button type="button" className="mr-btn-primary" disabled={saving} onClick={() => void handleSave()}>
              Enregistrer
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

