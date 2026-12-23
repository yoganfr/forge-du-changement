import { describe, expect, it } from 'vitest'
import {
  canUserValidateSnapshot,
  formatSnapshotValidationMessage,
} from './snapshotValidation'

const state = {
  directions: [
    {
      direction_id: 'dir-a',
      satisfied: true,
      validators: [{ user_id: 'u-a', validated: true }],
    },
    {
      direction_id: 'dir-b',
      satisfied: false,
      validators: [{ user_id: 'u-b', validated: false }],
    },
  ],
  ready: false,
  completed_at: null,
}

describe('snapshotValidation', () => {
  it('formats pending co-owner validation with counts', () => {
    expect(formatSnapshotValidationMessage(state)).toBe(
      'Version en attente de validation des co-owners (1/2).',
    )
  })

  it('shows frozen message when completed', () => {
    expect(
      formatSnapshotValidationMessage({ ...state, ready: true, completed_at: '2026-12-24T00:00:00Z' }),
    ).toBe('Version figée — prête pour la revue.')
  })

  it('allows only an unvalidated active CODIR validator of the version', () => {
    expect(
      canUserValidateSnapshot({
        state,
        userId: 'u-b',
        memberDirectionId: 'dir-b',
        snapshotStatus: 'draft',
        snapshotCompletedAt: null,
      }),
    ).toBe(true)
    expect(
      canUserValidateSnapshot({
        state,
        userId: 'u-a',
        memberDirectionId: 'dir-a',
        snapshotStatus: 'draft',
        snapshotCompletedAt: null,
      }),
    ).toBe(false)
    expect(
      canUserValidateSnapshot({
        state,
        userId: 'u-b',
        memberDirectionId: 'dir-b',
        snapshotStatus: 'in_review',
        snapshotCompletedAt: null,
      }),
    ).toBe(false)
    expect(
      canUserValidateSnapshot({
        state,
        userId: 'u-b',
        memberDirectionId: 'dir-b',
        snapshotStatus: 'draft',
        snapshotCompletedAt: '2026-12-24T00:00:00Z',
      }),
    ).toBe(false)
  })
})
