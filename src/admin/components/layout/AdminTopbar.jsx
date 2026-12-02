import { useState } from 'react'
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { adminNavigation, recentActivities } from '../../data/adminData'
import { useAdminSearch } from '../../hooks/useAdminSearch'

function getCurrentPage(pathname) {
  return adminNavigation.find((item) => (
    item.path === '/admin' ? pathname === '/admin' : pathname.startsWith(item.path)
  )) ?? adminNavigation[0]
}

export function AdminTopbar({ sidebarOpen, onToggleSidebar }) {
  const [query, setQuery] = useState('')
  const [activePopover, setActivePopover] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const page = getCurrentPage(location.pathname)
  const isStudentProfile = location.pathname.startsWith('/admin/students/')
  const pageTitle = isStudentProfile ? 'Student Profile' : page.label
  const searchResults = useAdminSearch(query)
  const currentDate = new Date()
  const formattedDate = new Intl.DateTimeFormat('en', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(currentDate)

  function chooseSearchResult(path) {
    navigate(path)
    setQuery('')
  }

  return (
    <header className="admin-topbar">
      <div className="admin-topbar__heading">
        <button
          className="admin-icon-button admin-menu-toggle"
          type="button"
          aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          aria-expanded={sidebarOpen}
          onClick={onToggleSidebar}
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div>
          <div className="admin-breadcrumb">
            <Link to="/admin">Admin</Link>
            <span>/</span>
            {isStudentProfile && <><Link to="/admin/students">Students</Link><span>/</span></>}
            <span>{pageTitle}</span>
          </div>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="admin-topbar__actions">
        <div className="admin-search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search dashboard"
            placeholder="Search pages or applicants"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              className="admin-search__clear"
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery('')}
            >
              <X size={15} />
            </button>
          )}
          {query && (
            <div className="admin-popover admin-search__results">
              {searchResults.length ? searchResults.map((result) => (
                <button
                  type="button"
                  className="admin-search__result"
                  key={`${result.type}-${result.path}-${result.label}`}
                  onClick={() => chooseSearchResult(result.path)}
                >
                  <span><strong>{result.label}</strong><small>{result.detail}</small></span>
                  <em>{result.type}</em>
                </button>
              )) : <p className="admin-popover__empty">No matching pages or applicants.</p>}
            </div>
          )}
        </div>

        <span className="admin-topbar__date">
          <time dateTime={currentDate.toISOString().slice(0, 10)}>{formattedDate}</time>
        </span>

        <div className="admin-action-wrap">
          <button
            className="admin-icon-button"
            type="button"
            aria-label="Notifications"
            aria-expanded={activePopover === 'notifications'}
            onClick={() => setActivePopover((active) => active === 'notifications' ? '' : 'notifications')}
          >
            <Bell size={19} />
            <span className="admin-notification-dot" />
          </button>
          {activePopover === 'notifications' && (
            <div className="admin-popover admin-notifications">
              <div className="admin-popover__header">
                <strong>Recent activity</strong>
                <span>Demo</span>
              </div>
              {recentActivities.slice(0, 3).map((activity) => (
                <div className="admin-notification" key={activity.id}>
                  <span className={`admin-notification__marker admin-notification__marker--${activity.type}`} />
                  <div><strong>{activity.title}</strong><small>{activity.time}</small></div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="admin-action-wrap">
          <button
            className="admin-profile-button"
            type="button"
            aria-expanded={activePopover === 'profile'}
            onClick={() => setActivePopover((active) => active === 'profile' ? '' : 'profile')}
          >
            <span className="admin-avatar">A</span>
            <span className="admin-profile-button__name"><strong>School Admin</strong><small>Administrator</small></span>
            <ChevronDown size={15} aria-hidden="true" />
          </button>
          {activePopover === 'profile' && (
            <div className="admin-popover admin-profile-menu">
              <strong>Horizon International School</strong>
              <span>Demo administrator account</span>
              <Link to="/admin/settings" onClick={() => setActivePopover('')}>Account settings</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
