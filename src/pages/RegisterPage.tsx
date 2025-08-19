import React, { useState } from 'react'
import api from '../api'
import { Navigate } from 'react-router-dom'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null
  if (token) return <Navigate to="/schools" replace />

  return (
    <div style={{ maxWidth: 420, margin: '40px auto' }}>
      <h2>Register</h2>
      <form onSubmit={async (e) => { e.preventDefault(); await api.post('/auth/register', { email, password }); }}>
        <div>
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  )
}
