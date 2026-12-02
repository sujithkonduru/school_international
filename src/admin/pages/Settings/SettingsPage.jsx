import { useMemo, useState } from 'react'
import {
  Bell,
  Building2,
  Check,
  ChevronRight,
  CircleUserRound,
  GraduationCap,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  UserPlus,
} from 'lucide-react'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import { adminNavigation } from '../../data/adminData'
import {
  activeRoleStorageKey,
  initialSettingsState,
  roleDescriptions,
  roleNavigation,
  roleOptions,
  settingsStorageKey,
} from '../../data/settingsData'
import { usePersistentState } from '../../hooks/usePersistentState'
import { UserDialog } from './UserDialog'
import './Settings.css'

const settingsTabs = [
  { id: 'profile', label: 'School Profile', Icon: Building2 },
  { id: 'academic', label: 'Academic Settings', Icon: GraduationCap },
  { id: 'users', label: 'Users & Roles', Icon: CircleUserRound },
  { id: 'general', label: 'General Settings', Icon: SlidersHorizontal },
]

const notificationLabels = [
  { key: 'admissionUpdates', label: 'Admission updates', description: 'Show a notice when a new application is added.' },
  { key: 'attendanceAlerts', label: 'Attendance alerts', description: 'Highlight attendance summaries that need review.' },
  { key: 'feeReminders', label: 'Fee reminders', description: 'Show illustrative reminders for pending and overdue balances.' },
  { key: 'weeklyDigest', label: 'Weekly digest', description: 'Include a weekly school operations summary.' },
]

function nextUserId(users) {
  const maxId = users.reduce((max, user) => Math.max(max, Number(user.id.replace(/\D/g, '')) || 0), 0)
  return `USR-${String(maxId + 1).padStart(3, '0')}`
}

function saveNotice(text) {
  return <p className="set-saved-notice" role="status"><Check size={15} />{text}</p>
}

export function SettingsPage() {
  const [settings, setSettings, storageError] = usePersistentState(settingsStorageKey, initialSettingsState)
  const [activeRole, setActiveRole] = usePersistentState(activeRoleStorageKey, 'Super Admin')
  const [activeTab, setActiveTab] = useState('profile')
  const [userDialog, setUserDialog] = useState(null)
  const [message, setMessage] = useState('')

  const permittedLinks = useMemo(() => {
    const allowed = roleNavigation[activeRole] ?? roleNavigation['Super Admin']
    return adminNavigation.filter((item) => allowed.includes(item.path))
  }, [activeRole])

  function updateSection(section, key, value) {
    setSettings((current) => ({
      ...current,
      [section]: { ...current[section], [key]: value },
    }))
    setMessage('')
  }

  function updateTerm(index, key, value) {
    setSettings((current) => ({
      ...current,
      academic: {
        ...current.academic,
        terms: current.academic.terms.map((term, termIndex) => (
          termIndex === index ? { ...term, [key]: value } : term
        )),
      },
    }))
    setMessage('')
  }

  function addTerm() {
    setSettings((current) => ({
      ...current,
      academic: {
        ...current.academic,
        terms: [...current.academic.terms, {
          name: `Term ${current.academic.terms.length + 1}`,
          startDate: '',
          endDate: '',
        }],
      },
    }))
  }

  function removeTerm(index) {
    setSettings((current) => ({
      ...current,
      academic: {
        ...current.academic,
        terms: current.academic.terms.filter((_, termIndex) => termIndex !== index),
      },
    }))
  }

  function saveSettings(event) {
    event.preventDefault()
    setMessage('Settings saved in this browser’s local storage.')
  }

  function saveUser(user) {
    const existing = userDialog.user
    const savedUser = { ...user, id: existing?.id ?? nextUserId(settings.users) }
    setSettings((current) => ({
      ...current,
      users: existing
        ? current.users.map((item) => item.id === existing.id ? savedUser : item)
        : [...current.users, savedUser],
    }))
    setUserDialog(null)
    setMessage(`${savedUser.name}’s demo account was ${existing ? 'updated' : 'added'}.`)
  }

  function deleteUser(user) {
    if (!window.confirm(`Remove the demo account for ${user.name}?`)) return
    setSettings((current) => ({
      ...current,
      users: current.users.filter((item) => item.id !== user.id),
    }))
    setMessage(`${user.name}’s demo account was removed.`)
  }

  function togglePreference(key) {
    updateSection('notifications', key, !settings.notifications[key])
  }

  function toggleDisplay(key) {
    updateSection('display', key, !settings.display[key])
  }

  return (
    <div className="set-page">
      <PageHeading
        eyebrow="Administration"
        title="Settings"
        description="Configure school details, academic terms, demo users, and local display preferences."
      />
      <div className="set-demo-note">
        <span>Frontend-only configuration</span>
        <p>Changes are saved to this browser’s local storage. Role-based visibility is a navigation demo, not authentication or a security boundary.</p>
      </div>
      {storageError && <p className="set-error-notice" role="alert">{storageError}</p>}
      {message && saveNotice(message)}

      <div className="set-layout">
        <nav className="set-tabs" aria-label="Settings categories">
          {settingsTabs.map(({ id, label, Icon }) => (
            <button type="button" className={`set-tab${activeTab === id ? ' is-active' : ''}`} key={id} onClick={() => setActiveTab(id)}>
              <Icon size={17} /> <span>{label}</span> <ChevronRight className="set-tab__arrow" size={15} />
            </button>
          ))}
        </nav>

        <div className="set-content">
          {activeTab === 'profile' && (
            <Panel title="School profile" description="Update the school’s public-facing identity and contact information.">
              <form className="set-form-grid" onSubmit={saveSettings}>
                <div className="set-brand-preview">
                  <span>{settings.profile.schoolName.trim().slice(0, 1).toUpperCase() || 'H'}</span>
                  <div><strong>{settings.profile.schoolName}</strong><small>School logo preview · demo</small></div>
                </div>
                <label className="set-field">
                  <span>School name <b>*</b></span>
                  <input value={settings.profile.schoolName} required onChange={(event) => updateSection('profile', 'schoolName', event.target.value)} />
                </label>
                <label className="set-field">
                  <span>School logo URL</span>
                  <input type="url" placeholder="https://example.com/logo.png" value={settings.profile.logoUrl} onChange={(event) => updateSection('profile', 'logoUrl', event.target.value)} />
                </label>
                <label className="set-field set-field--full">
                  <span>Address <b>*</b></span>
                  <textarea rows="2" required value={settings.profile.address} onChange={(event) => updateSection('profile', 'address', event.target.value)} />
                </label>
                <label className="set-field">
                  <span>Phone <b>*</b></span>
                  <input type="tel" required value={settings.profile.phone} onChange={(event) => updateSection('profile', 'phone', event.target.value)} />
                </label>
                <label className="set-field">
                  <span>Email <b>*</b></span>
                  <input type="email" required value={settings.profile.email} onChange={(event) => updateSection('profile', 'email', event.target.value)} />
                </label>
                <label className="set-field set-field--full">
                  <span>Website</span>
                  <input type="url" value={settings.profile.website} onChange={(event) => updateSection('profile', 'website', event.target.value)} />
                </label>
                <div className="set-form-actions">
                  <button type="submit" className="set-button set-button--primary">Save school profile</button>
                </div>
              </form>
            </Panel>
          )}

          {activeTab === 'academic' && (
            <Panel title="Academic settings" description="Maintain the current year, terms, and grade / section configuration.">
              <form className="set-form-grid" onSubmit={saveSettings}>
                <label className="set-field set-field--full">
                  <span>Current academic year <b>*</b></span>
                  <input required value={settings.academic.academicYear} onChange={(event) => updateSection('academic', 'academicYear', event.target.value)} />
                </label>
                <div className="set-terms-heading">
                  <div><strong>Terms and semesters</strong><small>Enter a name and a valid date range for each term.</small></div>
                  <button type="button" className="set-button set-button--outline" onClick={addTerm}><Plus size={15} /> Add term</button>
                </div>
                <div className="set-term-list set-field--full">
                  {settings.academic.terms.map((term, index) => (
                    <div className="set-term-row" key={`term-${index}`}>
                      <label className="set-field"><span>Term name</span><input value={term.name} onChange={(event) => updateTerm(index, 'name', event.target.value)} /></label>
                      <label className="set-field"><span>Start date</span><input type="date" value={term.startDate} onChange={(event) => updateTerm(index, 'startDate', event.target.value)} /></label>
                      <label className="set-field"><span>End date</span><input type="date" value={term.endDate} onChange={(event) => updateTerm(index, 'endDate', event.target.value)} /></label>
                      <button type="button" className="set-icon-button set-icon-button--danger" aria-label={`Remove ${term.name}`} onClick={() => removeTerm(index)}><Trash2 size={16} /></button>
                    </div>
                  ))}
                  {!settings.academic.terms.length && <p className="set-empty">No terms have been added.</p>}
                </div>
                <label className="set-field set-field--full">
                  <span>Grade configuration</span>
                  <textarea rows="3" value={settings.academic.grades} onChange={(event) => updateSection('academic', 'grades', event.target.value)} />
                  <small>Comma-separated grade names.</small>
                </label>
                <label className="set-field set-field--full">
                  <span>Section configuration</span>
                  <input value={settings.academic.sections} onChange={(event) => updateSection('academic', 'sections', event.target.value)} />
                  <small>Comma-separated section names shared by configured grades.</small>
                </label>
                <div className="set-form-actions">
                  <button type="submit" className="set-button set-button--primary">Save academic settings</button>
                </div>
              </form>
            </Panel>
          )}

          {activeTab === 'users' && (
            <div className="set-user-content">
              <Panel
                title="Admin and staff accounts"
                description="Illustrative accounts only. No credentials or authentication are configured."
                action={<button type="button" className="set-button set-button--primary" onClick={() => setUserDialog({ mode: 'new' })}><UserPlus size={15} /> Add user</button>}
              >
                <div className="set-user-table-wrap">
                  <table className="set-user-table">
                    <thead><tr><th>Account</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                      {settings.users.map((user) => (
                        <tr key={user.id}>
                          <td><strong>{user.name}</strong><small>{user.id}</small></td>
                          <td>{user.email}</td>
                          <td>
                            <select aria-label={`Role for ${user.name}`} value={user.role} onChange={(event) => {
                              setSettings((current) => ({
                                ...current,
                                users: current.users.map((item) => item.id === user.id ? { ...item, role: event.target.value } : item),
                              }))
                            }}>
                              {roleOptions.map((role) => <option value={role} key={role}>{role}</option>)}
                            </select>
                          </td>
                          <td>
                            <select aria-label={`Account status for ${user.name}`} value={user.status} onChange={(event) => {
                              setSettings((current) => ({
                                ...current,
                                users: current.users.map((item) => item.id === user.id ? { ...item, status: event.target.value } : item),
                              }))
                            }}>
                              <option>Active</option><option>Suspended</option>
                            </select>
                          </td>
                          <td>
                            <div className="set-user-actions">
                              <button type="button" className="set-text-action" onClick={() => setUserDialog({ mode: 'edit', user })}>Edit</button>
                              <button type="button" className="set-text-action set-text-action--danger" onClick={() => deleteUser(user)}>Remove</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>

              <Panel title="Role-based navigation preview" description="Choose a role to update the visible sidebar links in this demo browser.">
                <div className="set-role-preview">
                  <label className="set-field">
                    <span>Preview navigation as</span>
                    <select aria-label="Preview navigation as" value={activeRole} onChange={(event) => {
                      setActiveRole(event.target.value)
                      setMessage(`Navigation now reflects ${event.target.value} demo visibility.`)
                    }}>
                      {roleOptions.map((role) => <option value={role} key={role}>{role}</option>)}
                    </select>
                  </label>
                  <p>{roleDescriptions[activeRole]}</p>
                  <div className="set-visible-links">
                    <strong>Visible sidebar sections</strong>
                    <div>{permittedLinks.map((link) => <span key={link.path}>{link.label}</span>)}</div>
                  </div>
                </div>
              </Panel>

              <Panel title="Roles and permissions" description="Frontend permission descriptions for the available demo roles.">
                <div className="set-role-list">
                  {roleOptions.map((role) => (
                    <article key={role}>
                      <div><ShieldCheck size={17} /><strong>{role}</strong></div>
                      <p>{roleDescriptions[role]}</p>
                      <small>{roleNavigation[role].length} sidebar sections</small>
                    </article>
                  ))}
                </div>
              </Panel>
            </div>
          )}

          {activeTab === 'general' && (
            <div className="set-general-content">
              <Panel title="Notification preferences" description="Choose which demo dashboard notices are visible.">
                <div className="set-preference-list">
                  {notificationLabels.map(({ key, label, description }) => (
                    <div className="set-preference" key={key}>
                      <div><strong>{label}</strong><p>{description}</p></div>
                      <button type="button" className={`set-switch${settings.notifications[key] ? ' is-on' : ''}`} role="switch" aria-checked={settings.notifications[key]} aria-label={label} onClick={() => togglePreference(key)}><span /></button>
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel title="Display preferences" description="Local display options for the admin workspace.">
                <div className="set-preference-list">
                  <div className="set-preference">
                    <div><strong>Compact tables</strong><p>Use a denser table layout on supported admin pages.</p></div>
                    <button type="button" className={`set-switch${settings.display.compactTables ? ' is-on' : ''}`} role="switch" aria-checked={settings.display.compactTables} aria-label="Compact tables" onClick={() => toggleDisplay('compactTables')}><span /></button>
                  </div>
                  <div className="set-preference">
                    <div><strong>Show illustrative data labels</strong><p>Keep sample-data notices visible on reports and summaries.</p></div>
                    <button type="button" className={`set-switch${settings.display.showIllustrativeData ? ' is-on' : ''}`} role="switch" aria-checked={settings.display.showIllustrativeData} aria-label="Show illustrative data labels" onClick={() => toggleDisplay('showIllustrativeData')}><span /></button>
                  </div>
                  <label className="set-field set-accent-select">
                    <span>School accent</span>
                    <select value={settings.display.accent} onChange={(event) => updateSection('display', 'accent', event.target.value)}>
                      <option>Muted gold</option>
                      <option>Deep navy</option>
                    </select>
                  </label>
                </div>
              </Panel>

              <Panel title="School branding" description="Branding changes are stored locally and do not alter the public website theme.">
                <div className="set-branding-row">
                  <span className="set-branding-mark">H</span>
                  <div><strong>{settings.profile.schoolName}</strong><small>{settings.profile.logoUrl || 'Text-based logo · demo'}</small></div>
                </div>
                <p className="set-branding-note"><Bell size={15} /> Contact and branding values can be updated in the School Profile tab.</p>
              </Panel>
            </div>
          )}
        </div>
      </div>

      {userDialog && (
        <UserDialog
          user={userDialog.user}
          onClose={() => setUserDialog(null)}
          onSave={saveUser}
        />
      )}
    </div>
  )
}
