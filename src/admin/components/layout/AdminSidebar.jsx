import { useEffect, useState } from 'react'
import {
  Activity,
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  LayoutDashboard,
  Settings,
  UserPlus,
  Users,
  Briefcase,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { adminNavigation } from '../../data/adminData'
import { activeRoleStorageKey, roleNavigation } from '../../data/settingsData'
import { readPersistentValue } from '../../hooks/usePersistentState'

const navigationIcons = [
  LayoutDashboard,
  UserPlus,
  Users,
  Briefcase,
  BookOpen,
  ClipboardCheck,
  CreditCard,
  CalendarDays,
  BarChart3,
  Settings,
]

export function AdminSidebar({ onNavigate }) {
  const [activeRole, setActiveRole] = useState(() => readPersistentValue(activeRoleStorageKey, 'Super Admin'))

  useEffect(() => {
    const updateRole = (event) => {
      if (event.type === 'storage' && event.key !== activeRoleStorageKey) return
      if (event.type === 'horizon:storage-change' && event.detail?.key !== activeRoleStorageKey) return
      setActiveRole(event.type === 'storage'
        ? readPersistentValue(activeRoleStorageKey, 'Super Admin')
        : event.detail.value)
    }
    window.addEventListener('storage', updateRole)
    window.addEventListener('horizon:storage-change', updateRole)
    return () => {
      window.removeEventListener('storage', updateRole)
      window.removeEventListener('horizon:storage-change', updateRole)
    }
  }, [])

  const allowedPaths = roleNavigation[activeRole] ?? roleNavigation['Super Admin']
  const visibleNavigation = adminNavigation.filter((item) => allowedPaths.includes(item.path))

  return (
    <aside className="admin-sidebar" aria-label="Admin navigation">
      <NavLink className="admin-brand" to="/admin" onClick={onNavigate}>
        <span className="admin-brand__mark" aria-hidden="true">H</span>
        <span>
          <strong>Horizon</strong>
          <small>School Administration</small>
        </span>
      </NavLink>

      <div className="admin-sidebar__caption">Workspace</div>
      <nav className="admin-sidebar__nav" aria-label="Admin sections">
        {visibleNavigation.map(({ label, path }) => {
          const Icon = navigationIcons[adminNavigation.findIndex((item) => item.path === path)]
          return (
            <NavLink
              className={({ isActive }) => `admin-sidebar__link${isActive ? ' is-active' : ''}`}
              end={path === '/admin'}
              key={path}
              onClick={onNavigate}
              to={path}
            >
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="admin-sidebar__footer">
        <Activity size={15} aria-hidden="true" />
        <span>Illustrative demo data</span>
      </div>
    </aside>
  )
}
