import { describe, it, expect } from 'vitest'
import reducer, { logout } from '../store/slices/authSlice'

describe('auth slice', () => {
  it('logout clears token', () => {
    const state = { token: 'x', status: 'idle' }
    // @ts-expect-error partial
    const newState = reducer(state, logout())
    expect(newState.token).toBeNull()
  })
})
