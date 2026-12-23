import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  createDirection,
  deleteProjet,
  createProjet,
  getDirectionProjets,
  getWorkspaceDirections,
  setProjetDirectionsContributrices,
  updateProjet,
} from './lib/api'
import { directionDisplayNamesMatch } from './lib/directionLabels'
import { getCurrentUser } from './lib/auth'
import {
  memberProfileStorageKey,
  migrateLegacyMemberProfileIfNeeded,
} from './lib/memberProfileStorage'
import { buildGanttYearSpans, generateGanttMonths } from './lib/ganttMonths'
import GanttRangeMarkers from './GanttRangeMarkers'
import type { Direction as DbDirection, Projet as DbProjet } from './lib/types'

// ─── Types ─────────────────────────────────────────────────────────────────

type ProjectType = 'RUN' | 'BUILD'

type Scores = {
  criticite: number
  urgence: number
  recurrence: number
  temps: number
  etp: number
  investissement: number
}

type Coefficients = {
  criticite: number
  urgence: number
  recurrence: number
  temps: number
  etp: number
  investissement: number
}

type Project = {
  id: string
  name: string
  thematique: string
  problematique: string
  description: string
  type: ProjectType
  scores: Scores
  competences_dispo: boolean
  selected_for_transfo: boolean
  dg_validated_transfo: boolean
  planning: Record<string, boolean>
  pilote: string
  gains_quantitatifs?: number
  gains_qualitatifs?: string
  contributorDirections: string[]
}

type Perimetre = {
  id: string
  name: string
  color: string
  mission: string
  vision: string
  /** Aligné sur `directions.is_transverse` après synchro Supabase ; faux pour l’onglet démo local. */
  isTransverse?: boolean
  projects: Project[]
}

// ─── Constantes ─────────────────────────────────────────────────────────────

const GANTT_MONTHS = generateGanttMonths()

const DEFAULT_COEFFICIENTS: Coefficients = {
  criticite: 3,
  urgence: 2,
  recurrence: 2,
  temps: 1,
  etp: 1,
  investissement: 1,
}

const CRITERIA_META = {
  criticite: { label: 'Criticité', desc: 'Impact si non réalisé' },
  urgence: { label: 'Urgence', desc: 'Délai avant problème' },
  recurrence: { label: 'Récurrence', desc: 'Fréquence du problème' },
  temps: { label: 'Temps', desc: 'Durée de réalisation' },
  etp: { label: 'ETP', desc: 'Ressources humaines' },
  investissement: { label: 'Investissement', desc: 'Coût capital' },
}

const CRITERIA_DESCRIPTIONS: Record<keyof Scores, Record<number, string>> = {
  criticite: {
    0: 'Non évalué',
    1: 'Conséquences mineures, insignifiantes',
    2: 'Conséquences sans gravité (courte durée, faible coût)',
    3: 'Impacts modérés nécessitant un investissement modéré',
    4: 'Multiples impacts nécessitant un investissement conséquent',
    5: 'Menace pour la viabilité du business model',
  },
  urgence: {
    0: 'Non évalué',
    1: 'Dans plus de 2 ans',
    2: 'Dans 1 à 2 ans',
    3: 'Dans 6 mois à 1 an',
    4: 'Dans 3 à 6 mois',
    5: 'Dans moins de 3 mois',
  },
  recurrence: {
    0: 'Non évalué',
    1: 'Pas de récurrence',
    2: 'Faiblement récurrent',
    3: 'Modérément récurrent',
    4: 'Fortement récurrent',
    5: 'Très fortement récurrent',
  },
  temps: {
    0: 'Non évalué',
    1: 'Moins de 3 mois',
    2: 'De 3 à 6 mois',
    3: 'De 6 mois à 1 an',
    4: 'De 1 an à 2 ans',
    5: '2 ans et plus',
  },
  etp: {
    0: 'Non évalué',
    1: 'Moins de 50 jours homme',
    2: 'Entre 50 et 100 jours homme',
    3: 'Entre 100 et 250 jours homme',
    4: 'Entre 250 et 500 jours homme',
    5: 'Plus de 500 jours homme',
  },
  investissement: {
    0: 'Non évalué',
    1: 'Moins de 20 000€',
    2: 'Entre 20 000€ et 30 000€',
    3: 'Entre 30 000€ et 50 000€',
    4: 'Entre 50 000€ et 200 000€',
    5: 'Plus de 200 000€',
  },
}

const PERIMETRE_COLORS = ['#8E3B46', '#a67d48', '#8f5f32', '#7a5a42', '#6b4a38', '#5c3d2e']

const DIR_PERIM_ID = 'perim-direction'
const TRANS_PERIM_ID = 'perim-transverse'

function emptyPlanning(): Record<string, boolean> {
  return Object.fromEntries(GANTT_MONTHS.map((m) => [m.key, false])) as Record<string, boolean>
}

function createEmptyProject(): Project {
  return {
    id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: '',
    thematique: '',
    problematique: '',
    description: '',
    type: 'RUN',
    scores: {
      criticite: 0,
      urgence: 0,
      recurrence: 0,
      temps: 0,
      etp: 0,
      investissement: 0,
    },
    competences_dispo: true,
    selected_for_transfo: false,
    dg_validated_transfo: false,
    planning: emptyPlanning(),
    pilote: '',
    gains_quantitatifs: undefined,
    gains_qualitatifs: '',
    contributorDirections: [],
  }
}

function buildInitialPerimetres(directionLabel: string): Perimetre[] {
  const dn = directionLabel.trim() || 'Ma direction'
  return [
    {
      id: DIR_PERIM_ID,
      name: dn,
      color: PERIMETRE_COLORS[0],
      mission: '',
      vision: '',
      isTransverse: false,
      projects: [],
    },
    {
      id: TRANS_PERIM_ID,
      name: 'Projets transverses',
      color: PERIMETRE_COLORS[1],
      mission: '',
      vision: '',
      isTransverse: true,
      projects: [],
    },
  ]
}

function mapDbProjetToProject(p: DbProjet): Project {
  return {
    id: p.id,
    name: p.nom ?? '',
    thematique: p.thematique ?? '',
    problematique: p.problematique ?? '',
    description: p.description ?? '',
    type: p.type,
    scores: {
      criticite: p.score_criticite ?? 0,
      urgence: p.score_urgence ?? 0,
      recurrence: p.score_recurrence ?? 0,
      temps: p.score_temps ?? 0,
      etp: p.score_etp ?? 0,
      investissement: p.score_investissement ?? 0,
    },
    competences_dispo: p.competences_dispo ?? true,
    selected_for_transfo: p.selected_for_transfo ?? false,
    dg_validated_transfo: p.dg_validated_transfo ?? false,
    planning: { ...emptyPlanning(), ...(p.planning ?? {}) },
    pilote: p.pilote ?? '',
    gains_quantitatifs: p.gains_quantitatifs ?? undefined,
    gains_qualitatifs: p.gains_qualitatifs ?? '',
    contributorDirections: p.directions_contributrices ?? [],
  }
}

function mapProjectToDbProjet(
  p: Project,
  directionId: string,
  workspaceId: string,
): Partial<DbProjet> {
  const withDefaults: Project = {
    ...p,
    planning: { ...emptyPlanning(), ...p.planning },
  }
  return {
    direction_id: directionId,
    workspace_id: workspaceId,
    nom: withDefaults.name.trim() || 'Nouveau projet',
    thematique: withDefaults.thematique || null,
    problematique: withDefaults.problematique || null,
    description: withDefaults.description || null,
    type: withDefaults.type,
    score_criticite: withDefaults.scores.criticite,
    score_urgence: withDefaults.scores.urgence,
    score_recurrence: withDefaults.scores.recurrence,
    score_temps: withDefaults.scores.temps,
    score_etp: withDefaults.scores.etp,
    score_investissement: withDefaults.scores.investissement,
    competences_dispo: withDefaults.competences_dispo,
    selected_for_transfo: withDefaults.selected_for_transfo,
    dg_validated_transfo: withDefaults.dg_validated_transfo,
    pilote: withDefaults.pilote || null,
    gains_quantitatifs: withDefaults.gains_quantitatifs ?? null,
    gains_qualitatifs: withDefaults.gains_qualitatifs || null,
    planning: withDefaults.planning,
    updated_at: new Date().toISOString(),
  } as Partial<DbProjet>
}

// ─── Calcul du score ────────────────────────────────────────────────────────

function computeScore(project: Project, coefs: Coefficients): number {
  if (Object.values(project.scores).reduce((a, b) => a + b, 0) === 0) return 0

  const { scores } = project
  const scoreMax =
    (5 * coefs.criticite) +
    (5 * coefs.urgence) +
    (5 * coefs.recurrence) +
    (5 * coefs.temps) +
    (5 * coefs.etp) +
    (5 * coefs.investissement)

  const scoreBrut =
    (scores.criticite * coefs.criticite) +
    (scores.urgence * coefs.urgence) +
    (scores.recurrence * coefs.recurrence) +
    (scores.temps * coefs.temps) +
    (scores.etp * coefs.etp) +
    (scores.investissement * coefs.investissement)

  const normalise = (scoreBrut / scoreMax) * 100
  return Math.round(normalise)
}

function getScoreColor(score: number): string {
  if (score === 0) return 'var(--theme-text-muted)'
  if (score >= 75) return 'var(--score-critical)'
  if (score >= 50) return 'var(--score-caramel-4)'
  if (score >= 25) return 'var(--score-caramel-3)'
  return 'var(--score-caramel-2)'
}

function getScoreLabel(score: number): string {
  if (score === 0) return 'Non évalué'
  if (score >= 75) return 'Critique'
  if (score >= 50) return 'Élevé'
  if (score >= 25) return 'Modéré'
  return 'Faible'
}

// ─── Données de démo ─────────────────────────────────────────────────────────

function autoSelectTopBuildProjects(data: Perimetre[], coefs: Coefficients): Perimetre[] {
  return data.map((perimetre) => {
    const topBuildIds = new Set(
      perimetre.projects
        .filter((project) => project.type === 'BUILD')
        .sort((a, b) => computeScore(b, coefs) - computeScore(a, coefs))
        .slice(0, 5)
        .map((project) => project.id),
    )

    return {
      ...perimetre,
      projects: perimetre.projects.map((project) => ({
        ...project,
        selected_for_transfo: topBuildIds.has(project.id),
      })),
    }
  })
}

/** Rattache le membre à une ligne `directions` chargée : id uniquement si la ligne est visible ici ; sinon matching nom (hors transverse). */
function resolveEffectiveMemberDirectionId(
  hydrated: Perimetre[],
  memberDirectionId: string | null,
  memberDirectionName: string,
): string | null {
  const trimmed = memberDirectionName.trim()

  if (memberDirectionId) {
    const row = hydrated.find((p) => p.id === memberDirectionId && !p.isTransverse)
    if (row) return memberDirectionId
  }

  if (trimmed) {
    const byName = hydrated.find(
      (p) => !p.isTransverse && directionDisplayNamesMatch(trimmed, p.name),
    )
    if (byName) return byName.id
  }

  return null
}

function applyMemberDirectionPrefill(
  data: Perimetre[],
  memberProfileEmail?: string | null,
  primaryDirectionId?: string | null,
): Perimetre[] {
  if (typeof window === 'undefined') return data
  migrateLegacyMemberProfileIfNeeded(memberProfileEmail)
  const raw = window.localStorage.getItem(memberProfileStorageKey(memberProfileEmail))
  if (!raw) return data

  try {
    const parsed = JSON.parse(raw) as {
      directionName?: string
      mission?: string
      vision?: string
    }

    const directionName = (parsed.directionName ?? '').trim()
    const mission = (parsed.mission ?? '').trim()
    const vision = (parsed.vision ?? '').trim()

    return data.map((perimetre) => {
      const isPrimary =
        perimetre.id === DIR_PERIM_ID ||
        (primaryDirectionId != null && perimetre.id === primaryDirectionId)
      if (!isPrimary) return perimetre
      return {
        ...perimetre,
        name: directionName || perimetre.name,
        mission: mission || perimetre.mission,
        vision: vision || perimetre.vision,
      }
    })
  } catch {
    return data
  }
}

// ─── Composant Gantt Pilules ─────────────────────────────────────────────────

function GanttPilules({
  planning,
  color,
  editable = false,
  onChange,
}: {
  planning: Record<string, boolean>
  color: string
  editable?: boolean
  onChange?: (key: string) => void
}) {
  const yearSpans = buildGanttYearSpans(GANTT_MONTHS)

  return (
    <div className="gantt-chart-wrap">
      <div className="gantt-head-years">
        {yearSpans.map((s) => (
          <div
            key={s.year}
            className="gantt-year-cell"
            style={{ gridColumn: `span ${s.count}` }}
          >
            {s.year} ({s.count} mois)
          </div>
        ))}
      </div>
      <div className="gantt-head-months">
        {GANTT_MONTHS.map((m) => (
          <span key={m.key} className="gantt-month-short">{m.label}</span>
        ))}
      </div>
      <div className="gantt-grid gantt-grid--24">
        {GANTT_MONTHS.map((m, i) => {
          const key = m.key
          const active = planning[key] ?? false
          const keys = GANTT_MONTHS.map((x) => x.key)
          const prevActive = i > 0 && (planning[keys[i - 1]] ?? false)
          const nextActive = i < 23 && (planning[keys[i + 1]] ?? false)
          const isStart = active && !prevActive
          const isEnd = active && !nextActive
          const title = `${m.label} ${m.year}`
          return (
            <button
              key={key}
              type="button"
              className={`gantt-cell gantt-cell--sm ${active ? 'gantt-cell--active' : ''} ${editable ? 'gantt-cell--editable' : ''}`}
              style={active ? {
                background: color,
                borderTopLeftRadius: isStart ? '999px' : '0',
                borderBottomLeftRadius: isStart ? '999px' : '0',
                borderTopRightRadius: isEnd ? '999px' : '0',
                borderBottomRightRadius: isEnd ? '999px' : '0',
              } : {}}
              onClick={() => editable && onChange?.(key)}
              title={title}
            />
          )
        })}
      </div>
    </div>
  )
}

function MiniGantt24({
  planning,
  color,
}: {
  planning: Record<string, boolean>
  color: string
}) {
  return (
    <div className="mini-gantt-24-wrap" aria-hidden>
      <div className="mini-gantt-24__markers">
        <GanttRangeMarkers
          months={GANTT_MONTHS}
          planning={planning}
          markerClassName="mini-gantt-24__marker"
          markerStartClassName="mini-gantt-24__marker--start"
          markerEndClassName="mini-gantt-24__marker--end"
        />
      </div>
      <div className="mini-gantt-24">
        {GANTT_MONTHS.map((m) => {
          const on = planning[m.key] ?? false
          const title = `${m.label} ${m.year}`
          return (
            <span
              key={m.key}
              className={`mini-gantt-24__cell ${on ? 'mini-gantt-24__cell--on' : ''}`}
              style={on ? { background: color } : undefined}
              title={title}
            />
          )
        })}
      </div>
    </div>
  )
}

function ScoreRing40({ score }: { score: number }) {
  const isZero = score === 0
  const c = 100.53
  const dash = isZero ? '0 94.2' : `${(score / 100) * c} ${c}`
  return (
    <div className="score-ring-40 score-ring-40--header">
      <svg className="score-ring-40__svg" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="3" />
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke={isZero ? 'var(--theme-border)' : getScoreColor(score)}
          strokeWidth="3"
          strokeDasharray={dash}
          strokeLinecap="round"
          transform="rotate(-90 20 20)"
        />
      </svg>
      <span className="score-ring-40__val" style={{ color: isZero ? 'var(--theme-text-muted)' : getScoreColor(score) }}>
        {isZero ? '—' : score}
      </span>
    </div>
  )
}

// ─── Score Badge ─────────────────────────────────────────────────────────────

function ScoreBadge({ score }: { score: number }) {
  const isZero = score === 0
  const color = isZero ? 'var(--theme-border)' : getScoreColor(score)
  const dash = isZero ? '0 94.2' : `${(score / 100) * 94.2} 94.2`
  return (
    <div className="score-badge" style={{ '--score-color': color } as React.CSSProperties}>
      <svg className="score-ring" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="3" />
        <circle
          cx="18" cy="18" r="15" fill="none"
          stroke={color} strokeWidth="3"
          strokeDasharray={dash}
          strokeLinecap="round"
          transform="rotate(-90 18 18)"
        />
      </svg>
      <span className="score-value" style={{ color: isZero ? 'var(--theme-text-muted)' : color }}>{isZero ? '—' : score}</span>
    </div>
  )
}

// ─── Critère Slider ───────────────────────────────────────────────────────────

function CritereSlider({
  criteriaKey,
  value,
  coef,
  onChange,
}: {
  criteriaKey: keyof Scores
  value: number
  coef: number
  onChange: (v: number) => void
}) {
  const meta = CRITERIA_META[criteriaKey]
  const selectedDescription = CRITERIA_DESCRIPTIONS[criteriaKey][value]
  const scorePillClass = value >= 1 && value <= 5 ? `critere-score-pill--${value}` : 'critere-score-pill--0'

  function renderIcon() {
    const commonFill = { width: 32, height: 32, viewBox: '0 0 24 24', fill: 'currentColor' }
    const commonStroke = { width: 32, height: 32, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
    if (criteriaKey === 'criticite') {
      return (
        <svg {...commonFill}>
          <path d="M13 2L4 14h6l-1 8 9-12h-6z" />
        </svg>
      )
    }
    if (criteriaKey === 'urgence') {
      return (
        <svg {...commonFill}>
          <path d="M13.2 2.2c1.4 1.8 2.6 4 2.6 6.1 0 1.7-.8 3.3-2.2 4.2.1-.7-.1-1.5-.6-2.1-.9 1.1-1.9 2.6-1.9 4.2 0 1.5.9 2.8 2.2 3.4-3.4.9-6.8-1.6-6.8-5.2 0-3.1 2.3-5.1 3.9-7.2.7-.9 1.3-2.1 1.6-3.4.4 0 .8 0 1.2.1z" />
        </svg>
      )
    }
    if (criteriaKey === 'recurrence') {
      return (
        <svg {...commonStroke}>
          <path d="M5 5l7 7 7-7" />
          <path d="M5 12l7 7 7-7" />
        </svg>
      )
    }
    if (criteriaKey === 'temps') {
      return (
        <svg {...commonFill}>
          <path d="M7 2h2v2h6V2h2v2h1.5A2.5 2.5 0 0 1 21 6.5v13A2.5 2.5 0 0 1 18.5 22h-13A2.5 2.5 0 0 1 3 19.5v-13A2.5 2.5 0 0 1 5.5 4H7V2zm12 7H5v10.5c0 .3.2.5.5.5h13c.3 0 .5-.2.5-.5V9z" />
        </svg>
      )
    }
    if (criteriaKey === 'etp') {
      return (
        <svg {...commonFill}>
          <path d="M8 7a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm8 1a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM2 21c0-3.3 2.8-5.5 6.2-5.5S14.4 17.7 14.4 21H2zm13.2 0c.3-2.4 2.1-4 4.8-4H22v2h-2v2h-2v-2h-2.8z" />
        </svg>
      )
    }
    return (
      <svg {...commonFill}>
        <path d="M8.6 2h6.8l1.6 2.2-2.1 2.6H9.1L7 4.2 8.6 2zm.9 6.4h5c2.8 0 5 2.3 5 5v3.7c0 2.7-2.2 4.9-5 4.9h-5c-2.8 0-5-2.2-5-4.9v-3.7c0-2.7 2.2-5 5-5zm2.4 1.8v2h-1.7v1.7h1.7v1.9h1.7v-1.9h1.7v-1.7h-1.7v-2h-1.7z" />
        </svg>
      )
  }

  return (
    <div className={`critere-row critere-row--enhanced critere-row--bar critere-row--${criteriaKey}`} title={`Coefficient: x${coef}`}>
      <div className="critere-title-row">
        <div className="critere-title-above">{meta.label}</div>
        <span className={`critere-score-pill ${scorePillClass}`}>{value}/5</span>
      </div>
      <div className="critere-bar">
        <div className="critere-icon-pane" aria-hidden>
          <span className="critere-icon">{renderIcon()}</span>
        </div>
        <div className="critere-middle-pane">
          <div className="critere-grid critere-grid--six">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className={`critere-square ${n === value ? 'critere-square--active' : ''}`}
                onClick={() => onChange(n)}
                aria-label={`${meta.label} : ${n}`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="critere-level-desc">{selectedDescription || meta.desc}</div>
    </div>
  )
}

// ─── Fiche Projet (édition) ───────────────────────────────────────────────────

function ProjectCard({
  project,
  coefs,
  perimColor,
  dgRank,
  contributorDirectionChoices,
  expanded,
  onToggleExpand,
  onToggleTransfo,
  onSaveProject,
  onDeleteProject,
  onPatchProject,
  onOpenRoadmap,
  roadmapPendingDg,
}: {
  project: Project
  coefs: Coefficients
  perimColor: string
  dgRank?: number
  /** Directions métier du workspace (identifiants + noms) pour co-pilotes — hors « ma direction ». */
  contributorDirectionChoices: Array<{ id: string; nom: string }>
  expanded: boolean
  onToggleExpand: () => void
  onToggleTransfo: () => void
  onSaveProject: (updates: Partial<Project>) => void
  onDeleteProject: () => void
  onPatchProject: (updates: Partial<Project>) => void
  onOpenRoadmap?: () => void
  /** BUILD retenu mais pas encore validé DG pour la roadmap */
  roadmapPendingDg?: boolean
}) {
  const [draft, setDraft] = useState<Project>(project)
  const [pilotageError, setPilotageError] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  /** Après sync depuis `project`, on ignore un cycle d’auto-save (évite double POST à l’ouverture). */
  const hasMountedRef = useRef(false)
  /** Dernière fiche synchronisée dans le draft : évite d’écraser le formulaire à chaque patch parent (nom, etc.). */
  const syncedProjectIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (!expanded) {
      syncedProjectIdRef.current = null
      return
    }
    const openingNew =
      syncedProjectIdRef.current === null || syncedProjectIdRef.current !== project.id
    if (openingNew) {
      setDraft(project)
      setPilotageError(false)
      setConfirmDelete(false)
      syncedProjectIdRef.current = project.id
      hasMountedRef.current = false
    }
  }, [expanded, project])

  useEffect(() => {
    if (!expanded) return
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }

    const same =
      JSON.stringify({ ...project, planning: { ...emptyPlanning(), ...project.planning } }) ===
      JSON.stringify({ ...draft, planning: { ...emptyPlanning(), ...draft.planning } })
    if (same) return

    const timer = window.setTimeout(() => {
      onSaveProject({
        ...draft,
        planning: { ...emptyPlanning(), ...draft.planning },
      })
    }, 700)

    return () => {
      window.clearTimeout(timer)
    }
  }, [draft, expanded, onSaveProject, project])

  const displayScoreCollapsed = computeScore(project, coefs)
  const score = computeScore(draft, coefs)

  const updateDraftScore = (key: keyof Scores, v: number) => {
    setDraft((prev) => ({ ...prev, scores: { ...prev.scores, [key]: v } }))
  }

  const toggleDraftPlanning = (key: string) => {
    setDraft((prev) => {
      const merged = { ...emptyPlanning(), ...prev.planning }
      return { ...prev, planning: { ...merged, [key]: !merged[key] } }
    })
  }

  const toggleContributor = (directionId: string) => {
    setDraft((prev) => {
      const has = prev.contributorDirections.includes(directionId)
      const contributorDirections = has
        ? prev.contributorDirections.filter((d) => d !== directionId)
        : [...prev.contributorDirections, directionId]
      return { ...prev, contributorDirections }
    })
    setPilotageError(false)
  }

  const formula = `${(Object.keys(coefs) as Array<keyof Coefficients>).map((k) => `${draft.scores[k]}×${coefs[k]}`).join(' + ')}`
  const criteriaRows = (Object.keys(CRITERIA_META) as Array<keyof Scores>).map((key) => {
    const level = draft.scores[key]
    const description = CRITERIA_DESCRIPTIONS[key][level] ?? ''
    const points = level * coefs[key]
    return {
      key,
      label: CRITERIA_META[key].label,
      level,
      description: description.length > 30 ? `${description.slice(0, 30)}...` : description,
      coef: coefs[key],
      points,
    }
  })
  const scoreMax = (Object.keys(coefs) as Array<keyof Coefficients>).reduce((acc, key) => acc + (5 * coefs[key]), 0)
  const scoreRaw = criteriaRows.reduce((acc, row) => acc + row.points, 0)
  const scoreFinal = computeScore(draft, coefs)
  const evalLevels = [1, 2, 3, 4, 5] as const

  const titleLine = project.name.trim() || 'Nouveau projet'
  /** Projet transverse dès qu’au moins une direction co-pilote est sélectionnée (même périmètre DB). */
  const transverseMode = (draft.contributorDirections?.length ?? 0) > 0

  function handleCancel() {
    setDraft(project)
    onToggleExpand()
  }

  function handleDelete() {
    setConfirmDelete(false)
    onDeleteProject()
    onToggleExpand()
  }

  const contribLabel = transverseMode ? 'Directions co-pilotes *' : 'Directions contributrices'
  const contribRequired = transverseMode

  return (
    <div
      className={`project-card ${project.selected_for_transfo ? 'project-card--selected' : ''}`}
      style={{ '--perim-color': perimColor } as React.CSSProperties}
    >
      <div
        className="project-card__header project-card__header--compact"
        onClick={() => {
          if (!expanded) setDraft(project)
          onToggleExpand()
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            if (!expanded) setDraft(project)
            onToggleExpand()
          }
        }}
      >
        <div className="project-card__header-main">
          <span className={`type-badge type-badge--${project.type.toLowerCase()}`}>{project.type}</span>
          <span className="project-name-compact">{titleLine}</span>
          <MiniGantt24 planning={project.planning} color={perimColor} />
        </div>
        <div className="project-card__header-right">
          <ScoreRing40 score={displayScoreCollapsed} />
          <div className="project-card__header-actions">
            {project.type === 'BUILD' ? (
              <button
                type="button"
                className={`transfo-toggle ${project.selected_for_transfo ? 'transfo-toggle--on' : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleTransfo()
                }}
                title="Retenir pour le décideur"
              >
                {project.selected_for_transfo ? `★ #${dgRank} décideur` : '☆ Retenir'}
              </button>
            ) : (
              <span className="transfo-toggle transfo-toggle--placeholder" aria-hidden>
                ☆ Retenir
              </span>
            )}
            {onOpenRoadmap ? (
              <button
                type="button"
                className="roadmap-open-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  onOpenRoadmap()
                }}
              >
                → Construire la roadmap
              </button>
            ) : roadmapPendingDg ? (
              <button
                type="button"
                className="roadmap-open-btn roadmap-open-btn--pending"
                disabled
                title="En attente de validation décideur (Vue décideur → projets soumis pour la roadmap)"
              >
                Roadmap (attente décideur)
              </button>
            ) : (
              <span className="roadmap-open-btn roadmap-open-btn--placeholder" aria-hidden>
                Construire la roadmap
              </span>
            )}
            <span className="expand-icon">{expanded ? '▲' : '▼'}</span>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="project-card__body">
          <div className="project-sections project-sections--editor">
            <div className="project-editor-col project-editor-col--full">
              <div className="section-title">Identification du projet</div>
              <div className="identification-grid">
                <div className="identification-cell">
                  <label className="project-field">
                    <span>Thématique *</span>
                    <input value={draft.thematique} onChange={(e) => setDraft((p) => ({ ...p, thematique: e.target.value }))} placeholder="Ex: Digitalisation RH" />
                  </label>
                </div>
                <div className="identification-cell">
                  <div className="project-field">
                    <span>Type de projet *</span>
                    <div className="type-pills">
                      <button
                        type="button"
                        className={draft.type === 'RUN' ? 'type-pill type-pill--active' : 'type-pill'}
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          setDraft((p) => ({ ...p, type: 'RUN' }))
                        }}
                      >
                        RUN — Amélioration continue
                      </button>
                      <button
                        type="button"
                        className={draft.type === 'BUILD' ? 'type-pill type-pill--active' : 'type-pill'}
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          setDraft((p) => ({ ...p, type: 'BUILD' }))
                        }}
                      >
                        BUILD — Projet transformant
                      </button>
                    </div>
                    {draft.type === 'BUILD' && <div className="eligible-note">⭐ Éligible top 5 décideur</div>}
                    {draft.type === 'BUILD' && project.selected_for_transfo && !project.dg_validated_transfo && (
                      <div className="dg-pending-hint">
                        Soumis au décideur : la validation se fait dans <strong>Vue décideur</strong> avant d&apos;ouvrir la Maturity Roadmap.
                      </div>
                    )}
                    {draft.type === 'BUILD' && project.dg_validated_transfo && (
                      <div className="dg-ok-hint">Validé décideur — le projet est prêt pour la roadmap (chantiers & jalons).</div>
                    )}
                  </div>
                </div>

                <div className="identification-cell">
                  <label className="project-field">
                    <span>Sujet / Projet *</span>
                    <input
                      value={draft.name}
                      onChange={(e) => {
                        const v = e.target.value
                        setDraft((p) => ({ ...p, name: v }))
                        onPatchProject({ name: v })
                      }}
                      placeholder="Nom court du projet"
                    />
                  </label>
                </div>
                <div className="identification-cell">
                  <label className="project-field">
                    <span>Gains quantitatifs (€)</span>
                    <div className="input-prefix-wrap">
                      <span className="input-prefix">€</span>
                      <input type="number" value={draft.gains_quantitatifs ?? ''} onChange={(e) => setDraft((p) => ({ ...p, gains_quantitatifs: Number(e.target.value || 0) }))} placeholder="0" />
                    </div>
                  </label>
                </div>

                <div className="identification-cell">
                  <label className="project-field">
                    <span>Description / Problématique *</span>
                    <textarea rows={4} value={draft.problematique} onChange={(e) => setDraft((p) => ({ ...p, problematique: e.target.value }))} placeholder="Décrivez le problème que ce projet résout..." />
                  </label>
                </div>
                <div className="identification-cell">
                  <label className="project-field">
                    <span>Gains qualitatifs</span>
                    <textarea rows={2} value={draft.gains_qualitatifs ?? ''} onChange={(e) => setDraft((p) => ({ ...p, gains_qualitatifs: e.target.value }))} placeholder="Bénéfices non financiers attendus..." />
                  </label>
                </div>
              </div>
            </div>

            <div className="eval-criticite-hero">
              <div className="eval-section-opener">Indice de criticité</div>
              <div className="score-badge-wrap">
                <ScoreBadge score={score} />
              </div>
            </div>

            <div className="project-eval-layout">
              <div className="project-eval-header">
                <div className="section-title">Tables d&apos;évaluation (1 à 5)</div>
              </div>
              <div className="project-eval-grid">
                {(Object.keys(CRITERIA_META) as Array<keyof Scores>).map((k) => (
                  <div key={`eval-row-${k}`} className="project-eval-card">
                    <CritereSlider
                      key={k}
                      criteriaKey={k}
                      value={draft.scores[k]}
                      coef={coefs[k]}
                      onChange={(v) => updateDraftScore(k, v)}
                    />
                    <div className="eval-legend-card">
                      <table className="eval-legend-table">
                        <tbody>
                          {evalLevels.map((lvl) => (
                            <tr
                              key={`${k}-${lvl}`}
                              className={`eval-legend-row ${lvl === draft.scores[k] ? 'eval-legend-row--active' : ''}`}
                            >
                              <td className={`eval-legend-level ${lvl === draft.scores[k] ? 'eval-legend-level--active' : ''}`}>{lvl}</td>
                              <td className={`eval-legend-text ${lvl === draft.scores[k] ? 'eval-legend-text--active' : ''}`}>
                                {CRITERIA_DESCRIPTIONS[k][lvl]}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>

              <div className="project-eval-extras">
                <div className="competence-toggle">
                  <span>Compétences disponibles en interne ?</span>
                  <div className="toggle-options">
                    <button type="button" className={draft.competences_dispo ? 'toggle-pill toggle-pill--yes' : 'toggle-pill'} onClick={() => setDraft((p) => ({ ...p, competences_dispo: true }))}>OUI</button>
                    <button type="button" className={!draft.competences_dispo ? 'toggle-pill toggle-pill--no' : 'toggle-pill'} onClick={() => setDraft((p) => ({ ...p, competences_dispo: false }))}>NON</button>
                  </div>
                </div>

                <div className="score-summary">
                  <div className="score-summary-formula">
                    Score = ({formula}) normalisé
                  </div>
                  <div className="score-summary-value" style={{ color: getScoreColor(score) }}>{score}/100</div>
                </div>
              </div>
            </div>
          </div>

          <div className="project-planning project-planning--section-a">
            <div className="section-title">Planning prévisionnel</div>
            <GanttPilules planning={draft.planning} color={perimColor} editable onChange={toggleDraftPlanning} />
            <div className="recap-block">
              <div className="recap-title">Récapitulatif de l&apos;évaluation</div>
              <table className="recap-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>Niveau</th>
                    <th>Description</th>
                    <th>Coef</th>
                    <th>Points</th>
                  </tr>
                </thead>
                <tbody>
                  {criteriaRows.map((row) => (
                    <tr key={row.key}>
                      <td>{row.label}</td>
                      <td>{row.level}/5</td>
                      <td>{row.description}</td>
                      <td>×{row.coef}</td>
                      <td className="recap-points">{row.points}</td>
                    </tr>
                  ))}
                  <tr className="recap-total">
                    <td>TOTAL</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td className="recap-points">{scoreRaw}</td>
                  </tr>
                </tbody>
              </table>
              <div className="recap-lines">
                <div>Score brut : {scoreRaw} / {scoreMax} (max pondéré)</div>
                <div>Score final : <span className="recap-final-badge" style={{ background: scoreFinal === 0 ? 'color-mix(in srgb, var(--theme-text-muted) 35%, var(--theme-border))' : getScoreColor(scoreFinal) }}>{scoreFinal} — {getScoreLabel(scoreFinal)}</span></div>
              </div>
            </div>
          </div>

          <div className="pilotage-section">
            <div className="section-title">Pilotage &amp; contributeurs</div>
            {transverseMode && (
              <div className="pilotage-transverse-note">
                Ce projet comporte des directions co-pilotes : il est traité comme <strong>transverse</strong> et listé sous « Projets transverses ».
              </div>
            )}
            <label className="project-field">
              <span>Pilote pressenti du projet</span>
              <input value={draft.pilote} onChange={(e) => setDraft((p) => ({ ...p, pilote: e.target.value }))} placeholder="Nom du pilote" />
            </label>
            <div className="project-field">
              <span>
                {contribLabel}
              </span>
              <div className="contrib-pills">
                {contributorDirectionChoices.map((dir) => (
                  <button
                    key={dir.id}
                    type="button"
                    className={`contrib-pill ${draft.contributorDirections.includes(dir.id) ? 'contrib-pill--active' : ''}`}
                    onClick={() => toggleContributor(dir.id)}
                  >
                    {dir.nom}
                  </button>
                ))}
              </div>
              {transverseMode && contributorDirectionChoices.length === 0 && (
                <p className="pilotage-hint">Aucune direction métier listée sur cet espace. Demandez à un administrateur d’en créer une.</p>
              )}
              {pilotageError && contribRequired && (
                <div className="pilotage-err">Sélectionnez au moins une direction co-pilote.</div>
              )}
              <p className="pilotage-hint">Ces directions seront notifiées et auront accès à ce projet</p>
            </div>
          </div>

          <div className="project-form-actions project-form-actions--footer">
            <button type="button" className="project-btn project-btn--ghost" onClick={handleCancel}>Annuler</button>
            <button type="button" className="project-btn project-btn--danger" onClick={() => setConfirmDelete(true)}>Supprimer</button>
          </div>

          {confirmDelete && (
            <div className="project-delete-popin-backdrop" onClick={() => setConfirmDelete(false)}>
              <div className="project-delete-popin" onClick={(e) => e.stopPropagation()}>
                <h4>Supprimer ce projet ?</h4>
                <p>Cette action est définitive. Voulez-vous continuer ?</p>
                <div className="project-delete-popin-actions">
                  <button type="button" className="project-btn project-btn--ghost" onClick={() => setConfirmDelete(false)}>Annuler</button>
                  <button type="button" className="project-btn project-btn--danger" onClick={handleDelete}>Supprimer définitivement</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Vue Synthèse ─────────────────────────────────────────────────────────────

function SyntheseView({ perimetre, coefs }: { perimetre: Perimetre; coefs: Coefficients }) {
  const selected = perimetre.projects
    .filter((p) => p.type === 'BUILD')
    .filter((p) => p.selected_for_transfo)
    .sort((a, b) => computeScore(b, coefs) - computeScore(a, coefs))
    .slice(0, 5)

  return (
    <div className="synthese-view">
      <div className="synthese-header">
        <div className="synthese-bloc">
          <div className="synthese-bloc-label">Mission</div>
          <p className="synthese-bloc-text">{perimetre.mission || '— Non renseignée —'}</p>
        </div>
        <div className="synthese-bloc">
          <div className="synthese-bloc-label">Vision</div>
          <p className="synthese-bloc-text">{perimetre.vision || '— Non renseignée —'}</p>
        </div>
      </div>

      <div className="section-title" style={{ marginTop: 'var(--space-xl)' }}>
        Projets soumis au décideur ({selected.length}/5)
      </div>

      {selected.length === 0 && (
        <div className="empty-state">Aucun projet BUILD retenu pour le décideur.</div>
      )}

      <div className="synthese-projects">
        {selected.map((project, i) => {
          const score = computeScore(project, coefs)
          return (
            <div key={project.id} className="synthese-project-row">
              <div className="synthese-rank" style={{ color: perimetre.color }}>#{i + 1}</div>
              <div className="synthese-project-main">
                <div className="synthese-project-top">
                  <span className={`type-badge type-badge--${project.type.toLowerCase()}`}>{project.type}</span>
                  <strong className="synthese-project-name">{project.name}</strong>
                  <span className="synthese-thematique">{project.thematique}</span>
                  {project.dg_validated_transfo ? (
                    <span className="synthese-dg-ok" title="Validé décideur pour la roadmap">Validé décideur</span>
                  ) : (
                    <span className="synthese-dg-wait" title="En attente validation décideur">Attente décideur</span>
                  )}
                  <span className="synthese-score" style={{ color: getScoreColor(score) }}>{score === 0 ? '—' : score}pts</span>
                </div>
                <p className="synthese-problematique">{project.problematique}</p>
                <GanttPilules planning={project.planning} color={perimetre.color} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Vue Périmètre ────────────────────────────────────────────────────────────

function PerimetreView({
  perimetre,
  coefs,
  contributorDirectionChoices,
  expandedProjectId,
  onExpandedChange,
  onUpdateProject,
  onDeleteProject,
  onPatchProject,
  onOpenRoadmap,
}: {
  perimetre: Perimetre
  coefs: Coefficients
  contributorDirectionChoices: Array<{ id: string; nom: string }>
  expandedProjectId: string | null
  onExpandedChange: (id: string | null) => void
  onUpdateProject: (perimId: string, projId: string, updates: Partial<Project>) => Promise<void> | void
  onDeleteProject: (perimId: string, projId: string) => Promise<void> | void
  onPatchProject: (perimId: string, projId: string, updates: Partial<Project>) => void
  onOpenRoadmap?: (projetId: string) => void
}) {
  const [mode, setMode] = useState<'edition' | 'synthese'>('edition')
  const buildProjects = perimetre.projects
    .filter((p) => p.type === 'BUILD')
    .sort((a, b) => computeScore(b, coefs) - computeScore(a, coefs))
  const runProjects = perimetre.projects
    .filter((p) => p.type === 'RUN')
    .sort((a, b) => computeScore(b, coefs) - computeScore(a, coefs))
  const selectedBuilds = buildProjects.filter((p) => p.selected_for_transfo)
  const selectedCount = selectedBuilds.length
  const dgRanks = new Map(selectedBuilds.map((project, index) => [project.id, index + 1]))

  return (
    <div className="perimetre-view">
      <div className="perimetre-toolbar-row">
        <div className="perimetre-stats-inline">
          <span>{perimetre.projects.length} projet{perimetre.projects.length !== 1 ? 's' : ''}</span>
          <span>·</span>
          <span style={{ color: perimetre.color }}>{selectedCount}/5 soumis au décideur</span>
        </div>
        <div className="mode-toggle">
          <button
            type="button"
            className={`mode-btn ${mode === 'edition' ? 'mode-btn--active' : ''}`}
            onClick={() => setMode('edition')}
          >
            ✏️ Édition
          </button>
          <button
            type="button"
            className={`mode-btn ${mode === 'synthese' ? 'mode-btn--active' : ''}`}
            onClick={() => setMode('synthese')}
          >
            📋 Synthèse décideur
          </button>
        </div>
      </div>

      {mode === 'edition' ? (
        <div className="projects-list">
          <div className="projects-group-header">
            <span>Projets BUILD — classés par indice de criticité</span>
            <span className="projects-group-count">{selectedCount}/5 retenus</span>
          </div>
          {buildProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              coefs={coefs}
              perimColor={perimetre.color}
              contributorDirectionChoices={contributorDirectionChoices}
              expanded={expandedProjectId === project.id}
              onToggleExpand={() => onExpandedChange(expandedProjectId === project.id ? null : project.id)}
              dgRank={dgRanks.get(project.id)}
              onToggleTransfo={() => {
                if (!project.selected_for_transfo && selectedCount >= 5) return
                onUpdateProject(perimetre.id, project.id, { selected_for_transfo: !project.selected_for_transfo })
              }}
              onSaveProject={(updates) => onUpdateProject(perimetre.id, project.id, updates)}
              onDeleteProject={() => onDeleteProject(perimetre.id, project.id)}
              onPatchProject={(updates) => onPatchProject(perimetre.id, project.id, updates)}
              onOpenRoadmap={
                project.type === 'BUILD' && project.selected_for_transfo && project.dg_validated_transfo && onOpenRoadmap
                  ? () => onOpenRoadmap(project.id)
                  : undefined
              }
              roadmapPendingDg={
                project.type === 'BUILD' && project.selected_for_transfo && !project.dg_validated_transfo
              }
            />
          ))}

          <div className="projects-group-header projects-group-header--run">
            <span>Projets RUN — amélioration continue</span>
          </div>
          {runProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              coefs={coefs}
              perimColor={perimetre.color}
              contributorDirectionChoices={contributorDirectionChoices}
              expanded={expandedProjectId === project.id}
              onToggleExpand={() => onExpandedChange(expandedProjectId === project.id ? null : project.id)}
              onToggleTransfo={() => {}}
              onSaveProject={(updates) => onUpdateProject(perimetre.id, project.id, updates)}
              onDeleteProject={() => onDeleteProject(perimetre.id, project.id)}
              onPatchProject={(updates) => onPatchProject(perimetre.id, project.id, updates)}
            />
          ))}
        </div>
      ) : (
        <SyntheseView perimetre={perimetre} coefs={coefs} />
      )}
    </div>
  )
}

// ─── Panneau Coefficients ──────────────────────────────────────────────────────

function CoefPanel({
  coefs,
  onChange,
  onClose,
}: {
  coefs: Coefficients
  onChange: (k: keyof Coefficients, v: number) => void
  onClose: () => void
}) {
  return (
    <div className="coef-overlay" onClick={onClose}>
      <div className="coef-panel coef-panel--wide" onClick={(e) => e.stopPropagation()}>
        <div className="coef-panel-header">
          <h3>Coefficients de scoring</h3>
          <button type="button" className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="coef-panel-intro">
          <p>Ajustez les pondérations selon le contexte du client.</p>
          <p>Ces coefficients permettent de faire varier l&apos;importance relative de chaque critère dans le calcul du score.</p>
          <p>
            Le score obtenu mesure avant tout le niveau de criticité / d&apos;importance du sujet, et non à lui seul la valeur stratégique ou le caractère transformant du projet.
          </p>
        </div>
        <div className="coef-panel-help">
          <p className="coef-panel-help-title">Texte d&apos;aide</p>
          <p className="coef-panel-help-subtitle">Réglage par défaut recommandé :</p>
          <ul className="coef-panel-help-list">
            <li>Criticité : ×3</li>
            <li>Urgence : ×2</li>
            <li>Récurrence : ×2</li>
            <li>Temps : ×1</li>
            <li>ETP : ×1</li>
            <li>Investissement : ×1</li>
          </ul>
          <p className="coef-panel-help-subtitle">Logique du réglage par défaut :</p>
          <p className="coef-panel-help-logic">
            La criticité est surpondérée car elle constitue le critère central.
            L&apos;urgence et la récurrence viennent ensuite renforcer la lecture de la pression opérationnelle.
            Le temps, les ETP et l&apos;investissement permettent de qualifier l&apos;effort demandé, sans prendre le pas sur l&apos;importance du sujet.
          </p>
        </div>
        {(Object.keys(coefs) as Array<keyof Coefficients>).map((k) => (
          <div key={k} className="coef-row">
            <span className="coef-key">{CRITERIA_META[k].label}</span>
            <div className="coef-dots">
              {[1, 2, 3].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`coef-dot ${coefs[k] === v ? 'coef-dot--active' : ''}`}
                  onClick={() => onChange(k, v)}
                >
                  ×{v}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="coef-panel-alert" role="note">
          <p className="coef-panel-alert-title">Point de vigilance</p>
          <p>
            Modifier les coefficients change la logique de lecture du score. Il est recommandé de conserver un paramétrage stable pour comparer les projets entre eux.
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── Composant Principal ──────────────────────────────────────────────────────

export interface ProjectSelectorProps {
  memberDirectionName?: string
  /** `public.users.direction_id` : périmètre projet (tous les projets créés sont rattachés à cette ligne `directions`). */
  memberDirectionId?: string | null
  /**
   * Si vrai : un seul périmètre (ma direction) ; filtre UI « Ma direction » vs « Projets transverses »
   * selon la présence de co-pilotes (`directions_contributrices`). Pas d’onglet séparé sur la ligne DB `is_transverse`.
   */
  restrictToMemberDirections?: boolean
  workspaceId?: string | null
  /** Email Auth : lecture du cache profil pour préremplir direction / mission / vision. */
  memberProfileEmail?: string | null
  /** Ouvre la Maturity Roadmap (projet BUILD retenu). */
  onOpenRoadmap?: (projetId: string, directionId: string) => void
}

export default function ProjectSelector({
  memberDirectionName = 'Ma direction',
  memberDirectionId = null,
  restrictToMemberDirections = false,
  workspaceId = null,
  memberProfileEmail = null,
  onOpenRoadmap,
}: ProjectSelectorProps) {
  const [perimetres, setPerimetres] = useState<Perimetre[]>(() =>
    applyMemberDirectionPrefill(
      autoSelectTopBuildProjects(buildInitialPerimetres(memberDirectionName), DEFAULT_COEFFICIENTS),
      memberProfileEmail,
      memberDirectionId,
    ),
  )
  const [activeId, setActiveId] = useState<string>(DIR_PERIM_ID)
  const activeIdRef = useRef(activeId)
  useLayoutEffect(() => {
    activeIdRef.current = activeId
  }, [activeId])
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null)
  const [coefs, setCoefs] = useState<Coefficients>(DEFAULT_COEFFICIENTS)
  const [showCoefs, setShowCoefs] = useState(false)
  const [syncLoading, setSyncLoading] = useState(false)
  const [syncError, setSyncError] = useState<string | null>(null)
  /** Directions métier (non transverses) du workspace — co-pilotes projet transverse. */
  const [nonTransverseDirectionChoices, setNonTransverseDirectionChoices] = useState<
    Array<{ id: string; nom: string }>
  >([])
  /** CODIR / contributeur : vue liste locale ou projets avec au moins un co-pilote. */
  const [memberProjectScopeFilter, setMemberProjectScopeFilter] = useState<'local' | 'transverse'>('local')
  const effectiveMemberDirIdRef = useRef<string | null>(null)
  const pendingCreateRef = useRef<Record<string, Promise<string>>>({})

  useEffect(() => {
    const name = memberDirectionName.trim() || 'Ma direction'
    setPerimetres((prev) => prev.map((p) => (p.id === DIR_PERIM_ID ? { ...p, name } : p)))
  }, [memberDirectionName])

  useEffect(() => {
    setPerimetres((prev) => applyMemberDirectionPrefill(prev, memberProfileEmail, memberDirectionId))
  }, [memberProfileEmail, memberDirectionId])

  useEffect(() => {
    if (!workspaceId) return
    let cancelled = false
    void (async () => {
      setSyncLoading(true)
      setSyncError(null)
      try {
        let directions = await getWorkspaceDirections(workspaceId)

        if (directions.length === 0) {
          const appUser = await getCurrentUser()
          const createdDirection = await createDirection({
            workspace_id: workspaceId,
            user_id: appUser?.id ?? null,
            nom: memberDirectionName.trim() || 'Ma direction',
            type: 'Fonctionnel',
            mission: null,
            vision: null,
            color: PERIMETRE_COLORS[0],
            is_transverse: false,
          })
          const createdTransverse = await createDirection({
            workspace_id: workspaceId,
            user_id: appUser?.id ?? null,
            nom: 'Projets transverses',
            type: null,
            mission: null,
            vision: null,
            color: PERIMETRE_COLORS[1],
            is_transverse: true,
          })
          directions = [createdDirection as DbDirection, createdTransverse as DbDirection]
        }

        const hydrated = await Promise.all(
          directions.map(async (d, idx) => {
            const projets = await getDirectionProjets(d.id)
            return {
              id: d.id,
              name: d.nom,
              color: d.color || PERIMETRE_COLORS[idx % PERIMETRE_COLORS.length],
              mission: d.mission ?? '',
              vision: d.vision ?? '',
              isTransverse: Boolean(d.is_transverse),
              projects: projets.map(mapDbProjetToProject),
            } satisfies Perimetre
          }),
        )

        if (cancelled) return

        setNonTransverseDirectionChoices(
          directions
            .filter((d) => !d.is_transverse)
            .map((d) => ({ id: d.id, nom: (d.nom ?? '').trim() }))
            .filter((d) => Boolean(d.nom))
            .sort((a, b) => a.nom.localeCompare(b.nom, 'fr')),
        )

        const effectiveMemberDirectionId = resolveEffectiveMemberDirectionId(
          hydrated,
          memberDirectionId,
          memberDirectionName,
        )
        effectiveMemberDirIdRef.current = restrictToMemberDirections ? effectiveMemberDirectionId : null

        // CODIR / contributeur : un seul périmètre DB = ma direction ; transverse = co-pilotes sur le projet (UI).
        if (restrictToMemberDirections) {
          if (!effectiveMemberDirectionId) {
            setPerimetres([])
            setActiveId(DIR_PERIM_ID)
            return
          }
          const mine = hydrated.find((p) => p.id === effectiveMemberDirectionId)
          if (!mine) {
            setPerimetres([])
            setActiveId(DIR_PERIM_ID)
            return
          }
          setPerimetres([mine])
          setActiveId(mine.id)
          return
        }

        let visible = hydrated
        setPerimetres(visible)

        let nextActive: string
        if (activeIdRef.current && visible.some((p) => p.id === activeIdRef.current)) {
          nextActive = activeIdRef.current
        } else {
          nextActive = visible[0]?.id ?? DIR_PERIM_ID
        }
        setActiveId(nextActive)
      } catch (error) {
        if (cancelled) return
        setNonTransverseDirectionChoices([])
        const message = typeof error === 'object' && error && 'message' in error
          ? String((error as { message?: unknown }).message ?? '')
          : ''
        const normalized = message.toLowerCase()
        if (normalized.includes('row-level security')) {
          setSyncError(
            "Vous n'avez pas les droits pour créer automatiquement les directions sur cet espace. Demandez à un consultant/admin de les initialiser.",
          )
        } else {
          setSyncError(message || 'Erreur de synchronisation Supabase')
        }
      } finally {
        if (!cancelled) setSyncLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [workspaceId, memberDirectionName, memberDirectionId, restrictToMemberDirections])

  const active = perimetres.find((p) => p.id === activeId) ?? perimetres[0]

  const copilotDirectionChoicesForForm = useMemo(() => {
    if (memberDirectionId) {
      return nonTransverseDirectionChoices.filter((d) => d.id !== memberDirectionId)
    }
    const mine = memberDirectionName.trim()
    if (!mine) return nonTransverseDirectionChoices
    return nonTransverseDirectionChoices.filter((d) => !directionDisplayNamesMatch(mine, d.nom))
  }, [nonTransverseDirectionChoices, memberDirectionId, memberDirectionName])

  const displayPerimetre = useMemo(() => {
    if (!active) return null
    if (!restrictToMemberDirections) return active
    const filtered = active.projects.filter((p) => {
      const hasCo = (p.contributorDirections?.length ?? 0) > 0
      return memberProjectScopeFilter === 'transverse' ? hasCo : !hasCo
    })
    return { ...active, projects: filtered }
  }, [active, restrictToMemberDirections, memberProjectScopeFilter])

  function resolveDirectionIdForWrite(perimId: string): string | null {
    if (perimId && !perimId.startsWith('perim-')) return perimId
    const directionCandidate = perimetres.find((p) => !p.isTransverse && !p.id.startsWith('perim-'))
    const transverseCandidate = perimetres.find((p) => p.isTransverse && !p.id.startsWith('perim-'))
    if (perimId === TRANS_PERIM_ID) return transverseCandidate?.id ?? null
    if (perimId === DIR_PERIM_ID) return directionCandidate?.id ?? null
    return null
  }

  function handleOpenRoadmap(projetId: string) {
    if (!onOpenRoadmap || !active) return
    const dirId =
      restrictToMemberDirections && effectiveMemberDirIdRef.current
        ? effectiveMemberDirIdRef.current
        : resolveDirectionIdForWrite(active.id)
    if (!dirId) {
      setSyncError('Synchronisation des directions en cours. Réessayez dans quelques secondes.')
      return
    }
    onOpenRoadmap(projetId, dirId)
  }

  function updateProjectLocal(perimId: string, projId: string, updates: Partial<Project>) {
    setPerimetres((prev) =>
      prev.map((p) =>
        p.id !== perimId ? p : {
          ...p,
          projects: p.projects.map((pr) =>
            pr.id !== projId ? pr : { ...pr, ...updates },
          ),
        },
      ),
    )
  }

  async function persistProject(perimId: string, projId: string, updates: Partial<Project>) {
    updateProjectLocal(perimId, projId, updates)
    if (!workspaceId) return
    const resolvedPerimId =
      restrictToMemberDirections && effectiveMemberDirIdRef.current
        ? effectiveMemberDirIdRef.current
        : resolveDirectionIdForWrite(perimId)
    if (!resolvedPerimId) {
      setSyncError('Synchronisation des directions en cours. Réessayez dans quelques secondes.')
      return
    }

    const perimetre = perimetres.find((p) => p.id === perimId)
    const current = perimetre?.projects.find((pr) => pr.id === projId)
    const merged = current ? { ...current, ...updates } as Project : null
    if (!merged) return

    try {
      if (merged.id.startsWith('proj-')) {
        if (!pendingCreateRef.current[projId]) {
          pendingCreateRef.current[projId] = (async () => {
            const created = await createProjet(mapProjectToDbProjet(merged, resolvedPerimId, workspaceId))
            await setProjetDirectionsContributrices(created.id, merged.contributorDirections ?? [])
            const hydrated = mapDbProjetToProject({
              ...(created as DbProjet),
              directions_contributrices: merged.contributorDirections ?? [],
            })
            setPerimetres((prev) =>
              prev.map((p) =>
                p.id !== perimId ? p : {
                  ...p,
                  projects: p.projects.map((pr) => (pr.id === projId ? hydrated : pr)),
                },
              ),
            )
            setExpandedProjectId(hydrated.id)
            return hydrated.id
          })().finally(() => {
            delete pendingCreateRef.current[projId]
          })
        }
        const realId = await pendingCreateRef.current[projId]
        const updated = await updateProjet(realId, mapProjectToDbProjet(merged, resolvedPerimId, workspaceId))
        await setProjetDirectionsContributrices(realId, merged.contributorDirections ?? [])
        const hydrated = mapDbProjetToProject({
          ...(updated as DbProjet),
          directions_contributrices: merged.contributorDirections ?? [],
        })
        setPerimetres((prev) =>
          prev.map((p) =>
            p.id !== perimId ? p : {
              ...p,
              projects: p.projects.map((pr) => (pr.id === realId || pr.id === projId ? hydrated : pr)),
            },
          ),
        )
      } else {
        const updated = await updateProjet(merged.id, mapProjectToDbProjet(merged, resolvedPerimId, workspaceId))
        await setProjetDirectionsContributrices(merged.id, merged.contributorDirections ?? [])
        const hydrated = mapDbProjetToProject({
          ...(updated as DbProjet),
          directions_contributrices: merged.contributorDirections ?? [],
        })
        setPerimetres((prev) =>
          prev.map((p) =>
            p.id !== perimId ? p : {
              ...p,
              projects: p.projects.map((pr) => (pr.id === merged.id ? hydrated : pr)),
            },
          ),
        )
      }
    } catch (error) {
      const message = typeof error === 'object' && error && 'message' in error
        ? String((error as { message?: unknown }).message ?? '')
        : ''
      setSyncError(message || 'Erreur lors de la sauvegarde du projet')
    }
  }

  async function removeProject(perimId: string, projId: string) {
    setPerimetres((prev) =>
      prev.map((p) =>
        p.id !== perimId ? p : { ...p, projects: p.projects.filter((pr) => pr.id !== projId) },
      ),
    )
    if (!workspaceId) return
    if (projId.startsWith('proj-')) return
    try {
      await deleteProjet(projId)
    } catch (error) {
      const message = typeof error === 'object' && error && 'message' in error
        ? String((error as { message?: unknown }).message ?? '')
        : ''
      setSyncError(message || 'Erreur lors de la suppression du projet')
    }
  }

  function addProject() {
    if (!active) return
    const canWrite = restrictToMemberDirections && effectiveMemberDirIdRef.current
      ? true
      : Boolean(resolveDirectionIdForWrite(active.id))
    if (workspaceId && !canWrite) {
      setSyncError('Les directions ne sont pas encore prêtes. Patientez quelques secondes puis réessayez.')
      return
    }
    const empty = createEmptyProject()
    setPerimetres((prev) =>
      prev.map((p) =>
        p.id === active.id ? { ...p, projects: [empty, ...p.projects] } : p,
      ),
    )
    setExpandedProjectId(empty.id)
  }

  function selectTab(id: string) {
    setActiveId(id)
    setExpandedProjectId(null)
  }

  if (!workspaceId) {
    return (
      <>
        <style>{CSS}</style>
        <div className="ps-root">
          <main className="ps-main">
            <div className="ps-empty">
              <div className="ps-empty-icon">◈</div>
              <h3>Sélectionnez d&apos;abord un espace entreprise</h3>
              <p>
                Tant qu&apos;aucun workspace n&apos;est actif, les projets ne peuvent pas être enregistrés durablement.
                Ouvrez <strong>Paramètres</strong>, choisissez une entreprise, puis revenez dans <strong>Projets transformants</strong>.
              </p>
            </div>
          </main>
        </div>
      </>
    )
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="ps-root">
        <main className="ps-main">
          <div className="ps-page-header">
            <div>
              <h1 className="ps-page-title">Sélection de projets transformants</h1>
              <p className="ps-page-sub">Les projets BUILD sont classés par indice de criticité — le top 5 est soumis au décideur</p>
            </div>
            <div className="ps-legend">
              <span className="legend-item"><span className="legend-dot" style={{ background: 'var(--score-critical)' }} />≥75</span>
              <span className="legend-item"><span className="legend-dot" style={{ background: 'var(--score-caramel-4)' }} />≥50</span>
              <span className="legend-item"><span className="legend-dot" style={{ background: 'var(--score-caramel-3)' }} />≥25</span>
              <span className="legend-item"><span className="legend-dot" style={{ background: 'var(--score-caramel-2)' }} />&lt;25</span>
            </div>
          </div>

          <div className="ps-toolbar">
            <div className="ps-pills">
              {restrictToMemberDirections ? (
                <>
                  <button
                    type="button"
                    className={`ps-pill ${memberProjectScopeFilter === 'local' ? 'ps-pill--active' : ''}`}
                    onClick={() => {
                      setMemberProjectScopeFilter('local')
                      setExpandedProjectId(null)
                    }}
                  >
                    Ma direction
                    <span className="ps-pill-dot" style={{ background: active?.color ?? 'var(--theme-accent)' }} aria-hidden />
                  </button>
                  <button
                    type="button"
                    className={`ps-pill ${memberProjectScopeFilter === 'transverse' ? 'ps-pill--active' : ''}`}
                    onClick={() => {
                      setMemberProjectScopeFilter('transverse')
                      setExpandedProjectId(null)
                    }}
                  >
                    Projets transverses
                    <span className="ps-pill-dot" style={{ background: 'var(--theme-accent)' }} aria-hidden />
                  </button>
                </>
              ) : (
                perimetres.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`ps-pill ${activeId === p.id ? 'ps-pill--active' : ''}`}
                    onClick={() => selectTab(p.id)}
                  >
                    {p.name}
                    <span className="ps-pill-dot" style={{ background: p.color }} aria-hidden />
                  </button>
                ))
              )}
            </div>
            <div className="ps-toolbar-right">
              <button type="button" className="ps-add-project" onClick={addProject}>
                + Ajouter un projet →
              </button>
              <button type="button" className="ps-coef-fab" onClick={() => setShowCoefs(true)} title="Coefficients">
                ⚙
              </button>
            </div>
          </div>

          {displayPerimetre && (
            <PerimetreView
              perimetre={displayPerimetre}
              coefs={coefs}
              contributorDirectionChoices={copilotDirectionChoicesForForm}
              expandedProjectId={expandedProjectId}
              onExpandedChange={setExpandedProjectId}
              onUpdateProject={persistProject}
              onDeleteProject={removeProject}
              onPatchProject={updateProjectLocal}
              onOpenRoadmap={onOpenRoadmap ? handleOpenRoadmap : undefined}
            />
          )}
          {!syncLoading && restrictToMemberDirections && perimetres.length === 0 && (
            <p className="ps-sync-note" role="status">
              Aucune direction métier n’est résolue pour votre profil. Ouvrez <strong>Mon profil</strong>, renseignez le nom exact de votre direction (ou enregistrez pour aligner le rattachement), puis réessayez.
            </p>
          )}
          {!syncLoading && !restrictToMemberDirections && perimetres.length === 0 && (
            <p className="ps-sync-note" role="status">
              Aucun périmètre direction sur cet espace. Un consultant ou admin peut initialiser les directions.
            </p>
          )}
          {syncLoading && <p className="ps-sync-note">Synchronisation en cours...</p>}
          {syncError && <p className="ps-sync-err">{syncError}</p>}
        </main>

        {showCoefs && (
          <CoefPanel
            coefs={coefs}
            onChange={(k, v) => setCoefs((c) => ({ ...c, [k]: v }))}
            onClose={() => setShowCoefs(false)}
          />
        )}
      </div>
    </>
  )
}

// ─── CSS intégré ──────────────────────────────────────────────────────────────

const CSS = `
/* ── Root ── */
.ps-root {
  min-height: 100svh;
  background: transparent;
  color: var(--theme-text);
  font-family: var(--font-body);
  font-size: var(--fs-base);
}

/* ── Toolbar onglets ── */
.ps-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  flex-wrap: wrap;
  margin-bottom: var(--space-md);
}

.ps-pills {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.ps-pill {
  appearance: none;
  border: 1px solid var(--theme-border);
  background: transparent;
  border-radius: 999px;
  padding: 8px 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--theme-text-muted);
  cursor: pointer;
  font-family: var(--font-body);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s, border-color 0.2s, color 0.2s, box-shadow 0.2s;
}

.ps-pill:hover {
  color: var(--theme-text);
  border-color: color-mix(in srgb, var(--theme-accent) 35%, var(--theme-border));
}

.ps-pill--active {
  background: var(--theme-bg-card);
  border-color: var(--theme-accent);
  color: var(--theme-text);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--theme-accent) 16%, transparent);
}

.ps-pill-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.ps-toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}

.ps-add-project {
  appearance: none;
  border: none;
  background: var(--theme-accent);
  color: var(--theme-on-accent);
  border-radius: var(--ui-radius-control);
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font-body);
  transition: transform 0.15s, background 0.2s, filter 0.2s;
}

.ps-add-project:hover {
  filter: brightness(0.92);
  transform: translateY(-1px);
}

.ps-add-project:focus-visible {
  outline: none;
  box-shadow: var(--ui-focus-ring);
}

.ps-coef-fab {
  appearance: none;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  border: 1px solid var(--theme-border);
  background: var(--theme-bg-card);
  color: var(--theme-text-muted);
  cursor: pointer;
  font-size: 1.1rem;
  transition: border-color 0.2s, color 0.2s;
}

.ps-coef-fab:hover {
  border-color: var(--theme-accent);
  color: var(--theme-text);
}

/* ── Main ── */
.ps-main {
  flex: 1;
  min-width: 0;
  width: 100%;
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.ps-page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-xl);
  flex-wrap: wrap;
}

.ps-page-title {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
  /* Couleur : hérite des règles h1 globales (theme-text clair / orecchiette-800 sombre) */
  margin: 0 0 var(--space-xs);
}

.ps-page-sub {
  font-family: var(--font-body);
  font-size: var(--text-lg);
  font-weight: 400;
  line-height: 1.6;
  color: color-mix(in srgb, var(--theme-text) 85%, var(--theme-bg-page));
  margin: 0;
}

.ps-sync-note {
  margin: 0;
  font-size: 12px;
  color: color-mix(in srgb, var(--theme-text) 82%, var(--theme-bg-card));
}

.ps-sync-err {
  margin: 0;
  font-size: 12px;
  color: var(--score-critical);
}

.ps-empty {
  min-height: 48svh;
  border: 1px dashed var(--theme-border);
  border-radius: var(--radius-lg);
  background: var(--theme-bg-card);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: center;
  padding: var(--space-xl);
}

.ps-empty-icon {
  width: 48px;
  height: 48px;
  color: var(--theme-text-muted);
}

.ps-empty h3 {
  margin: 0;
  color: var(--theme-text);
  font-family: var(--font-display);
  font-size: 1.15rem;
}

.ps-empty p {
  margin: 0;
  color: var(--theme-text-muted);
  font-size: 0.85rem;
}

.ps-empty-btn {
  margin-top: 4px;
  border: 1px solid var(--theme-accent);
  background: var(--theme-accent);
  color: var(--theme-on-accent);
  border-radius: var(--ui-radius-control);
  padding: 9px 14px;
  font-weight: 600;
  font-size: 0.82rem;
}

.ps-legend {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
  align-items: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  color: color-mix(in srgb, var(--theme-text) 80%, var(--theme-bg-card));
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

/* ── Périmètre ── */
.perimetre-view {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.perimetre-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg) var(--space-xl);
  background: var(--theme-bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--theme-border);
  flex-wrap: wrap;
}

.perimetre-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
}

.perimetre-name {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0 0 2px;
  color: var(--theme-text);
}

.perimetre-stats {
  font-size: 0.82rem;
  color: var(--theme-text-muted);
  display: flex;
  gap: var(--space-sm);
}

.mode-toggle {
  margin-left: auto;
  display: flex;
  gap: var(--space-xs);
  background: var(--glass-bg-chip);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-md);
  padding: 5px;
  box-shadow: var(--glass-highlight);
  backdrop-filter: blur(12px) saturate(1.2);
  -webkit-backdrop-filter: blur(12px) saturate(1.2);
}

.mode-btn {
  appearance: none;
  border: none;
  background: transparent;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  color: var(--theme-text-muted);
  transition: background var(--transition), color var(--transition);
}

.mode-btn--active {
  background: color-mix(in srgb, var(--glass-bg-card) 88%, var(--brand-bordeaux) 12%);
  color: var(--theme-text);
  box-shadow: var(--shadow-sm);
}

/* ── Projet Card ── */
.projects-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

.projects-group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  margin-top: var(--space-sm);
  padding: var(--space-md) var(--space-lg);
  border-radius: var(--radius-md);
  background: var(--glass-bg-chip);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-highlight);
  backdrop-filter: blur(14px) saturate(1.25);
  -webkit-backdrop-filter: blur(14px) saturate(1.25);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--theme-text-muted);
}

.projects-group-header--run {
  margin-top: var(--space-lg);
}

.projects-group-count {
  color: var(--theme-text-muted);
}

.project-card {
  position: relative;
  background: var(--glass-bg-card);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-highlight), var(--glass-shadow), var(--shadow-sm);
  border-radius: var(--radius-lg);
  overflow: hidden;
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
  transition: border-color var(--transition), box-shadow var(--transition);
}

.project-card--selected {
  border-color: color-mix(in srgb, var(--perim-color) 55%, var(--glass-border));
  box-shadow: var(--glass-highlight), 0 0 0 1px color-mix(in srgb, var(--perim-color) 45%, transparent), var(--glass-shadow), var(--shadow-sm);
}

.project-card__header {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-lg) var(--space-xl);
  cursor: pointer;
  transition: background var(--transition);
}

.project-card__header--compact {
  flex-wrap: nowrap;
  gap: 14px;
  padding: 16px 20px;
  align-items: center;
  justify-content: space-between;
}

.project-card__header-main {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
}

.project-card__header--compact .type-badge {
  flex-shrink: 0;
}

.project-name-compact {
  flex: 1;
  min-width: 48px;
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  word-spacing: normal;
  color: var(--theme-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.project-card__header-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.project-card__header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.mini-gantt-24-wrap {
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex-shrink: 1;
  min-width: 0;
  max-width: min(360px, 55vw);
  margin-right: 14px;
  padding-right: 10px;
  box-sizing: border-box;
}

.mini-gantt-24__markers {
  position: relative;
  height: 12px;
  min-width: 180px;
}

.mini-gantt-24__marker {
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  font-size: 8px;
  line-height: 1;
  font-weight: 700;
  color: var(--theme-text-muted);
  text-align: center;
  white-space: nowrap;
}

.mini-gantt-24__marker--start {
  transform: translateX(-50%);
}

.mini-gantt-24__marker--end {
  transform: translateX(-50%);
}

.mini-gantt-24 {
  display: flex;
  flex-direction: row;
  gap: 2px;
  flex-shrink: 1;
  min-width: 0;
  align-items: center;
  max-width: min(360px, 55vw);
  overflow: hidden;
}

.mini-gantt-24__cell {
  width: 10px;
  min-width: 9px;
  flex: 1 0 9px;
  max-width: 12px;
  height: 18px;
  border-radius: 2px;
  background: var(--theme-border);
  flex-shrink: 0;
}

.score-ring-40 {
  position: relative;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  align-self: center;
}

.score-ring-40__svg {
  width: 40px;
  height: 40px;
  display: block;
}

.score-ring-40__val {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 800;
  pointer-events: none;
}

.perimetre-toolbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  flex-wrap: wrap;
  margin-bottom: var(--space-sm);
}

.perimetre-stats-inline {
  font-size: 0.82rem;
  color: var(--theme-text-muted);
  display: flex;
  gap: var(--space-sm);
  align-items: center;
}

.pilotage-section {
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--theme-border);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.pilotage-transverse-note {
  background: color-mix(in srgb, var(--theme-accent) 8%, transparent);
  border-left: 3px solid var(--theme-accent);
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 13px;
  color: var(--theme-text-muted);
  line-height: 1.45;
}

.contrib-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}

.contrib-pill {
  appearance: none;
  border: 1px solid var(--theme-border);
  background: transparent;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--theme-text-muted);
  cursor: pointer;
  font-family: var(--font-body);
  transition: background 0.2s, border-color 0.2s, color 0.2s;
}

.contrib-pill--active {
  background: var(--theme-accent);
  border-color: var(--theme-accent);
  color: var(--theme-on-accent);
}

.pilotage-hint {
  margin: 4px 0 0;
  font-size: 11px;
  color: var(--theme-text-muted);
  font-style: italic;
}

.pilotage-err {
  margin-top: 6px;
  font-size: 12px;
  color: var(--score-critical);
  font-weight: 600;
}

.project-planning--section-a {
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--theme-border);
}

.project-form-actions--footer {
  margin-top: var(--space-lg);
  padding-top: var(--space-md);
  border-top: 1px solid var(--theme-border);
}

.project-card__header:hover {
  background: color-mix(in srgb, var(--theme-border) 44%, var(--theme-bg-card));
}

.project-card__meta {
  flex: 1;
  min-width: 0;
}

.project-card__top {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-xs);
  flex-wrap: wrap;
}

.type-badge {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 2px 8px;
  border-radius: var(--ui-radius-badge);
}

.type-badge--build {
  background: color-mix(in srgb, var(--brand-bordeaux) 15%, transparent);
  color: var(--brand-bordeaux);
  border: 1px solid var(--brand-bordeaux);
}

.type-badge--run {
  background: color-mix(in srgb, var(--score-caramel-3) 18%, transparent);
  color: var(--score-caramel-4);
  border: 1px solid color-mix(in srgb, var(--score-caramel-3) 65%, var(--theme-border));
}

.project-thematique {
  font-size: 0.75rem;
  color: var(--theme-text-muted);
  font-style: italic;
}

.competence-warn {
  font-size: 0.72rem;
  color: var(--score-caramel-4);
  font-weight: 600;
}

.project-name {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--theme-text);
  margin: 0 0 4px;
}

.project-problematique {
  font-size: 0.82rem;
  color: var(--theme-text-muted);
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.project-card__right {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  flex-shrink: 0;
}

.expand-icon {
  font-size: 0.7rem;
  color: var(--theme-text-muted);
}

/* ── Score Badge ── */
.score-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  position: relative;
  width: 110px;
  min-height: 120px;
  justify-content: flex-start;
}

.score-ring {
  width: 80px;
  height: 80px;
}

.score-value {
  position: absolute;
  width: 80px;
  height: 80px;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 800;
  font-family: var(--font-display);
  line-height: 1;
  pointer-events: none;
  text-align: center;
}

.score-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: 0.05em;
  position: static;
  transform: none;
  margin-top: 14px;
  white-space: nowrap;
  line-height: 1.2;
  text-align: center;
}

/* ── Transfo Toggle ── */
.transfo-toggle {
  appearance: none;
  border: 1px solid var(--theme-border);
  background: transparent;
  padding: 4px 10px;
  min-width: 94px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  color: var(--theme-text-muted);
  white-space: nowrap;
  text-align: center;
  font-family: var(--font-body);
  transition: all var(--transition);
}

.roadmap-open-btn {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--perim-color) 45%, var(--glass-border));
  border-radius: var(--ui-radius-control);
  padding: 6px 10px;
  min-width: 168px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  background: color-mix(in srgb, var(--perim-color) 12%, transparent);
  color: var(--theme-text);
  white-space: nowrap;
  text-align: center;
}
.roadmap-open-btn:hover {
  background: color-mix(in srgb, var(--perim-color) 22%, transparent);
}

.roadmap-open-btn--pending {
  opacity: 0.65;
  cursor: not-allowed;
  border-style: dashed;
}

.roadmap-open-btn--placeholder {
  visibility: hidden;
  pointer-events: none;
}

.transfo-toggle--on {
  border-color: var(--perim-color);
  color: var(--perim-color);
  background: color-mix(in srgb, var(--perim-color) 10%, transparent);
}

.transfo-toggle--placeholder {
  visibility: hidden;
  pointer-events: none;
}

/* ── Corpo du projet ── */
.project-card__body {
  padding: var(--space-2xl) var(--space-2xl) var(--space-3xl);
  border-top: 1px solid var(--glass-border);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--glass-bg-chip) 35%, transparent) 0%,
    transparent 48%
  );
  backdrop-filter: blur(10px) saturate(1.15);
  -webkit-backdrop-filter: blur(10px) saturate(1.15);
}

.project-desc-full {
  font-size: 0.88rem;
  color: var(--theme-text-muted);
  line-height: 1.55;
  margin: 0 0 var(--space-lg);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--theme-border);
}

.project-sections {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2xl);
}

.project-sections--editor {
  align-items: start;
}

.project-editor-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.project-editor-col--full {
  grid-column: 1 / -1;
}

.identification-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2xl) var(--space-2xl);
}

.identification-cell {
  display: flex;
  flex-direction: column;
}

.eval-section-opener {
  text-align: center;
  font-size: 0.86rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: none;
  color: var(--theme-text-muted);
  margin: 0;
}

.eval-criticite-hero {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin: 6px 0 10px;
}

.project-eval-layout {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xl);
}

.project-eval-header {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.project-eval-header .section-title {
  margin-bottom: 0;
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 700;
  color: color-mix(in srgb, var(--theme-text-muted) 92%, var(--theme-accent) 8%);
}

.project-eval-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-xl);
}

.project-eval-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  min-width: 0;
  --score-card-inset-x: 18px;
  padding: 20px 20px 22px;
  border-radius: var(--ui-radius-panel);
  border: 1px solid color-mix(in srgb, var(--theme-border) 48%, transparent);
  background:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--theme-bg-card) 95%, #ffffff 5%) 0%,
      color-mix(in srgb, var(--theme-bg-card) 92%, #f6fafc 8%) 100%
    );
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, #ffffff 40%, transparent),
    0 10px 26px color-mix(in srgb, #0a141b 9%, transparent);
  backdrop-filter: blur(10px) saturate(1.1);
  -webkit-backdrop-filter: blur(10px) saturate(1.1);
}

.project-eval-extras {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-2xl);
  align-items: start;
  margin-top: 2px;
}

.eval-legend-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.eval-legend-card {
  border: 1px solid color-mix(in srgb, var(--theme-border) 38%, transparent);
  border-radius: var(--ui-radius-panel);
  background: color-mix(in srgb, var(--theme-bg-card) 92%, transparent);
  box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff 34%, transparent);
  overflow: hidden;
}

.eval-legend-title {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: none;
  color: var(--theme-text-muted);
  padding: 0 4px 12px;
  background: transparent;
}

.eval-legend-table {
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;
}

.eval-legend-table td {
  padding: 13px 12px;
  font-size: 0.84rem;
  line-height: 1.38;
  color: color-mix(in srgb, var(--theme-text) 90%, var(--theme-bg-card));
  border-top: 1px solid color-mix(in srgb, var(--theme-border) 22%, transparent);
}

.eval-legend-row--active td {
  background: color-mix(in srgb, var(--theme-accent) 14%, transparent);
  border-top-color: color-mix(in srgb, var(--theme-accent) 46%, transparent);
  box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff 24%, transparent);
}

.eval-legend-row--active td:first-child {
  box-shadow:
    inset 3px 0 0 color-mix(in srgb, var(--theme-accent) 74%, #2f88d8),
    inset 0 1px 0 color-mix(in srgb, #ffffff 24%, transparent);
  border-top-left-radius: var(--ui-radius-control);
  border-bottom-left-radius: var(--ui-radius-control);
}

.eval-legend-row--active td:last-child {
  border-top-right-radius: var(--ui-radius-control);
  border-bottom-right-radius: var(--ui-radius-control);
}

.eval-legend-level {
  width: 36px;
  text-align: center;
  font-weight: 800;
  color: var(--theme-text);
}

.eval-legend-level--active {
  color: var(--theme-accent);
}

.eval-legend-text--active {
  font-weight: 700;
  color: var(--theme-text);
}

.project-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.project-field span {
  font-size: var(--fs-small);
  font-weight: 700;
  color: var(--theme-text);
}

.project-field input,
.project-field textarea {
  border: 1px solid var(--glass-border);
  border-radius: var(--ui-radius-control);
  height: 48px;
  padding: 0 16px;
  font-family: var(--font-body);
  background: var(--glass-bg-chip);
  color: var(--theme-text);
  box-shadow: var(--glass-highlight);
  backdrop-filter: blur(12px) saturate(1.2);
  -webkit-backdrop-filter: blur(12px) saturate(1.2);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.project-field textarea {
  height: auto;
  padding: 14px 16px;
  resize: vertical;
}

.project-field input:focus,
.project-field textarea:focus {
  outline: none;
  border-color: color-mix(in srgb, var(--brand-bordeaux) 55%, var(--glass-border));
  box-shadow: var(--glass-highlight), var(--ui-focus-ring);
}

.input-prefix-wrap {
  position: relative;
}

.input-prefix {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--theme-text-muted);
}

.input-prefix-wrap input {
  padding-left: 28px;
}

.type-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.type-pill {
  border: 1px solid var(--glass-border);
  border-radius: 999px;
  padding: 9px 16px;
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--glass-bg-chip);
  color: var(--theme-text-muted);
  backdrop-filter: blur(10px) saturate(1.15);
  -webkit-backdrop-filter: blur(10px) saturate(1.15);
  box-shadow: var(--glass-highlight);
  transition: background 0.2s, border-color 0.2s, color 0.2s;
}

.type-pill--active {
  background: color-mix(in srgb, var(--brand-bordeaux) 92%, black 8%);
  border-color: color-mix(in srgb, var(--brand-bordeaux) 70%, var(--glass-border));
  color: var(--theme-on-accent);
  box-shadow: var(--glass-highlight), 0 4px 20px color-mix(in srgb, var(--brand-bordeaux) 22%, transparent);
}

.eligible-note {
  margin-top: 4px;
  font-size: 11px;
  color: var(--score-caramel-3);
}

.dg-pending-hint {
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--theme-text-muted);
  padding: 8px 10px;
  border-radius: var(--ui-radius-control);
  border: 1px dashed var(--glass-border);
  background: color-mix(in srgb, var(--theme-text) 4%, transparent);
}

.dg-ok-hint {
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--theme-text);
  padding: 8px 10px;
  border-radius: var(--ui-radius-control);
  border: 1px solid color-mix(in srgb, var(--theme-accent) 35%, var(--glass-border));
  background: color-mix(in srgb, var(--theme-accent) 10%, transparent);
}

.section-title {
  font-size: var(--fs-small);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: none;
  color: var(--theme-text-muted);
  margin-bottom: var(--space-md);
}

.section-title--score {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: none;
  color: var(--theme-text-muted);
}

/* ── Critère Slider ── */
.critere-row {
  margin-bottom: var(--space-lg);
}

.critere-row--enhanced {
  padding: var(--space-md) var(--space-lg);
  border: 1px solid var(--glass-border);
  border-radius: var(--ui-radius-panel);
  background: color-mix(in srgb, var(--glass-bg-chip) 55%, transparent);
  box-shadow: var(--glass-highlight);
  backdrop-filter: blur(14px) saturate(1.2);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
}

.critere-row--bar {
  padding: 0;
  border: none;
  background: transparent;
  display: grid;
  grid-template-rows: auto auto auto;
  row-gap: 11px;
}

.critere-bar {
  display: grid;
  grid-template-columns: 70px 1fr;
  min-height: 78px;
  border-radius: var(--ui-radius-panel);
  overflow: hidden;
  border: 1px solid color-mix(in srgb, #0d171d 80%, var(--theme-border));
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, #ffffff 9%, transparent),
    0 8px 18px color-mix(in srgb, #061017 18%, transparent);
}

.critere-icon-pane {
  background:
    linear-gradient(155deg,
      color-mix(in srgb, #0a1311 92%, var(--theme-bg-card)) 0%,
      color-mix(in srgb, #15231f 86%, var(--theme-bg-card)) 100%);
  display: grid;
  place-items: center;
  color: color-mix(in srgb, #f8fbff 94%, transparent);
}

.critere-icon {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  color: color-mix(in srgb, var(--theme-support) 88%, #ffffff 12%);
  filter: drop-shadow(0 2px 6px color-mix(in srgb, var(--theme-support) 32%, transparent));
}

.critere-middle-pane {
  background:
    linear-gradient(180deg,
      color-mix(in srgb, #23343d 88%, var(--theme-bg-card)) 0%,
      color-mix(in srgb, #1a2931 92%, var(--theme-bg-card)) 100%);
  padding: 9px 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.critere-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  margin: 0;
  padding: 12px var(--score-card-inset-x) 0;
}

.critere-title-above {
  font-size: clamp(1.12rem, 1vw, 1.34rem);
  font-weight: 760;
  letter-spacing: -0.01em;
  line-height: 1.08;
  color: var(--theme-text);
  text-align: left;
  margin: 0;
}

.critere-score-pill {
  min-width: 60px;
  height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.02rem;
  font-weight: 820;
  letter-spacing: 0.01em;
  border: 1px solid color-mix(in srgb, #ffffff 22%, transparent);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, #ffffff 38%, transparent),
    0 3px 10px color-mix(in srgb, #1b2a37 16%, transparent);
  transition: transform 140ms ease, box-shadow 140ms ease;
  margin-inline-end: 4px;
}

.critere-score-pill--0 {
  background: color-mix(in srgb, var(--theme-border) 88%, transparent);
  color: var(--theme-text-muted);
}

.critere-score-pill--1 {
  background: #8fc8a1;
  color: #102118;
}

.critere-score-pill--2 {
  background: #4ca86c;
  color: #f5fff8;
}

.critere-score-pill--3 {
  background: #d7a64d;
  color: #2b1a04;
}

.critere-score-pill--4 {
  background: #d98355;
  color: #2a1205;
}

.critere-score-pill--5 {
  background: #d64a45;
  color: #fff4f4;
}

.critere-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
  width: min(100%, 216px);
  margin-inline: auto;
  justify-content: center;
}

.critere-grid--six {
  grid-template-columns: repeat(5, minmax(0, 1fr));
  width: min(100%, 216px);
}

.critere-square {
  width: 100%;
  height: 34px;
  max-width: 100%;
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, #d8e2ea 14%, #111a20);
  background:
    linear-gradient(
      180deg,
      color-mix(in srgb, #27343c 86%, #1a242b) 0%,
      color-mix(in srgb, #1f2a31 90%, #141d23) 100%
    );
  cursor: pointer;
  transition: background 160ms ease, border-color 160ms ease, box-shadow 160ms ease, transform 120ms ease;
  color: color-mix(in srgb, #eef5fb 90%, transparent);
  font-weight: 800;
  font-size: 1.02rem;
  box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff 10%, transparent);
}

.critere-square:hover {
  background: color-mix(in srgb, #1b2a32 82%, var(--theme-accent));
  border-color: color-mix(in srgb, var(--theme-accent) 56%, #6f7f8f);
  transform: translateY(-1px);
}

.critere-square--active {
  color: var(--theme-on-accent);
  background: color-mix(in srgb, var(--theme-accent) 86%, #102130);
  border-color: color-mix(in srgb, var(--theme-accent) 88%, #cbe3f8);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, #ffffff 44%, transparent),
    0 6px 14px color-mix(in srgb, var(--theme-accent) 30%, transparent);
  transform: translateY(-1px);
}

.critere-square:focus-visible {
  outline: none;
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, #ffffff 44%, transparent),
    0 0 0 3px color-mix(in srgb, var(--theme-accent) 36%, transparent),
    0 6px 14px color-mix(in srgb, var(--theme-accent) 30%, transparent);
}

.critere-level-desc {
  font-size: 0.96rem;
  font-family: var(--font-body);
  font-weight: 760;
  letter-spacing: -0.006em;
  color: color-mix(in srgb, var(--theme-text) 94%, var(--theme-accent) 6%);
  font-style: normal;
  text-align: center;
  line-height: 1.34;
  min-height: 2.7em;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0 var(--score-card-inset-x) 2px;
}

.project-scoring-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-md);
}

.project-scoring-head--stack {
  align-items: center;
  flex-direction: column;
}

.score-badge-wrap {
  width: 100%;
  display: flex;
  justify-content: center;
}

.score-badge-wrap--side {
  justify-content: flex-start;
}

.competence-toggle {
  border: 1px solid var(--theme-border);
  border-radius: var(--ui-radius-control);
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.toggle-options {
  display: flex;
  gap: 8px;
}

.toggle-pill {
  border: 1px solid var(--theme-border);
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 0.74rem;
  font-weight: 600;
}

.toggle-pill--yes {
  background: color-mix(in srgb, var(--score-caramel-2) 14%, transparent);
  border-color: color-mix(in srgb, var(--score-caramel-3) 55%, var(--theme-border));
  color: var(--score-caramel-4);
}

.toggle-pill--no {
  background: color-mix(in srgb, var(--score-caramel-4) 12%, transparent);
  border-color: color-mix(in srgb, var(--score-caramel-4) 45%, var(--theme-border));
  color: var(--score-critical);
}

.score-summary {
  background: var(--theme-bg-page);
  border-radius: var(--ui-radius-control);
  padding: 16px;
  border: 1px solid var(--theme-border);
}

.score-summary-formula {
  font-size: 12px;
  color: var(--theme-text-muted);
  line-height: 1.45;
}

.score-summary-value {
  margin-top: 8px;
  font-size: 28px;
  font-weight: 800;
}

.project-form-actions {
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.project-btn {
  height: var(--ui-control-height);
  border-radius: var(--ui-radius-control);
  padding: 0 12px;
  font-weight: 600;
  font-size: 0.82rem;
}

.project-btn--ghost {
  background: transparent;
  border: 1px solid var(--theme-border);
  color: var(--theme-text-muted);
}

.project-btn--primary {
  background: var(--theme-accent);
  border: 1px solid var(--theme-accent);
  color: var(--theme-on-accent);
}

.project-btn--danger {
  background: color-mix(in srgb, var(--score-critical) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--score-critical) 45%, var(--theme-border));
  color: var(--score-critical);
}

.project-btn--danger:hover {
  background: color-mix(in srgb, var(--score-critical) 18%, transparent);
}

.project-delete-popin-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  display: grid;
  place-items: center;
  z-index: 120;
}

.project-delete-popin {
  width: min(92vw, 420px);
  background: var(--theme-bg-card);
  border: 1px solid var(--theme-border);
  border-radius: var(--ui-radius-panel);
  padding: 18px;
  box-shadow: var(--shadow-lg);
}

.project-delete-popin h4 {
  margin: 0 0 8px;
  font-size: 1rem;
  color: var(--theme-text);
}

.project-delete-popin p {
  margin: 0;
  font-size: 0.86rem;
  color: var(--theme-text-muted);
}

.project-delete-popin-actions {
  margin-top: 14px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.recap-block {
  margin-top: 14px;
  background: var(--theme-bg-card);
  border-radius: var(--ui-radius-control);
  padding: 16px;
  border: 1px solid var(--theme-border);
  box-shadow: var(--shadow-sm);
}

.recap-title {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--theme-text);
  margin-bottom: 10px;
}

.recap-table {
  width: 100%;
  border-collapse: collapse;
}

.recap-table th {
  text-align: left;
  font-size: 11px;
  text-transform: none;
  letter-spacing: 0.08em;
  color: var(--theme-text-muted);
  padding: 6px 6px 8px;
}

.recap-table td {
  font-size: 13px;
  color: var(--theme-text);
  padding: 7px 6px;
  border-bottom: 1px solid var(--theme-border);
}

.recap-points {
  font-weight: 700;
  color: var(--theme-accent);
}

.recap-total td {
  font-weight: 700;
  border-top: 2px solid var(--theme-border);
  border-bottom: none;
}

.recap-lines {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: var(--theme-text-muted);
}

.recap-final-badge {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  color: #fff;
  padding: 2px 10px;
  font-size: 11px;
  font-weight: 700;
}

.scoring-formula {
  margin-top: var(--space-md);
  font-size: 0.72rem;
  color: var(--theme-text-muted);
  background: var(--theme-bg-page);
  border-radius: var(--radius-sm);
  padding: var(--space-sm) var(--space-md);
  line-height: 1.6;
  word-break: break-all;
}

/* ── Planning / Gantt ── */
.project-planning {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.gantt-chart-wrap {
  width: 100%;
  overflow-x: auto;
  padding-bottom: 4px;
}

.gantt-head-years {
  display: grid;
  grid-template-columns: repeat(24, minmax(0, 1fr));
  gap: 2px;
  margin-bottom: 2px;
}

.gantt-year-cell {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--theme-text-muted);
  text-align: center;
  border-bottom: 1px solid var(--theme-border);
  padding-bottom: 2px;
  min-width: 0;
}

.gantt-head-months {
  display: grid;
  grid-template-columns: repeat(24, minmax(0, 1fr));
  gap: 2px;
  margin-bottom: 4px;
}

.gantt-month-short {
  font-size: 9px;
  color: var(--theme-text-muted);
  text-align: center;
  padding: 2px 0 4px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gantt-grid--24 {
  display: grid;
  grid-template-columns: repeat(24, minmax(0, 1fr));
  gap: 2px;
  min-width: 480px;
}

.gantt-cell {
  appearance: none;
  border: none;
  height: 26px;
  background: var(--theme-border);
  cursor: pointer;
  position: relative;
  transition: opacity var(--transition), filter var(--transition);
  border-radius: 4px;
  padding: 0;
}

.gantt-cell--sm {
  height: 10px;
  border-radius: 2px;
  min-width: 0;
}

.gantt-cell--active {
  border-radius: 0;
}

.gantt-cell--editable:hover {
  filter: brightness(1.15);
}

.project-pilote {
  font-size: 0.8rem;
  color: var(--theme-text-muted);
  margin-top: var(--space-lg);
}

.project-pilote strong {
  color: var(--theme-text);
}

/* ── Synthèse ── */
.synthese-view {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.synthese-header {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-lg);
}

.synthese-bloc {
  background: var(--theme-bg-card);
  border: 1px solid var(--theme-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg) var(--space-xl);
}

.synthese-bloc-label {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: none;
  color: var(--theme-text-muted);
  margin-bottom: var(--space-sm);
}

.synthese-bloc-text {
  font-size: 0.9rem;
  color: var(--theme-text);
  line-height: 1.55;
  margin: 0;
  font-style: italic;
}

.synthese-projects {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.synthese-project-row {
  display: flex;
  gap: var(--space-lg);
  align-items: flex-start;
  background: var(--theme-bg-card);
  border: 1px solid var(--theme-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg) var(--space-xl);
}

.synthese-rank {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  opacity: 0.7;
  flex-shrink: 0;
  width: 36px;
  line-height: 1;
  margin-top: 2px;
}

.synthese-project-main {
  flex: 1;
  min-width: 0;
}

.synthese-project-top {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-xs);
  flex-wrap: wrap;
}

.synthese-project-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--theme-text);
}

.synthese-thematique {
  font-size: 0.75rem;
  color: var(--theme-text-muted);
  font-style: italic;
}

.synthese-dg-ok,
.synthese-dg-wait {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid var(--glass-border);
}
.synthese-dg-ok {
  color: var(--theme-text);
  background: color-mix(in srgb, var(--theme-accent) 14%, transparent);
  border-color: color-mix(in srgb, var(--theme-accent) 40%, var(--glass-border));
}
.synthese-dg-wait {
  color: var(--theme-text-muted);
  background: var(--glass-bg-chip);
}

.synthese-score {
  font-size: 0.82rem;
  font-weight: 800;
  margin-left: auto;
}

.synthese-problematique {
  font-size: 0.82rem;
  color: var(--theme-text-muted);
  margin: 0 0 var(--space-md);
  line-height: 1.4;
}

.empty-state {
  font-size: 0.88rem;
  color: var(--theme-text-muted);
  font-style: italic;
  padding: var(--space-xl);
  text-align: center;
  background: var(--theme-bg-card);
  border: 1px dashed var(--theme-border);
  border-radius: var(--radius-lg);
}

/* ── Coefficients Panel ── */
.coef-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.coef-panel {
  background: var(--glass-bg-card);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  padding: var(--space-2xl);
  width: 420px;
  max-width: 95vw;
  max-height: min(85vh, 900px);
  overflow-y: auto;
  box-shadow: var(--glass-highlight), var(--glass-shadow), var(--shadow-lg);
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
}

.coef-panel--wide {
  width: min(480px, 95vw);
}

.coef-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-md);
}

.coef-panel-header h3 {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  margin: 0;
  color: var(--theme-text);
}

.close-btn {
  appearance: none;
  border: none;
  background: transparent;
  font-size: 1rem;
  cursor: pointer;
  color: var(--theme-text-muted);
  padding: 4px 8px;
  border-radius: var(--radius-sm);
}

.coef-panel-intro {
  font-size: 0.82rem;
  color: var(--theme-text-muted);
  line-height: 1.55;
  margin: 0 0 var(--space-lg);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--theme-border);
}

.coef-panel-intro p {
  margin: 0 0 0.65em;
}

.coef-panel-intro p:last-child {
  margin-bottom: 0;
}

.coef-panel-help {
  font-size: 0.82rem;
  color: var(--theme-text-muted);
  line-height: 1.55;
  margin: 0 0 var(--space-lg);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--theme-border);
}

.coef-panel-help-title {
  margin: 0 0 0.5em;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--theme-text);
}

.coef-panel-help-subtitle {
  margin: 0.85em 0 0.35em;
  font-weight: 600;
  color: var(--theme-text);
}

.coef-panel-help-list {
  margin: 0 0 0.85em;
  padding-left: 1.15em;
}

.coef-panel-help-list li {
  margin: 0.15em 0;
}

.coef-panel-help-logic {
  margin: 0;
}

.coef-panel-alert {
  margin-top: var(--space-lg);
  padding: var(--space-md) var(--space-lg);
  border-radius: var(--ui-radius-control);
  border: 1px solid color-mix(in srgb, var(--theme-accent) 28%, var(--theme-border));
  background: color-mix(in srgb, var(--theme-accent) 8%, var(--theme-bg-page));
  font-size: 0.8rem;
  line-height: 1.45;
  color: var(--theme-text);
}

.coef-panel-alert-title {
  margin: 0 0 0.35em;
  font-weight: 700;
  font-size: 0.78rem;
  letter-spacing: 0.02em;
}

.coef-panel-alert p:last-child {
  margin: 0;
}

.coef-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) 0;
  border-bottom: 1px solid var(--theme-border);
}

.coef-key {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--theme-text);
}

.coef-dots {
  display: flex;
  gap: var(--space-sm);
}

.coef-dot {
  appearance: none;
  border: 1px solid var(--theme-border);
  background: transparent;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  color: var(--theme-text-muted);
  font-family: var(--font-body);
  transition: all var(--transition);
}

.coef-dot--active {
  background: var(--theme-accent);
  border-color: var(--theme-accent);
  color: var(--theme-on-accent);
}

.project-btn:focus-visible,
.type-pill:focus-visible,
.toggle-pill:focus-visible,
.contrib-pill:focus-visible,
.coef-dot:focus-visible {
  outline: none;
  box-shadow: var(--ui-focus-ring);
}

/* ── Responsive ── */
@media (max-width: 900px) {
  .project-sections {
    grid-template-columns: 1fr;
  }
  .project-sections--editor {
    grid-template-columns: 1fr;
  }
  .project-editor-col--full {
    grid-column: auto;
  }
  .identification-grid {
    grid-template-columns: 1fr;
  }
  .project-eval-layout {
    grid-column: auto;
  }
  .project-eval-header,
  .project-eval-extras {
    grid-template-columns: 1fr;
  }
  .project-eval-grid {
    grid-template-columns: 1fr;
  }
  .project-eval-card {
    --score-card-inset-x: 14px;
    padding: 16px 16px 18px;
  }
  .project-field input,
  .project-field textarea {
    font-size: 16px;
  }
  .project-scoring-head {
    align-items: flex-start;
    flex-direction: column;
  }
  .type-pills {
    flex-direction: column;
  }
  .type-pill {
    width: 100%;
    text-align: left;
  }
  .project-form-actions {
    flex-direction: column;
  }
  .project-btn {
    width: 100%;
  }
  .critere-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    width: min(100%, 202px);
    gap: 7px;
  }
  .critere-square {
    width: 100%;
    height: 32px;
    font-size: 0.9rem;
  }
  .critere-bar {
    grid-template-columns: 66px 1fr;
    min-height: 72px;
  }
  .critere-icon {
    width: 42px;
    height: 42px;
  }
  .critere-title-above {
    font-size: clamp(1.06rem, 2.6vw, 1.24rem);
  }
  .critere-title-row {
    padding: 12px var(--score-card-inset-x) 0;
  }
  .critere-score-pill {
    min-width: 56px;
    height: 30px;
    font-size: 0.96rem;
    margin-inline-end: 2px;
  }
  .score-summary-value {
    font-size: 24px;
  }
  .synthese-header {
    grid-template-columns: 1fr;
  }
  .ps-toolbar {
    flex-direction: column;
    align-items: stretch;
  }
  .ps-toolbar-right {
    margin-left: 0;
    width: 100%;
    justify-content: stretch;
  }
  .ps-add-project {
    flex: 1;
  }
}

@media (max-width: 1200px) and (min-width: 901px) {
  .project-eval-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .ps-main {
    padding: var(--space-md);
  }
  .project-card__header--compact {
    flex-wrap: wrap;
  }
  .project-card__header-main {
    flex-wrap: wrap;
    width: 100%;
  }
  .critere-bar {
    grid-template-columns: 58px 1fr;
    min-height: 66px;
  }
  .critere-middle-pane {
    padding: 7px 8px;
  }
  .critere-title-row {
    margin: 0;
    padding: 12px var(--score-card-inset-x) 0;
  }
  .critere-title-above {
    font-size: clamp(1rem, 4.2vw, 1.14rem);
    letter-spacing: -0.01em;
  }
  .critere-icon {
    width: 36px;
    height: 36px;
  }
  .critere-grid {
    width: min(100%, 186px);
    gap: 6px;
  }
  .critere-score-pill {
    min-width: 50px;
    height: 28px;
    font-size: 0.88rem;
    margin-inline-end: 1px;
  }
  .mini-gantt-24-wrap {
    order: 3;
    width: 100%;
    max-width: none;
  }
  .project-card__header-right {
    margin-left: auto;
  }
  .project-card__body {
    padding: var(--space-md);
  }
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .project-card {
    background: var(--theme-bg-card);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}
`
