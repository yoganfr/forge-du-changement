import { useEffect, useState, type FormEvent } from 'react'
import { mrBackdropProps, useBackdropPointerClose } from './lib/useBackdropPointerClose'

export type ArbitrableStatus = 'ok' | 'nok' | 'sous_condition'

export type ArbitrateFeedbackTarget = {
  id: string
  kind: string
  constat?: string | null
  proposition?: string | null
  comment?: string | null
  version: number
}

type Props = {
  open: boolean
  feedback: ArbitrateFeedbackTarget | null
  onCancel: () => void
  onSubmit: (status: ArbitrableStatus, motivation: string) => Promise<void>
}

const STATUS_OPTIONS: ReadonlyArray<{ value: ArbitrableStatus; label: string; hint: string }> = [
  { value: 'ok', label: 'OK', hint: 'Validé' },
  { value: 'nok', label: 'NOK', hint: 'Refusé' },
  { value: 'sous_condition', label: 'Sous condition', hint: 'Validé sous conditions' },
]

function kindLabel(kind: string): string {
  if (kind === 'decision') return 'Demande de décision'
  if (kind === 'proposition_chantier') return 'Proposition de chantier'
  return 'Retour'
}

export default function ArbitrateFeedbackDialog({ open, feedback, onCancel, onSubmit }: Props) {
  const { onBackdropPointerDown } = useBackdropPointerClose(onCancel, open)
  const [status, setStatus] = useState<ArbitrableStatus>('ok')
  const [motivation, setMotivation] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    setStatus('ok')
    setMotivation('')
    setError(null)
    setSaving(false)
  }, [open, feedback?.id])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !saving) onCancel()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onCancel, saving])

  if (!open || !feedback) return null

  const trimmed = motivation.trim()
  const requiresComment = status !== 'ok'
  const excerpt =
    feedback.kind === 'decision'
      ? [feedback.constat, feedback.proposition].filter(Boolean).join(' — ')
      : [feedback.constat, feedback.proposition, feedback.comment].filter(Boolean).join(' — ')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (requiresComment && !trimmed) {
      setError('Un commentaire est obligatoire pour NOK ou Sous condition.')
      return
    }
    setSaving(true)
    setError(null)
    try {
      await onSubmit(status, trimmed)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible d’enregistrer l’arbitrage.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="mr-modal-overlay mr-modal-overlay--stack"
      role="presentation"
      {...mrBackdropProps}
      onPointerDown={onBackdropPointerDown}
    >
      <div
        className="mr-modal arbitrate-feedback-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="arbitrate-feedback-title"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <h2 id="arbitrate-feedback-title" className="mr-modal__title">
          Arbitrer ce retour
        </h2>
        <p className="mr-modal__meta">
          <strong>{kindLabel(feedback.kind)}</strong>
          {excerpt ? ` · ${excerpt}` : null}
        </p>
        <form className="mr-modal__form" onSubmit={(e) => void handleSubmit(e)}>
          <fieldset className="mr-arbitrate-status">
            <legend className="mr-modal__field-label">Décision</legend>
            {STATUS_OPTIONS.map((opt) => {
              const selected = status === opt.value
              return (
                <label
                  key={opt.value}
                  className={
                    selected
                      ? 'mr-arbitrate-option mr-arbitrate-option--selected'
                      : 'mr-arbitrate-option'
                  }
                  title={opt.hint}
                >
                  <input
                    type="radio"
                    name="arbitrate-status"
                    value={opt.value}
                    checked={selected}
                    onChange={() => {
                      setStatus(opt.value)
                      setError(null)
                    }}
                    disabled={saving}
                  />
                  <span>{opt.label}</span>
                </label>
              )
            })}
          </fieldset>
          <label className="mr-modal__field">
            {requiresComment ? 'Commentaire (obligatoire)' : 'Commentaire (facultatif)'}
            <textarea
              value={motivation}
              onChange={(e) => {
                setMotivation(e.target.value)
                if (error) setError(null)
              }}
              placeholder={
                requiresComment
                  ? 'Expliquez la décision au participant'
                  : 'Ajouter un commentaire si utile'
              }
              rows={4}
              disabled={saving}
              required={requiresComment}
            />
          </label>
          {error ? (
            <p className="mr-error" role="alert">
              {error}
            </p>
          ) : null}
          <div className="mr-modal__actions">
            <button type="button" className="mr-btn-ghost" onClick={onCancel} disabled={saving}>
              Annuler
            </button>
            <button
              type="submit"
              className="mr-btn-primary"
              disabled={saving || (requiresComment && !trimmed)}
            >
              {saving ? 'Enregistrement…' : 'Enregistrer l’arbitrage'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
