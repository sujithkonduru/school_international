import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { roleOptions } from '../../data/settingsData'

export function UserDialog({ user, onClose, onSave }) {
  const [values, setValues] = useState(user
    ? { ...user }
    : { name: '', email: '', role: 'Teacher', status: 'Active' })
  const [error, setError] = useState('')

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function submit(event) {
    event.preventDefault()
    if (!values.name.trim() || !values.email.trim()) {
      setError('Enter a name and email address.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    onSave({ ...values, name: values.name.trim(), email: values.email.trim().toLowerCase() })
  }

  return (
    <div
      className="set-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="set-dialog" role="dialog" aria-modal="true" aria-labelledby="set-user-title">
        <header className="set-dialog__header">
          <div>
            <span>Demo account</span>
            <h2 id="set-user-title">{user ? 'Edit account' : 'Add account'}</h2>
          </div>
          <button type="button" className="set-icon-button" onClick={onClose} aria-label="Close account form"><X size={18} /></button>
        </header>
        <form className="set-form" onSubmit={submit} noValidate>
          <label className="set-field set-field--full">
            <span>Full name <b>*</b></span>
            <input name="name" value={values.name} onChange={updateField} maxLength="80" />
          </label>
          <label className="set-field set-field--full">
            <span>Email address <b>*</b></span>
            <input name="email" type="email" value={values.email} onChange={updateField} maxLength="120" />
          </label>
          <label className="set-field">
            <span>Role</span>
            <select name="role" value={values.role} onChange={updateField}>
              {roleOptions.map((role) => <option value={role} key={role}>{role}</option>)}
            </select>
          </label>
          <label className="set-field">
            <span>Account status</span>
            <select name="status" value={values.status} onChange={updateField}>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
            </select>
          </label>
          {error && <p className="set-form-error" role="alert">{error}</p>}
          <div className="set-dialog__actions">
            <button type="button" className="set-button set-button--outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="set-button set-button--primary">{user ? 'Save account' : 'Add account'}</button>
          </div>
        </form>
      </section>
    </div>
  )
}
