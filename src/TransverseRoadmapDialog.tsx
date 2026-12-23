import { useEffect } from 'react'
import { mrBackdropProps, useBackdropPointerClose } from './lib/useBackdropPointerClose'

type Props = {
  open: boolean
  ownDirectionLabel: string | null
  sharedDirections: Array<{ id: string; nom: string }>
  activeDirectionId: string | null
  onClose: () => void
  onSelect: (directionId: string | null) => void
}

export default function TransverseRoadmapDialog({
  open,
  ownDirectionLabel,
  sharedDirections,
  activeDirectionId,
  onClose,
  onSelect,
}: Props) {
  const { onBackdropPointerDown } = useBackdropPointerClose(onClose, open)

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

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
        aria-labelledby="mr-transverse-dialog-title"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <div className="mr-version-dialog__head">
          <div>
            <h2 id="mr-transverse-dialog-title" className="mr-modal__title">
              Choisir une roadmap
            </h2>
            <p className="mr-modal__meta mr-version-dialog__meta">
              Une roadmap transverse est un seul et même objet co-détenu par ses directions : vous l’éditez et la validez
              au même titre que votre roadmap.
            </p>
          </div>
          <button type="button" className="mr-version-dialog__close" onClick={onClose} aria-label="Fermer">
            ×
          </button>
        </div>
        <ul className="mr-version-dialog__roadmap-list">
          <li>
            <button
              type="button"
              className={`mr-version-dialog__roadmap-option ${
                activeDirectionId === null ? 'mr-version-dialog__roadmap-option--active' : ''
              }`}
              onClick={() => onSelect(null)}
            >
              <span>Ma roadmap</span>
              <small>{ownDirectionLabel ?? 'Direction'}</small>
            </button>
          </li>
          {sharedDirections.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                className={`mr-version-dialog__roadmap-option ${
                  activeDirectionId === d.id ? 'mr-version-dialog__roadmap-option--active' : ''
                }`}
                onClick={() => onSelect(d.id)}
              >
                <span>{d.nom}</span>
                <small>Roadmap transverse co-détenue</small>
              </button>
            </li>
          ))}
        </ul>
        <div className="mr-modal__actions">
          <button type="button" className="mr-btn-ghost" onClick={onClose}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  )
}
