import React, { useEffect, useRef } from 'react'
import { Chart } from 'chart.js'
import api from '../api'

export default function GradeManagementPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['T1', 'T2', 'T3'],
        datasets: [{ label: 'Grades', data: [70, 80, 90] }]
      }
    })
    return () => chart.destroy()
  }, [])

  const saveGrade = async () => {
    await api.post('/grades', { student_id: 1, course_id: 1, score: 90 })
  }

  return (
    <div style={{ maxWidth: 640, margin: '40px auto' }}>
      <h2>Grade Management</h2>
      <button onClick={saveGrade}>Save Grade</button>
      <canvas ref={canvasRef} width={400} height={200} />
    </div>
  )
}
