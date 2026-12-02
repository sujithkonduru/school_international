import { useEffect, useState } from 'react'
import { FileText, Pencil, Trash2, X } from 'lucide-react'
import { employmentStatuses, employmentTypes } from '../../data/staffData'

const emptyValues = {
  name: '',
  dateOfBirth: '',
  gender: '',
  email: '',
  phone: '',
  address: '',
  designation: '',
  department: '',
  qualification: '',
  specialization: '',
  experience: '',
  joiningDate: '',
  employmentType: '',
  status: 'Active',
  emergencyContact: '',
}

const profileTabs = [
  { id: 'personal', label: 'Personal Information' },
  { id: 'professional', label: 'Professional Information' },
  { id: 'contact', label: 'Contact Information' },
  { id: 'responsibilities', label: 'Assigned Responsibilities' },
  { id: 'documents', label: 'Documents' },
]

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function formatDate(date) {
  if (!date) return 'Not provided'
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function statusClass(status) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, '-')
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
      className="staff-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className={`staff-dialog staff-dialog--${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="staff-dialog-title"
      >
        <header className="staff-dialog__header">
          <h2 id="staff-dialog-title">{title}</h2>
          <button className="staff-icon-button" type="button" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </header>
        {children}
      </section>
    </div>
  )
}

function FormField({ id, label, value, onChange, error, type = 'text', children, ...props }) {
  const Control = children ? 'select' : type === 'textarea' ? 'textarea' : 'input'
  const controlProps = {
    id,
    name: id,
    value,
    onChange,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    ...props,
  }

  return (
    <div className={`staff-form-field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      {children
        ? <Control {...controlProps}>{children}</Control>
        : Control === 'textarea'
          ? <textarea {...controlProps} />
          : <input type={type} {...controlProps} />}
      {error && <small id={`${id}-error`} className="staff-form-error">{error}</small>}
    </div>
  )
}

export function StaffFormDialog({ employee, onClose, onSave }) {
  const [values, setValues] = useState(() => employee
    ? Object.fromEntries(Object.keys(emptyValues).map((key) => [
        key,
        employee[key] === undefined || employee[key] === null ? '' : String(employee[key]),
      ]))
    : emptyValues)
  const [errors, setErrors] = useState({})
  const isEditing = Boolean(employee)

  function updateValue(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function submitForm(event) {
    event.preventDefault()
    const requiredFields = [
      'name',
      'dateOfBirth',
      'gender',
      'email',
      'phone',
      'address',
      'designation',
      'department',
      'qualification',
      'specialization',
      'experience',
      'joiningDate',
      'employmentType',
      'status',
    ]
    const nextErrors = {}
    requiredFields.forEach((field) => {
      if (!values[field].trim()) nextErrors[field] = 'This field is required.'
    })
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (values.dateOfBirth && values.dateOfBirth > new Date().toISOString().slice(0, 10)) {
      nextErrors.dateOfBirth = 'Date of birth cannot be in the future.'
    }
    if (values.experience && (!Number.isFinite(Number(values.experience)) || Number(values.experience) < 0)) {
      nextErrors.experience = 'Enter a valid number of years.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSave(Object.fromEntries(
      Object.entries(values).map(([field, value]) => [field, value.trim()]),
    ))
  }

  return (
    <ModalShell title={isEditing ? `Edit Staff · ${employee.id}` : 'Add New Staff'} onClose={onClose} size="wide">
      <form className="staff-form" onSubmit={submitForm} noValidate>
        <p className="staff-form__intro">
          {isEditing
            ? 'Update the employee record. Changes remain in this browser session only.'
            : 'Enter the staff member’s details. This demo form saves locally in page state only. Required fields are marked with an asterisk.'}
        </p>
        <div className="staff-form__grid">
          <FormField id="name" label="Employee Name" value={values.name} onChange={updateValue} error={errors.name} required autoComplete="name" />
          <FormField id="dateOfBirth" label="Date of Birth" type="date" value={values.dateOfBirth} onChange={updateValue} error={errors.dateOfBirth} required />
          <FormField id="gender" label="Gender" value={values.gender} onChange={updateValue} error={errors.gender} required>
            <option value="">Select gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
            <option>Prefer not to say</option>
          </FormField>
          <FormField id="email" label="Email" type="email" value={values.email} onChange={updateValue} error={errors.email} required autoComplete="email" />
          <FormField id="phone" label="Phone" type="tel" value={values.phone} onChange={updateValue} error={errors.phone} required autoComplete="tel" />
          <FormField id="emergencyContact" label="Emergency Contact (optional)" value={values.emergencyContact} onChange={updateValue} autoComplete="off" />
          <div className="staff-form__full">
            <FormField id="address" label="Address" type="textarea" rows={2} value={values.address} onChange={updateValue} error={errors.address} required autoComplete="street-address" />
          </div>
          <FormField id="designation" label="Designation" value={values.designation} onChange={updateValue} error={errors.designation} required />
          <FormField id="department" label="Department" value={values.department} onChange={updateValue} error={errors.department} required />
          <FormField id="qualification" label="Qualification" value={values.qualification} onChange={updateValue} error={errors.qualification} required />
          <FormField id="specialization" label="Specialization" value={values.specialization} onChange={updateValue} error={errors.specialization} required />
          <FormField id="experience" label="Experience (years)" type="number" min="0" step="0.5" value={values.experience} onChange={updateValue} error={errors.experience} required />
          <FormField id="joiningDate" label="Joining Date" type="date" value={values.joiningDate} onChange={updateValue} error={errors.joiningDate} required />
          <FormField id="employmentType" label="Employment Type" value={values.employmentType} onChange={updateValue} error={errors.employmentType} required>
            <option value="">Select employment type</option>
            {employmentTypes.map((type) => <option key={type}>{type}</option>)}
          </FormField>
          <FormField id="status" label="Employment Status" value={values.status} onChange={updateValue} error={errors.status} required>
            {employmentStatuses.map((status) => <option key={status}>{status}</option>)}
          </FormField>
        </div>
        <footer className="staff-dialog__footer">
          <button className="staff-button staff-button--quiet" type="button" onClick={onClose}>Cancel</button>
          <button className="staff-button staff-button--primary" type="submit">{isEditing ? 'Save Changes' : 'Save Staff'}</button>
        </footer>
      </form>
    </ModalShell>
  )
}

function StaffInfoList({ fields }) {
  return (
    <dl className="staff-info-list">
      {fields.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value || 'Not provided'}</dd>
        </div>
      ))}
    </dl>
  )
}

function StaffProfileTab({ tab, employee }) {
  if (tab === 'personal') {
    return (
      <div className="staff-profile-personal">
        <div className="staff-profile-photo">
          <span className="staff-avatar staff-avatar--profile">{initials(employee.name)}</span>
          <strong>Profile Photo</strong>
          <small>Demo avatar · no photo file stored</small>
        </div>
        <StaffInfoList fields={[
          ['Employee ID', employee.id],
          ['Full Name', employee.name],
          ['Date of Birth', formatDate(employee.dateOfBirth)],
          ['Gender', employee.gender],
          ['Address', employee.address],
        ]} />
      </div>
    )
  }

  if (tab === 'professional') {
    return (
      <StaffInfoList fields={[
        ['Designation', employee.designation],
        ['Department', employee.department],
        ['Qualification', employee.qualification],
        ['Specialization', employee.specialization],
        ['Experience', `${employee.experience} years`],
        ['Joining Date', formatDate(employee.joiningDate)],
        ['Employment Type', employee.employmentType],
        ['Employment Status', <span className={`admin-status admin-status--${statusClass(employee.status)}`} key={employee.status}>{employee.status}</span>],
      ]} />
    )
  }

  if (tab === 'contact') {
    return (
      <StaffInfoList fields={[
        ['Email', <a href={`mailto:${employee.email}`} key={employee.email}>{employee.email}</a>],
        ['Phone', <a href={`tel:${employee.phone}`} key={employee.phone}>{employee.phone}</a>],
        ['Emergency Contact', employee.emergencyContact || 'Not provided'],
      ]} />
    )
  }

  if (tab === 'responsibilities') {
    return (
      <div className="staff-responsibilities">
        <section>
          <h3>Subjects Handled</h3>
          {employee.subjectsHandled.length
            ? <ul>{employee.subjectsHandled.map((subject) => <li key={subject}>{subject}</li>)}</ul>
            : <p>No subjects currently assigned.</p>}
        </section>
        <section>
          <h3>Classes Assigned</h3>
          {employee.classesAssigned.length
            ? <ul>{employee.classesAssigned.map((className) => <li key={className}>{className}</li>)}</ul>
            : <p>No classes currently assigned.</p>}
        </section>
        <section className="staff-responsibilities__full">
          <h3>Class Teacher Responsibilities</h3>
          <p>{employee.classTeacherResponsibility || 'Not assigned'}</p>
        </section>
      </div>
    )
  }

  return (
    <div className="staff-documents">
      <p>Illustrative document records only. No staff files are stored in this frontend demo.</p>
      {employee.documents.map((document) => (
        <article className="staff-document-row" key={document.name}>
          <span className="staff-document-icon"><FileText size={17} /></span>
          <strong>{document.name}</strong>
          <span className={`staff-document-status${document.status === 'Pending' ? ' is-pending' : ''}`}>{document.status}</span>
        </article>
      ))}
    </div>
  )
}

export function StaffProfileDialog({ employee, onClose, onEdit, onDelete, onStatusChange }) {
  const [activeTab, setActiveTab] = useState('personal')

  return (
    <ModalShell title="Staff Profile" onClose={onClose} size="wide">
      <div className="staff-profile">
        <div className="staff-profile__summary">
          <span className="staff-avatar staff-avatar--summary">{initials(employee.name)}</span>
          <div className="staff-profile__identity">
            <h3>{employee.name}</h3>
            <p>{employee.id} <span aria-hidden="true">·</span> {employee.designation}</p>
            <small>{employee.department}</small>
          </div>
          <label className="staff-status-control">
            Change Employment Status
            <select value={employee.status} onChange={(event) => onStatusChange(employee.id, event.target.value)}>
              {employmentStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
        </div>
        <div className="staff-tabs" role="tablist" aria-label="Staff profile sections">
          {profileTabs.map((tab) => (
            <button
              key={tab.id}
              id={`staff-tab-${tab.id}`}
              className={`staff-tab${activeTab === tab.id ? ' is-active' : ''}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls="staff-tab-panel"
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <section
          id="staff-tab-panel"
          className="staff-tab-panel"
          role="tabpanel"
          aria-labelledby={`staff-tab-${activeTab}`}
          tabIndex={0}
        >
          <StaffProfileTab tab={activeTab} employee={employee} />
        </section>
        <footer className="staff-dialog__footer staff-profile__footer">
          <button className="staff-button staff-button--danger-outline" type="button" onClick={() => onDelete(employee)}>
            <Trash2 size={15} /> Delete Staff
          </button>
          <button className="staff-button staff-button--quiet" type="button" onClick={onClose}>Close</button>
          <button className="staff-button staff-button--primary" type="button" onClick={() => onEdit(employee)}>
            <Pencil size={15} /> Edit Staff
          </button>
        </footer>
      </div>
    </ModalShell>
  )
}

export function ConfirmDeleteDialog({ employee, onCancel, onConfirm }) {
  return (
    <ModalShell title="Delete Staff Record" onClose={onCancel} size="compact">
      <div className="staff-delete-confirm">
        <p>Are you sure you want to delete <strong>{employee.name}</strong> ({employee.id})?</p>
        <p>This removes the record from the current demo session only.</p>
        <footer className="staff-dialog__footer">
          <button className="staff-button staff-button--quiet" type="button" onClick={onCancel}>Cancel</button>
          <button className="staff-button staff-button--danger" type="button" onClick={onConfirm}>
            <Trash2 size={15} /> Delete Staff
          </button>
        </footer>
      </div>
    </ModalShell>
  )
}
