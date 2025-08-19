import React from 'react'
import { useForm } from 'react-hook-form'
import api from '../api'

export default function StudentEnrollmentPage() {
  const { register, handleSubmit } = useForm<{ name: string, school_id: number, parent_id?: number }>()

  const onSubmit = handleSubmit(async (data) => {
    await api.post('/students', data)
  })

  return (
    <div style={{ maxWidth: 640, margin: '40px auto' }}>
      <h2>Student Enrollment</h2>
      <form onSubmit={onSubmit}>
        <input placeholder="Name" {...register('name')} />
        <input placeholder="School ID" type="number" {...register('school_id', { valueAsNumber: true })} />
        <input placeholder="Parent ID" type="number" {...register('parent_id', { valueAsNumber: true })} />
        <button type="submit">Enroll</button>
      </form>
      <button onClick={() => window.open('/students/1/enrollment.pdf', '_blank')}>Download Enrollment PDF</button>
    </div>
  )
}
