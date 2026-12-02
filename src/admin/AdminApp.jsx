import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './components/layout/AdminLayout'
import { DashboardPage } from './pages/Dashboard/DashboardPage'
import { AdmissionsPage } from './pages/Admissions/AdmissionsPage'
import { StudentsPage } from './pages/Students/StudentsPage'
import { StudentProfilePage } from './pages/Students/StudentProfilePage'
import { TeachersPage } from './pages/Teachers/TeachersPage'
import { AcademicsPage } from './pages/Academics/AcademicsPage'
import { AttendancePage } from './pages/Attendance/AttendancePage'
import { FeesPage } from './pages/Fees/FeesPage'
import { EventsPage } from './pages/Events/EventsPage'
import { ReportsPage } from './pages/Reports/ReportsPage'
import { SettingsPage } from './pages/Settings/SettingsPage'
import './Admin.css'

export function AdminApp() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="admissions" element={<AdmissionsPage />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="students/:studentId" element={<StudentProfilePage />} />
        <Route path="teachers" element={<TeachersPage />} />
        <Route path="academics" element={<AcademicsPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="fees" element={<FeesPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  )
}
