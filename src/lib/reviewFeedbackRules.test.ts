import { describe, expect, it } from 'vitest'
import { canDeleteReviewFeedback, canEditReviewFeedback } from './reviewFeedbackRules'

const submittedAt = '2026-11-03T10:00:00.000Z'
const before = '2026-11-03T09:59:00.000Z'
const after = '2026-11-04T09:00:00.000Z'

describe('canEditReviewFeedback', () => {
  it('autorise une réaction tant que la revue est ouverte, même après soumission et lecture', () => {
    expect(
      canEditReviewFeedback({ kind: 'reaction', created_at: before }, 'submitted', 'in_review', submittedAt),
    ).toBe(true)
    expect(
      canEditReviewFeedback({ kind: 'reaction', created_at: after }, 'submitted', 'in_review', submittedAt),
    ).toBe(true)
  })

  it('refuse une réaction si la revue est fermée ou en lecture seule', () => {
    expect(
      canEditReviewFeedback({ kind: 'reaction', created_at: before }, 'submitted', 'draft', submittedAt),
    ).toBe(false)
    expect(
      canEditReviewFeedback({ kind: 'reaction', created_at: before }, 'submitted', 'in_review', submittedAt, true),
    ).toBe(false)
  })

  it('gèle les décisions soumises et autorise les nouvelles propositions après réouverture', () => {
    expect(
      canEditReviewFeedback({ kind: 'decision', created_at: before }, 'draft', 'in_review', submittedAt),
    ).toBe(false)
    expect(
      canEditReviewFeedback({ kind: 'decision', created_at: after }, 'draft', 'in_review', submittedAt),
    ).toBe(true)
    expect(
      canEditReviewFeedback({ kind: 'proposition_chantier', created_at: before }, 'submitted', 'in_review', submittedAt),
    ).toBe(false)
  })
})

describe('canDeleteReviewFeedback', () => {
  it('autorise la suppression de ses brouillons non déjà soumis', () => {
    expect(canDeleteReviewFeedback({ created_at: before }, 'draft', null)).toBe(true)
    expect(canDeleteReviewFeedback({ created_at: after }, 'draft', submittedAt)).toBe(true)
  })

  it('refuse la suppression après soumission ou pour un retour gelé', () => {
    expect(canDeleteReviewFeedback({ created_at: before }, 'submitted', submittedAt)).toBe(false)
    expect(canDeleteReviewFeedback({ created_at: before }, 'draft', submittedAt)).toBe(false)
  })
})
