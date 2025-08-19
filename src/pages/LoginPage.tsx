import React, { useState } from 'react'
import { useAppDispatch } from '../utils/hooks'
import { login } from '../store/slices/authSlice'
import { Navigate } from 'react-router-dom'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null
  if (token) return <Navigate to="/schools" replace />

  return (
    <div style={{ maxWidth: 420, margin: '40px auto' }}>
      <h2>Login</h2>
      <form onSubmit={async (e) => { e.preventDefault(); await dispatch(login({ email, password })); }}>
        <div>
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
