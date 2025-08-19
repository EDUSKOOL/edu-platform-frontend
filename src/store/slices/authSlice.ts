import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import api from '../../api'

type AuthState = {
  token: string | null
  status: 'idle' | 'loading' | 'failed'
}

const initialState: AuthState = {
  token: typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null,
  status: 'idle'
}

export const login = createAsyncThunk<string, { email: string, password: string }>('auth/login', async (payload) => {
  const res = await api.post('/auth/login', payload)
  return res.data.access_token as string
})

export const register = createAsyncThunk('auth/register', async (payload: { email: string, password: string }) => {
  const res = await api.post('/auth/register', payload)
  return res.data
})

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null
      if (typeof localStorage !== 'undefined') localStorage.removeItem('token')
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.status = 'loading' })
      .addCase(login.fulfilled, (state, action: PayloadAction<string>) => {
        state.status = 'idle'
        state.token = action.payload
        if (typeof localStorage !== 'undefined') localStorage.setItem('token', action.payload)
      })
      .addCase(login.rejected, (state) => { state.status = 'failed' })
  }
})

export const { logout } = slice.actions
export default slice.reducer
