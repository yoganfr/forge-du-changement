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
  saving,
  onClose,
  onCreate,
  onValidate,
  onGrantWaiver,
  onOpenReview,
}: Props) {
  const { onBackdropPointerDown } = useBackdropPointerClose(onClose, open)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!open) return
    setLabel(suggestedLabel)
  }, [open, suggestedLabel])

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
  const showCreateForm =
    canCreateVersion && (!snapshot || (snapshot.status === 'draft' && isFrozen))
  const showOpenReview =
    Boolean(snapshot) &&
    canManageReview &&
    snapshot!.status === 'draft' &&
    isFrozen &&
    !activeReviewSnapshot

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
              Valider / figer la version
            </h2>
            <p className="mr-modal__meta mr-version-dialog__meta">
              Un seul geste : valider une version la fige. Une roadmap transversale n’est figée qu’après validation de
              tous ses CODIR co-owners ; ensuite la revue peut s’ouvrir.
            </p>
          </div>
          <button type="button" className="mr-version-dialog__close" onClick={onClose} aria-label="Fermer">
            ×
          </button>
        </div>

        {snapshot ? (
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
                Revue en cours : <strong>{activeReviewSnapshot.label}</strong>. Fermez-la depuis « Gestion des versions
                &amp; revue » avant d’en ouvrir une nouvelle.
              </p>
            )}

            <div className="mr-version-dialog__actions">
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
                  className="mr-btn-open-review"
                  disabled={saving}
                  onClick={() => onOpenReview(snapshot.id)}
                >
                  Ouvrir la revue
                </button>
              )}
              {Boolean(snapshot) && !isFrozen && snapshot.status === 'draft' && !canValidate && (
                <p className="mr-version-dialog__hint">
                  {canManageReview || canGrantWaiver
                    ? 'La revue pourra être ouverte une fois la version figée.'
                    : 'En attente de la validation des CODIR co-owners.'}
                </p>
              )}
            </div>
          </section>
        ) : (
          <p className="mr-modal__meta">
            Aucune version n’existe encore pour cette roadmap. Créez la première ci-dessous.
          </p>
        )}

        {showCreateForm && (
          <form
            className="mr-modal__form mr-version-dialog__create"
            onSubmit={(e) => {
              e.preventDefault()
              if (!trimmed || saving) return
              onCreate(trimmed)
            }}
          >
            <div className="mr-version-dialog__separator" aria-hidden>
              <span>{snapshot ? 'Nouvelle version' : 'Créer la version'}</span>
            </div>
            <label className="mr-modal__field">
              Libellé de la version
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="ex. V2 juin 2026"
                autoFocus={!snapshot}
                required
              />
            </label>
            <div className="mr-modal__actions">
              <button type="button" className="mr-btn-ghost" onClick={onClose} disabled={saving}>
                Fermer
              </button>
              <button type="submit" className="mr-btn-primary" disabled={!trimmed || saving}>
                {saving
                  ? 'Enregistrement…'
                  : snapshot
                    ? 'Créer une nouvelle version'
                    : 'Valider et figer la version'}
              </button>
            </div>
          </form>
        )}

        {!showCreateForm && (
          <div className="mr-modal__actions">
            <button type="button" className="mr-btn-ghost" onClick={onClose}>
              Fermer
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
