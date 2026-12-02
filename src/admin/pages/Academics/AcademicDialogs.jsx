import { useEffect, useState } from 'react'
import { Trash2, X } from 'lucide-react'
import {
  academicYearStatuses,
  subjectCategories,
  subjectStatuses,
} from '../../data/academicsData'
import { initialStaffRecords } from '../../data/staffData'

const resourceTitles = {
  years: 'Academic Year',
  grades: 'Grade',
  sections: 'Section',
  subjects: 'Subject',
  assignments: 'Class Teacher Assignment',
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
      className="acad-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className={`acad-dialog acad-dialog--${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="acad-dialog-title"
      >
        <header className="acad-dialog__header">
          <h2 id="acad-dialog-title">{title}</h2>
          <button className="acad-icon-button" type="button" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </header>
        {children}
      </section>
    </div>
  )
}

function fieldOptions(resource, field, context) {
  if (field === 'status' && resource === 'years') {
    return academicYearStatuses.map((status) => ({ value: status, label: status }))
  }
  if (field === 'status' && resource === 'subjects') {
    return subjectStatuses.map((status) => ({ value: status, label: status }))
  }
  if (field === 'category') {
    return subjectCategories.map((category) => ({ value: category, label: category }))
  }
  if (field === 'academicYear') {
    return context.years.map((year) => ({ value: year.name, label: year.name }))
  }
  if (field === 'grade') {
    return [...new Set(context.grades.map((grade) => grade.gradeName))]
      .map((gradeName) => ({ value: gradeName, label: gradeName }))
  }
  if (field === 'classTeacher' || field === 'assignedTeacher') {
    return context.teachers.map((teacher) => ({ value: teacher.name, label: `${teacher.name} · ${teacher.id}` }))
  }
  if (field === 'employeeId') {
    return context.teachers.map((teacher) => ({ value: teacher.id, label: `${teacher.name} · ${teacher.id}` }))
  }
  if (field === 'section') {
    return ['A', 'B', 'C'].map((section) => ({ value: section, label: section }))
  }
  if (field === 'gradeName') {
    return [...new Set(context.grades.map((grade) => grade.gradeName))]
      .map((gradeName) => ({ value: gradeName, label: gradeName }))
  }
  return []
}

function getFields(resource, context) {
  const field = (name, label, type = 'text') => ({ name, label, type })
  const select = (name, label, options) => ({ name, label, type: 'select', options })
  const yearSelect = () => select('academicYear', 'Academic Year', fieldOptions(resource, 'academicYear', context))
  const gradeSelect = () => select('grade', 'Grade', fieldOptions(resource, 'grade', context))
  const teacherSelect = (name, label) => select(name, label, fieldOptions(resource, name, context))

  if (resource === 'years') {
    return [
      field('name', 'Academic Year'),
      field('startDate', 'Start Date', 'date'),
      field('endDate', 'End Date', 'date'),
      select('status', 'Status', fieldOptions(resource, 'status', context)),
    ]
  }
  if (resource === 'grades') {
    return [
      field('gradeName', 'Grade Name'),
      field('gradeLevel', 'Grade Level'),
      field('numberSections', 'Number of Sections', 'number'),
      teacherSelect('classTeacher', 'Class Teacher'),
      field('totalStudents', 'Total Students', 'number'),
      yearSelect(),
    ]
  }
  if (resource === 'sections') {
    return [
      field('name', 'Section Name'),
      gradeSelect(),
      teacherSelect('classTeacher', 'Class Teacher'),
      field('studentCapacity', 'Student Capacity', 'number'),
      field('enrolledStudents', 'Enrolled Students', 'number'),
      yearSelect(),
    ]
  }
  if (resource === 'subjects') {
    return [
      field('name', 'Subject Name'),
      field('code', 'Subject Code'),
      gradeSelect(),
      select('category', 'Subject Category', fieldOptions(resource, 'category', context)),
      teacherSelect('assignedTeacher', 'Assigned Teacher'),
      select('status', 'Status', fieldOptions(resource, 'status', context)),
      yearSelect(),
    ]
  }
  return [
    select('employeeId', 'Teacher', fieldOptions(resource, 'employeeId', context)),
    gradeSelect(),
    select('section', 'Assigned Section', fieldOptions(resource, 'section', context)),
    yearSelect(),
  ]
}

function emptyValues(resource) {
  if (resource === 'years') return { name: '', startDate: '', endDate: '', status: 'Upcoming' }
  if (resource === 'grades') {
    return { gradeName: '', gradeLevel: '', numberSections: '', classTeacher: '', totalStudents: '', academicYear: '' }
  }
  if (resource === 'sections') {
    return { name: '', grade: '', classTeacher: '', studentCapacity: '', enrolledStudents: '', academicYear: '' }
  }
  if (resource === 'subjects') {
    return { name: '', code: '', grade: '', category: '', assignedTeacher: '', status: 'Active', academicYear: '' }
  }
  return { employeeId: '', grade: '', section: '', academicYear: '' }
}

function valuesFromRecord(resource, record) {
  if (!record) return emptyValues(resource)
  if (resource === 'years') return { name: record.name, startDate: record.startDate, endDate: record.endDate, status: record.status }
  if (resource === 'grades') {
    return {
      gradeName: record.gradeName,
      gradeLevel: String(record.gradeLevel),
      numberSections: String(record.numberSections),
      classTeacher: record.classTeacher,
      totalStudents: String(record.totalStudents),
      academicYear: record.academicYear,
    }
  }
  if (resource === 'sections') {
    return {
      name: record.name,
      grade: record.grade,
      classTeacher: record.classTeacher,
      studentCapacity: String(record.studentCapacity),
      enrolledStudents: String(record.enrolledStudents),
      academicYear: record.academicYear,
    }
  }
  if (resource === 'subjects') {
    return {
      name: record.name,
      code: record.code,
      grade: record.grade,
      category: record.category,
      assignedTeacher: record.assignedTeacher,
      status: record.status,
      academicYear: record.academicYear,
    }
  }
  return {
    employeeId: record.employeeId,
    grade: record.grade,
    section: record.section,
    academicYear: record.academicYear,
  }
}

function FormField({ id, name, label, type = 'text', value, onChange, error, options = [], required = true, ...props }) {
  return (
    <div className={`acad-form-field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      {type === 'select'
        ? (
          <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            {...props}
          >
            <option value="">Select {label.toLowerCase()}</option>
            {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        )
        : (
          <input
            id={id}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            {...props}
            {...props}
          />
        )}
      {error && <small id={`${id}-error`} className="acad-form-error">{error}</small>}
    </div>
  )
}

export function AcademicRecordDialog({ resource, record, data, onClose, onSave }) {
  const [values, setValues] = useState(() => valuesFromRecord(resource, record))
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const fields = getFields(resource, {
    years: data.years,
    grades: data.grades,
    teachers: initialStaffRecords,
  })
  const title = `${record ? 'Edit' : 'Add'} ${resourceTitles[resource]}`

  function updateValue(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFormError('')
  }

  function validate() {
    const nextErrors = {}
    fields.forEach(({ name, label }) => {
      if (!String(values[name] ?? '').trim()) nextErrors[name] = `${label} is required.`
    })

    const numericFields = resource === 'grades'
      ? ['numberSections', 'totalStudents']
      : resource === 'sections'
        ? ['studentCapacity', 'enrolledStudents']
        : []
    numericFields.forEach((name) => {
      if (!Number.isInteger(Number(values[name])) || Number(values[name]) < 0) {
        nextErrors[name] = 'Enter a whole number greater than or equal to zero.'
      }
    })

    if (resource === 'years' && values.startDate && values.endDate && values.endDate <= values.startDate) {
      nextErrors.endDate = 'End date must be after the start date.'
    }
    if (resource === 'sections' && Number(values.enrolledStudents) > Number(values.studentCapacity)) {
      nextErrors.enrolledStudents = 'Enrolled students cannot exceed the section capacity.'
    }

    const otherRecords = data[resource].filter((item) => item.id !== record?.id)
    if (resource === 'years' && otherRecords.some((item) => item.name.toLowerCase() === values.name.trim().toLowerCase())) {
      nextErrors.name = 'This academic year already exists.'
    }
    if (resource === 'grades' && otherRecords.some((item) => (
      item.gradeName.toLowerCase() === values.gradeName.trim().toLowerCase()
      && item.academicYear === values.academicYear
    ))) {
      nextErrors.gradeName = 'This grade already exists for the selected academic year.'
    }
    if (resource === 'sections' && otherRecords.some((item) => (
      item.name.toLowerCase() === values.name.trim().toLowerCase()
      && item.grade === values.grade
      && item.academicYear === values.academicYear
    ))) {
      nextErrors.name = 'This section already exists for that grade and academic year.'
    }
    if (resource === 'subjects' && otherRecords.some((item) => item.code.toLowerCase() === values.code.trim().toLowerCase())) {
      nextErrors.code = 'This subject code is already in use.'
    }
    if (resource === 'assignments' && otherRecords.some((item) => (
      item.grade === values.grade
      && item.section === values.section
      && item.academicYear === values.academicYear
    ))) {
      setFormError('This class already has a class teacher assigned for the selected academic year.')
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
      && !(resource === 'assignments' && otherRecords.some((item) => (
        item.grade === values.grade
        && item.section === values.section
        && item.academicYear === values.academicYear
      )))
  }

  function submitForm(event) {
    event.preventDefault()
    if (!validate()) return

    const normalized = Object.fromEntries(
      Object.entries(values).map(([field, value]) => [field, String(value).trim()]),
    )
    if (resource === 'grades') {
      normalized.numberSections = Number(normalized.numberSections)
      normalized.totalStudents = Number(normalized.totalStudents)
    }
    if (resource === 'sections') {
      normalized.studentCapacity = Number(normalized.studentCapacity)
      normalized.enrolledStudents = Number(normalized.enrolledStudents)
    }
    onSave(resource, record, normalized)
  }

  return (
    <ModalShell title={record ? `${title} · ${record.id}` : title} onClose={onClose} size="wide">
      <form className="acad-form" onSubmit={submitForm} noValidate>
        <p className="acad-form__intro">Changes are saved in frontend state for this demo session only. Required fields are marked with an asterisk.</p>
        {formError && <p className="acad-form__alert" role="alert">{formError}</p>}
        <div className="acad-form__grid">
          {fields.map((field) => (
            <FormField
              key={field.name}
              id={`academic-${field.name}`}
              name={field.name}
              label={field.label}
              type={field.type}
              value={values[field.name] ?? ''}
              onChange={updateValue}
              error={errors[field.name]}
              options={field.options}
              min={field.type === 'number' ? '0' : undefined}
              step={field.type === 'number' ? '1' : undefined}
            />
          ))}
        </div>
        <footer className="acad-dialog__footer">
          <button className="acad-button acad-button--quiet" type="button" onClick={onClose}>Cancel</button>
          <button className="acad-button acad-button--primary" type="submit">{record ? 'Save Changes' : 'Save Record'}</button>
        </footer>
      </form>
    </ModalShell>
  )
}

export function AcademicDeleteDialog({ title, description, onCancel, onConfirm }) {
  return (
    <ModalShell title={`Delete ${title}`} onClose={onCancel} size="compact">
      <div className="acad-delete-dialog">
        <p>{description}</p>
        <p>This action affects the current demo session only.</p>
        <footer className="acad-dialog__footer">
          <button className="acad-button acad-button--quiet" type="button" onClick={onCancel}>Cancel</button>
          <button className="acad-button acad-button--danger" type="button" onClick={onConfirm}>
            <Trash2 size={15} /> Delete
          </button>
        </footer>
      </div>
    </ModalShell>
  )
}
