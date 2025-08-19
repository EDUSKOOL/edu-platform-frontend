import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { store } from './store'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import SchoolProfilePage from './pages/SchoolProfilePage'
import StudentEnrollmentPage from './pages/StudentEnrollmentPage'
import GradeManagementPage from './pages/GradeManagementPage'
import ReportsPage from './pages/ReportsPage'

function RequireAuth({ children, role }: { children: JSX.Element, role?: string }) {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/login" replace />
  return children
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/schools" element={<RequireAuth><SchoolProfilePage /></RequireAuth>} />
          <Route path="/students" element={<RequireAuth><StudentEnrollmentPage /></RequireAuth>} />
          <Route path="/grades" element={<RequireAuth><GradeManagementPage /></RequireAuth>} />
          <Route path="/reports" element={<RequireAuth><ReportsPage /></RequireAuth>} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)
