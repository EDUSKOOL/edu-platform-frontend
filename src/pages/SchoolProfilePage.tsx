import React from 'react'
import api from '../api'
import { useState } from 'react'

export default function SchoolProfilePage() {
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [mission, setMission] = useState('')
  const [vision, setVision] = useState('')
  const [file, setFile] = useState<File | null>(null)

  return (
    <div style={{ maxWidth: 640, margin: '40px auto' }}>
      <h2>School Profile</h2>
      <form onSubmit={async (e) => {
        e.preventDefault()
        const res = await api.post('/schools', { name, address, mission, vision })
        if (file) {
          const form = new FormData()
          form.append('file', file)
          await api.post(`/schools/${res.data.id}/logo`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
        }
      }}>
        <div>
          <label>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div>
          <label>Address</label>
          <input value={address} onChange={e => setAddress(e.target.value)} />
        </div>
        <div>
          <label>Mission</label>
          <textarea value={mission} onChange={e => setMission(e.target.value)} />
        </div>
        <div>
          <label>Vision</label>
          <textarea value={vision} onChange={e => setVision(e.target.value)} />
        </div>
        <div>
          <label>Logo</label>
          <input type="file" onChange={e => setFile(e.target.files?.[0] ?? null)} />
        </div>
        <button type="submit">Save</button>
      </form>
    </div>
  )
}
