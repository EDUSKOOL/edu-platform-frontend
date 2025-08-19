import React, { useEffect, useState } from 'react'
import api from '../api'

type Student = { id: number, name: string, school_id: number }
type Grade = { id: number, student_id: number, course_id: number, score: number }

export default function ReportsPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [grades, setGrades] = useState<Grade[]>([])

  useEffect(() => {
    api.get('/reports/students').then((r) => setStudents(r.data))
    api.get('/reports/grades').then((r) => setGrades(r.data))
  }, [])

  const exportCSV = () => {
    const lines = ['type,id,name,school_id,course_id,score']
    students.forEach((s) => lines.push(`student,${s.id},${s.name},${s.school_id},,`))
    grades.forEach((g) => lines.push(`grade,${g.id},,,${g.course_id},${g.score}`))
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'report.csv'
    a.click()
  }

  return (
    <div style={{ maxWidth: 800, margin: '40px auto' }}>
      <h2>Reports</h2>
      <button onClick={exportCSV}>Export CSV</button>
      <pre>{JSON.stringify({ students, grades }, null, 2)}</pre>
    </div>
  )
}
