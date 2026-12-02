import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { eventAudiences, eventCategories, eventStatuses } from '../../data/eventsData'

const emptyEvent = {
  title: '',
  description: '',
  category: 'Academic',
  startDate: '2026-12-01',
  endDate: '2026-12-01',
  startTime: '09:00',
  endTime: '10:00',
  location: '',
  audience: 'All School',
  status: 'Scheduled',
}

export function EventDialog({ event, onClose, onSave }) {
  const [values, setValues] = useState(() => event ? { ...event } : { ...emptyEvent })
  const [error, setError] = useState('')

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (keyEvent) => {
      if (keyEvent.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  function updateField(target) {
    const { name, value } = target
    setValues((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function submit(formEvent) {
    formEvent.preventDefault()
    if (!values.title.trim() || !values.category || !values.startDate || !values.endDate || !values.location.trim()) {
      setError('Complete the required event fields.')
      return
    }
    if (values.endDate < values.startDate) {
      setError('The event end date must be on or after the start date.')
      return
    }
    if (values.endDate === values.startDate && values.endTime <= values.startTime) {
      setError('For a single-day event, the end time must be after the start time.')
      return
    }
    onSave({
      ...values,
      title: values.title.trim(),
      description: values.description.trim(),
      location: values.location.trim(),
      audience: values.audience,
    })
  }

  return (
    <div
      className="evt-dialog-backdrop"
      onMouseDown={(mouseEvent) => {
        if (mouseEvent.target === mouseEvent.currentTarget) onClose()
      }}
    >
      <section className="evt-dialog" role="dialog" aria-modal="true" aria-labelledby="evt-dialog-title">
        <header className="evt-dialog__header">
          <div>
            <span>School calendar</span>
            <h2 id="evt-dialog-title">{event ? 'Edit event' : 'Create event'}</h2>
          </div>
          <button type="button" className="evt-icon-button" onClick={onClose} aria-label="Close event form"><X size={18} /></button>
        </header>
        <form className="evt-form" onSubmit={submit} noValidate>
          <label className="evt-field evt-field--full">
            <span>Event title <b>*</b></span>
            <input name="title" value={values.title} onChange={(eventChange) => updateField(eventChange.target)} maxLength="100" />
          </label>
          <label className="evt-field evt-field--full">
            <span>Description</span>
            <textarea name="description" rows="3" value={values.description} onChange={(eventChange) => updateField(eventChange.target)} maxLength="500" />
          </label>
          <label className="evt-field">
            <span>Category <b>*</b></span>
            <select name="category" value={values.category} onChange={(eventChange) => updateField(eventChange.target)}>
              {eventCategories.map((category) => <option value={category} key={category}>{category}</option>)}
            </select>
          </label>
          <label className="evt-field">
            <span>Event status</span>
            <select name="status" value={values.status} onChange={(eventChange) => updateField(eventChange.target)}>
              {eventStatuses.map((status) => <option value={status} key={status}>{status}</option>)}
            </select>
          </label>
          <label className="evt-field">
            <span>Start date <b>*</b></span>
            <input name="startDate" type="date" value={values.startDate} onChange={(eventChange) => updateField(eventChange.target)} />
          </label>
          <label className="evt-field">
            <span>End date <b>*</b></span>
            <input name="endDate" type="date" value={values.endDate} onChange={(eventChange) => updateField(eventChange.target)} />
          </label>
          <label className="evt-field">
            <span>Start time</span>
            <input name="startTime" type="time" value={values.startTime} onChange={(eventChange) => updateField(eventChange.target)} />
          </label>
          <label className="evt-field">
            <span>End time</span>
            <input name="endTime" type="time" value={values.endTime} onChange={(eventChange) => updateField(eventChange.target)} />
          </label>
          <label className="evt-field">
            <span>Location <b>*</b></span>
            <input name="location" value={values.location} onChange={(eventChange) => updateField(eventChange.target)} maxLength="100" />
          </label>
          <label className="evt-field">
            <span>Target audience</span>
            <select name="audience" value={values.audience} onChange={(eventChange) => updateField(eventChange.target)}>
              {eventAudiences.map((audience) => <option value={audience} key={audience}>{audience}</option>)}
            </select>
          </label>
          {error && <p className="evt-form-error" role="alert">{error}</p>}
          <div className="evt-dialog__actions">
            <button type="button" className="evt-button evt-button--outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="evt-button evt-button--primary">{event ? 'Save changes' : 'Create event'}</button>
          </div>
        </form>
      </section>
    </div>
  )
}
