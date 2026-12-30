import { Navigate, Route, Routes } from 'react-router'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { AssignmentsPage } from './pages/AssignmentsPage'
import { DashboardPage } from './pages/DashboardPage'
import { SettingsPage } from './pages/SettingsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="category/:categoryId" element={<DashboardPage />} />
        <Route path="assignments" element={<AssignmentsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
