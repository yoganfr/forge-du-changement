import { useEffect, useState } from 'react'
import type { RoadmapSnapshot } from './lib/api/roadmapSnapshots'
import type { SnapshotValidationState } from './lib/api/roadmapValidations'
import { formatSnapshotValidationMessage } from './lib/snapshotValidation'
import { mrBackdropProps, useBackdropPointerClose } from './lib/useBackdropPointerClose'

type Props = {
  open: boolean
  snapshot: RoadmapSnapshot | null
  validationState: SnapshotValidationState | null
  canCreateVersion: boolean
  canValidate: boolean
  canGrantWaiver: boolean
  canManageReview: boolean
  activeReviewSnapshot: RoadmapSnapshot | null
  suggestedLabel: string
  submitLabel: string
  feedback: string | null
  saving: boolean
  onClose: () => void
  onCreate: (label: string) => void
  onValidate: () => void
  onGrantWaiver: (directionId: string) => void
  onOpenReview: (snapshotId: string) => void
}

export default function SnapshotVersionDialog({
  open,
  snapshot,
  validationState,
  canCreateVersion,
  canValidate,
  canGrantWaiver,
  canManageReview,
  activeReviewSnapshot,
  suggestedLabel,
  submitLabel,
  feedback,
  saving,
  onClose,
  onCreate,
  onValidate,
  onGrantWaiver,
  onOpenReview,
}: Props) {
  const { onBackdropPointerDown } = useBackdropPointerClose(onClose, open)
  const [label, setLabel] = useState('')
  const [mode, setMode] = useState<'validation' | 'create'>('validation')

  useEffect(() => {
    if (!open) return
    setLabel(suggestedLabel)
  }, [open, suggestedLabel])

  useEffect(() => {
    if (!open) return
    setMode(snapshot ? 'validation' : 'create')
  }, [open, snapshot?.id])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const trimmed = label.trim()
  const isFrozen = Boolean(snapshot?.validation_completed_at)
  const showOpenReview =
    Boolean(snapshot) &&
    canManageReview &&
    snapshot!.status === 'draft' &&
    isFrozen &&
    !activeReviewSnapshot
  const showNewVersionLink =
    canCreateVersion && Boolean(snapshot) && snapshot!.status === 'draft' && isFrozen
  const creating = mode === 'create' || !snapshot

  return (
    <div
      className="mr-modal-overlay mr-modal-overlay--stack"
      role="presentation"
      {...mrBackdropProps}
      onPointerDown={onBackdropPointerDown}
    >
      <div
        className="mr-modal mr-version-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mr-version-dialog-title"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <div className="mr-version-dialog__head">
          <div>
            <h2 id="mr-version-dialog-title" className="mr-modal__title">
              {creating ? (snapshot ? 'Nouvelle version' : 'Valider / figer la version') : 'Version de roadmap'}
            </h2>
            <p className="mr-modal__meta mr-version-dialog__meta">
              {creating
                ? 'Une version est une photographie des chantiers et jalons. Valider une version la fige ; une roadmap transversale attend tous ses CODIR co-owners.'
                : 'Valider une version la fige. Une roadmap transversale n’est figée qu’après validation de tous ses CODIR co-owners.'}
            </p>
          </div>
          <button type="button" className="mr-version-dialog__close" onClick={onClose} aria-label="Fermer">
            ×
          </button>
        </div>

        {feedback && (
          <p className="mr-version-dialog__feedback" role="status">
            {feedback}
          </p>
        )}

        {creating ? (
          <form
            className="mr-modal__form"
            onSubmit={(e) => {
              e.preventDefault()
              if (!trimmed || saving) return
              onCreate(trimmed)
            }}
          >
            <label className="mr-modal__field">
              Libellé de la version
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="ex. V2 juin 2026"
                autoFocus
                required
              />
            </label>
            <div className="mr-modal__actions mr-version-dialog__footer">
              <div className="mr-version-dialog__footer-left">
                {snapshot && (
                  <button
                    type="button"
                    className="mr-btn-ghost"
                    onClick={() => setMode('validation')}
                    disabled={saving}
                  >
                    Retour
                  </button>
                )}
              </div>
              <div className="mr-version-dialog__footer-right">
                <button type="button" className="mr-btn-ghost" onClick={onClose} disabled={saving}>
                  Fermer
                </button>
                <button type="submit" className="mr-btn-primary" disabled={!trimmed || saving}>
                  {saving ? 'Enregistrement…' : submitLabel}
                </button>
              </div>
            </div>
          </form>
        ) : (
          snapshot && (
            <>
              <section className="mr-version-dialog__section" aria-label="Version sélectionnée">
                <div className="mr-version-dialog__version-head">
                  <span className="mr-version-dialog__label">{snapshot.label}</span>
                  <span className="mr-version-dialog__badge">
                    {snapshot.status === 'draft'
                      ? isFrozen
                        ? 'Figée'
                        : 'En attente'
                      : snapshot.status === 'in_review'
                        ? 'En revue'
                        : 'Clôturée'}
                  </span>
                </div>

                {validationState ? (
                  <>
                    <p
                      className={`mr-version-dialog__state ${
                        validationState.completed_at || validationState.ready
                          ? 'mr-version-dialog__state--ok'
                          : ''
                      }`}
                    >
                      {formatSnapshotValidationMessage(validationState)}
                    </p>
                    {validationState.directions.length > 0 && (
                      <ul className="mr-version-dialog__directions">
                        {validationState.directions.map((d) => (
                          <li key={d.direction_id} className="mr-version-dialog__direction">
                            <div className="mr-version-dialog__direction-head">
                              <strong>{d.direction_nom}</strong>
                              <span
                                className={`mr-version-dialog__pill ${
                                  d.satisfied ? 'mr-version-dialog__pill--ok' : ''
                                }`}
                              >
                                {d.satisfied ? 'Validé' : 'En attente'}
                              </span>
                            </div>
                            <div className="mr-version-dialog__validators">
                              {d.has_active_codir
                                ? d.validators
                                    .map((v) => {
                                      const name =
                                        [v.prenom, v.nom].filter(Boolean).join(' ').trim() ||
                                        v.email ||
                                        v.user_id
                                      return `${name} (${v.validated ? 'validé' : 'en attente'})`
                                    })
                                    .join(', ')
                                : d.waiver
                                  ? 'Aucun CODIR actif — dérogation tracée'
                                  : 'Aucun CODIR actif — dérogation requise'}
                            </div>
                            {canGrantWaiver && !d.has_active_codir && !d.waiver && (
                              <button
                                type="button"
                                className="mr-toolbar__link"
                                disabled={saving}
                                onClick={() => onGrantWaiver(d.direction_id)}
                              >
                                Accorder une dérogation tracée
                              </button>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <p className="mr-modal__meta">Chargement de l’état de validation…</p>
                )}

                {activeReviewSnapshot && (
                  <p className="mr-version-dialog__hint">
                    Revue en cours : <strong>{activeReviewSnapshot.label}</strong>. Fermez-la depuis « Historique des
                    versions &amp; revue » avant d’en ouvrir une nouvelle.
                  </p>
                )}
                {!isFrozen && snapshot.status === 'draft' && !canValidate && (
                  <p className="mr-version-dialog__hint">
                    {canManageReview || canGrantWaiver
                      ? 'La revue pourra être ouverte une fois la version figée.'
                      : 'En attente de la validation des CODIR co-owners.'}
                  </p>
                )}
              </section>

              <div className="mr-modal__actions mr-version-dialog__footer">
                <div className="mr-version-dialog__footer-left">
                  {showNewVersionLink && (
                    <button
                      type="button"
                      className="mr-btn-ghost"
                      onClick={() => setMode('create')}
                      disabled={saving}
                    >
                      Préparer une nouvelle version
                    </button>
                  )}
                </div>
                <div className="mr-version-dialog__footer-right">
                  <button type="button" className="mr-btn-ghost" onClick={onClose}>
                    Fermer
                  </button>
                  {canValidate && (
                    <button
                      type="button"
                      className="mr-btn-primary"
                      disabled={saving}
                      onClick={onValidate}
                    >
                      {saving ? 'Enregistrement…' : 'Valider cette version'}
                    </button>
                  )}
                  {showOpenReview && (
                    <button
                      type="button"
                      className="mr-btn-primary"
                      disabled={saving}
                      onClick={() => onOpenReview(snapshot.id)}
                    >
                      Ouvrir la revue
                    </button>
                  )}
                </div>
              </div>
            </>
          )
        )}
      </div>
    </div>
  )
}
