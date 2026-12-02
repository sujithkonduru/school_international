import { useEffect, useState } from 'react'
import { FileText, Pencil, X } from 'lucide-react'
import { admissionStatuses, applicationGrades } from '../../data/admissionsData'

const emptyValues = {
  studentName: '',
  dateOfBirth: '',
  gender: '',
  grade: '',
  parentName: '',
  email: '',
  phone: '',
  previousSchool: '',
  address: '',
}

function ModalShell({ title, onClose, children, size = 'regular' }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="adm-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className={`adm-dialog adm-dialog--${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="adm-dialog-title"
      >
        <header className="adm-dialog__header">
          <h2 id="adm-dialog-title">{title}</h2>
          <button className="adm-icon-button" type="button" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </header>
        {children}
      </section>
    </div>
  )
}

function formatDate(date) {
  if (!date) return 'Not provided'
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function FormField({ id, label, value, onChange, error, type = 'text', children, ...props }) {
  const Control = children ? 'select' : type === 'textarea' ? 'textarea' : 'input'
  return (
    <div className={`adm-form-field${error ? ' adm-form-field--error' : ''}`}>
      <label htmlFor={id}>{label}<span aria-hidden="true"> *</span></label>
      {children
        ? <Control id={id} name={id} value={value} onChange={onChange} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props}>{children}</Control>
        : Control === 'textarea'
          ? <textarea id={id} name={id} value={value} onChange={onChange} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
          : <input id={id} name={id} type={type} value={value} onChange={onChange} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />}
      {error && <small id={`${id}-error`} className="adm-form-field__error">{error}</small>}
    </div>
  )
}

export function ApplicationFormDialog({ application, onClose, onSave }) {
  const [values, setValues] = useState(() => application
    ? {
        studentName: application.studentName,
        dateOfBirth: application.dateOfBirth,
        gender: application.gender,
        grade: application.grade,
        parentName: application.parentName,
        email: application.email,
        phone: application.phone,
        previousSchool: application.previousSchool,
        address: application.address,
      }
    : emptyValues)
  const [errors, setErrors] = useState({})
  const isEditing = Boolean(application)

  function updateValue(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function submitForm(event) {
    event.preventDefault()
    const nextErrors = {}
    Object.entries(values).forEach(([field, value]) => {
      if (!value.trim()) nextErrors[field] = 'This field is required.'
    })
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (values.dateOfBirth && values.dateOfBirth > new Date().toISOString().slice(0, 10)) {
      nextErrors.dateOfBirth = 'Date of birth cannot be in the future.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSave(Object.fromEntries(
      Object.entries(values).map(([field, value]) => [field, value.trim()]),
    ))
  }

  return (
    <ModalShell
      title={isEditing ? `Edit application · ${application.id}` : 'New application'}
      onClose={onClose}
      size="wide"
    >
      <form className="adm-form" onSubmit={submitForm} noValidate>
        <p className="adm-form__intro">
          {isEditing
            ? 'Update the applicant details below. Changes are kept in this browser session only.'
            : 'Enter the student and parent or guardian details. This demo form saves locally in the page state only.'}
        </p>
        <div className="adm-form__grid">
          <FormField id="studentName" label="Student Name" value={values.studentName} onChange={updateValue} error={errors.studentName} autoComplete="name" />
          <FormField id="dateOfBirth" label="Date of Birth" type="date" value={values.dateOfBirth} onChange={updateValue} error={errors.dateOfBirth} />
          <FormField id="gender" label="Gender" value={values.gender} onChange={updateValue} error={errors.gender}>
            <option value="">Select gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
            <option>Prefer not to say</option>
          </FormField>
          <FormField id="grade" label="Applying Grade" value={values.grade} onChange={updateValue} error={errors.grade}>
            <option value="">Select a grade</option>
            {applicationGrades.map((grade) => <option key={grade}>{grade}</option>)}
          </FormField>
          <FormField id="parentName" label="Parent / Guardian Name" value={values.parentName} onChange={updateValue} error={errors.parentName} autoComplete="name" />
          <FormField id="email" label="Email Address" type="email" value={values.email} onChange={updateValue} error={errors.email} autoComplete="email" />
          <FormField id="phone" label="Phone Number" type="tel" value={values.phone} onChange={updateValue} error={errors.phone} autoComplete="tel" />
          <FormField id="previousSchool" label="Previous School" value={values.previousSchool} onChange={updateValue} error={errors.previousSchool} />
          <div className="adm-form__full">
            <FormField id="address" label="Address" type="textarea" rows={3} value={values.address} onChange={updateValue} error={errors.address} autoComplete="street-address" />
          </div>
        </div>
        <footer className="adm-dialog__footer">
          <button className="adm-button adm-button--quiet" type="button" onClick={onClose}>Cancel</button>
          <button className="adm-button adm-button--primary" type="submit">{isEditing ? 'Save Changes' : 'Save Application'}</button>
        </footer>
      </form>
    </ModalShell>
  )
}

export function ApplicationDetailsDialog({ application, onClose, onEdit, onStatusChange, onAddNote }) {
  const [note, setNote] = useState('')

  function submitNote(event) {
    event.preventDefault()
    const cleanNote = note.trim()
    if (!cleanNote) return
    onAddNote(application.id, cleanNote)
    setNote('')
  }

  return (
    <ModalShell title={`${application.studentName} · ${application.id}`} onClose={onClose} size="wide">
      <div className="adm-details">
        <div className="adm-details__top">
          <div>
            <span className={`admin-status admin-status--${application.status.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
              {application.status}
            </span>
            <p className="adm-details__submitted">Applied {formatDate(application.applicationDate)}</p>
          </div>
          <label className="adm-details__status-control">
            Change Status
            <select value={application.status} onChange={(event) => onStatusChange(application.id, event.target.value)}>
              {admissionStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
        </div>

        <div className="adm-details__grid">
          <section className="adm-detail-block">
            <h3>Student information</h3>
            <dl>
              <div><dt>Student</dt><dd>{application.studentName}</dd></div>
              <div><dt>Date of birth</dt><dd>{formatDate(application.dateOfBirth)}</dd></div>
              <div><dt>Gender</dt><dd>{application.gender || 'Not provided'}</dd></div>
              <div><dt>Applying grade</dt><dd>{application.grade}</dd></div>
            </dl>
          </section>
          <section className="adm-detail-block">
            <h3>Parent / guardian</h3>
            <dl>
              <div><dt>Name</dt><dd>{application.parentName}</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${application.email}`}>{application.email}</a></dd></div>
              <div><dt>Phone</dt><dd><a href={`tel:${application.phone}`}>{application.phone}</a></dd></div>
              <div><dt>Address</dt><dd>{application.address}</dd></div>
            </dl>
          </section>
          <section className="adm-detail-block">
            <h3>Previous school</h3>
            <p>{application.previousSchool || 'Not provided'}</p>
          </section>
          <section className="adm-detail-block">
            <h3>Documents <span>Demo placeholders</span></h3>
            <ul className="adm-document-list">
              {application.documents.map((document) => (
                <li key={document.name}>
                  <FileText size={16} aria-hidden="true" />
                  <span>{document.name}</span>
                  <small>{document.status}</small>
                </li>
              ))}
            </ul>
          </section>
          <section className="adm-detail-block adm-detail-block--full">
            <h3>Internal notes</h3>
            {application.notes.length > 0
              ? (
                <ul className="adm-note-list">
                  {application.notes.map((item) => (
                    <li key={item.id}>
                      <p>{item.text}</p>
                      <small>{item.author} · {item.date}</small>
                    </li>
                  ))}
                </ul>
              )
              : <p className="adm-details__empty">No internal notes have been added.</p>}
            <form className="adm-note-form" onSubmit={submitNote}>
              <label htmlFor="application-note">Add Internal Note</label>
              <textarea
                id="application-note"
                rows={3}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Add a note for the admissions team…"
              />
              <button className="adm-button adm-button--secondary" type="submit" disabled={!note.trim()}>Add Internal Note</button>
            </form>
          </section>
        </div>
        <footer className="adm-dialog__footer">
          <button className="adm-button adm-button--quiet" type="button" onClick={onClose}>Close</button>
          <button className="adm-button adm-button--primary" type="button" onClick={() => onEdit(application)}>
            <Pencil size={15} /> Edit Application
          </button>
        </footer>
      </div>
    </ModalShell>
  )
}
