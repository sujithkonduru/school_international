import { useMemo, useState } from 'react'
import {
  BookOpen,
  CalendarDays,
  FilterX,
  GraduationCap,
  LayoutGrid,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import {
  academicYearStatuses,
  initialAcademicData,
  initialAcademicSummary,
  subjectStatuses,
} from '../../data/academicsData'
import { initialStaffRecords } from '../../data/staffData'
import { AcademicDeleteDialog, AcademicRecordDialog } from './AcademicDialogs'
import './Academics.css'

const academicTabs = [
  { id: 'years', label: 'Academic Years', addLabel: 'Add Academic Year', panelTitle: 'Academic Years' },
  { id: 'grades', label: 'Grades & Classes', addLabel: 'Add Grade', panelTitle: 'Grades & Classes' },
  { id: 'sections', label: 'Sections', addLabel: 'Add Section', panelTitle: 'Sections' },
  { id: 'subjects', label: 'Subjects', addLabel: 'Add Subject', panelTitle: 'Subjects' },
  { id: 'assignments', label: 'Class Teacher Assignments', addLabel: 'Assign Class Teacher', panelTitle: 'Class Teacher Assignments' },
]

const academicStatusStyles = {
  Active: 'active',
  Upcoming: 'upcoming',
  Completed: 'completed',
  Inactive: 'inactive',
}

const resourcePrefixes = {
  years: 'AY',
  grades: 'GR',
  sections: 'SEC',
  subjects: 'SUB',
  assignments: 'ASN',
}

const summaryDefinitions = [
  { key: 'academicYear', label: 'Academic Year', note: 'Current illustrative year', Icon: CalendarDays },
  { key: 'totalGrades', label: 'Total Grades', note: 'Numbered grade levels', Icon: GraduationCap },
  { key: 'totalSections', label: 'Total Sections', note: 'Across all grade levels', Icon: LayoutGrid },
  { key: 'totalSubjects', label: 'Total Subjects', note: 'Illustrative school-wide total', Icon: BookOpen },
]

const emptyFilters = { search: '', grade: 'all', academicYear: 'all', status: 'all' }

function formatDate(date) {
  if (!date) return '—'
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function statusClass(status) {
  return academicStatusStyles[status] ?? status.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function gradeLevelIsNumbered(grade) {
  return grade.gradeLevel !== 'Early Years'
}

function getSearchText(resource, record) {
  if (resource === 'years') return `${record.name} ${record.status}`
  if (resource === 'grades') {
    return `${record.gradeName} ${record.gradeLevel} ${record.classTeacher} ${record.academicYear}`
  }
  if (resource === 'sections') {
    return `${record.name} ${record.grade} ${record.classTeacher} ${record.academicYear}`
  }
  if (resource === 'subjects') {
    return `${record.name} ${record.code} ${record.grade} ${record.category} ${record.assignedTeacher} ${record.status}`
  }
  return `${record.teacherName} ${record.employeeId} ${record.grade} ${record.section} ${record.academicYear}`
}

function gradeForFilter(resource, record) {
  return resource === 'grades' ? record.gradeName : record.grade
}

function recordLabel(resource, record) {
  if (resource === 'years') return record.name
  if (resource === 'grades') return record.gradeName
  if (resource === 'sections') return `${record.grade} · Section ${record.name}`
  if (resource === 'subjects') return record.name
  return `${record.teacherName} · ${record.grade} ${record.section}`
}

function nextIdsFromData(data) {
  return Object.fromEntries(Object.entries(data).map(([resource, records]) => {
    const largest = records.reduce((max, record) => {
      const number = Number(record.id.replace(/\D/g, ''))
      return Math.max(max, number)
    }, 0)
    return [resource, largest + 1]
  }))
}

function setSingleActiveYear(years, nextYear) {
  const updatedYears = years.some((year) => year.id === nextYear.id)
    ? years.map((year) => year.id === nextYear.id ? nextYear : year)
    : [nextYear, ...years]
  return updatedYears.map((year) => {
    if (year.id === nextYear.id) return nextYear
    if (nextYear.status === 'Active' && year.status === 'Active') {
      return { ...year, status: 'Completed' }
    }
    return year
  })
}

function tableColumns(resource) {
  if (resource === 'years') {
    return ['Academic Year', 'Start Date', 'End Date', 'Status', 'Actions']
  }
  if (resource === 'grades') {
    return ['Grade Name', 'Grade Level', 'Number of Sections', 'Class Teacher', 'Total Students', 'Academic Year', 'Actions']
  }
  if (resource === 'sections') {
    return ['Section Name', 'Grade', 'Class Teacher', 'Student Capacity', 'Enrolled Students', 'Academic Year', 'Actions']
  }
  if (resource === 'subjects') {
    return ['Subject Name', 'Subject Code', 'Grade', 'Subject Category', 'Assigned Teacher', 'Status', 'Academic Year', 'Actions']
  }
  return ['Teacher Name', 'Employee ID', 'Assigned Grade', 'Assigned Section', 'Academic Year', 'Actions']
}

export function AcademicsPage() {
  const [data, setData] = useState(() => Object.fromEntries(
    Object.entries(initialAcademicData).map(([resource, records]) => [
      resource,
      records.map((record) => ({ ...record })),
    ]),
  ))
  const [nextIds, setNextIds] = useState(() => nextIdsFromData(initialAcademicData))
  const [summary, setSummary] = useState(initialAcademicSummary)
  const [activeTab, setActiveTab] = useState('years')
  const [filters, setFilters] = useState(emptyFilters)
  const [activeDialog, setActiveDialog] = useState(null)
  const [feedback, setFeedback] = useState('')

  const selectedTab = academicTabs.find((tab) => tab.id === activeTab)
  const tabRecords = data[activeTab]
  const showGradeFilter = activeTab !== 'years'
  const showYearFilter = activeTab !== 'years'
  const showStatusFilter = activeTab === 'years' || activeTab === 'subjects'

  const gradeOptions = [...new Set(data.grades.map((grade) => grade.gradeName))]
  const yearOptions = data.years.map((year) => year.name)
  const statusOptions = activeTab === 'years' ? academicYearStatuses : subjectStatuses

  const filteredRecords = useMemo(() => {
    const query = filters.search.trim().toLowerCase()
    return tabRecords.filter((record) => {
      const matchesSearch = !query || getSearchText(activeTab, record).toLowerCase().includes(query)
      const matchesGrade = !showGradeFilter
        || filters.grade === 'all'
        || gradeForFilter(activeTab, record) === filters.grade
      const matchesYear = !showYearFilter
        || filters.academicYear === 'all'
        || record.academicYear === filters.academicYear
      const matchesStatus = !showStatusFilter
        || filters.status === 'all'
        || record.status === filters.status
      return matchesSearch && matchesGrade && matchesYear && matchesStatus
    })
  }, [activeTab, filters, showGradeFilter, showStatusFilter, showYearFilter, tabRecords])

  const dialogRecord = activeDialog?.type === 'edit' || activeDialog?.type === 'delete'
    ? data[activeDialog.resource].find((record) => record.id === activeDialog.id)
    : null

  const currentAcademicYear = data.years.find((year) => year.status === 'Active')?.name ?? 'Not set'

  function chooseTab(tabId) {
    setActiveTab(tabId)
    setFilters(emptyFilters)
  }

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }))
  }

  function resetFilters() {
    setFilters(emptyFilters)
  }

  function saveRecord(resource, record, values) {
    const recordId = record?.id ?? `${resourcePrefixes[resource]}-${String(nextIds[resource]).padStart(3, '0')}`
    const savedRecord = resource === 'assignments'
      ? {
          ...values,
          id: recordId,
          teacherName: initialStaffRecords.find((teacher) => teacher.id === values.employeeId)?.name ?? '',
        }
      : { ...values, id: recordId }

    if (record) {
      setData((current) => {
        const updated = {
          ...current,
          [resource]: current[resource].map((item) => item.id === record.id ? savedRecord : item),
        }
          if (resource === 'years') {
            updated.years = setSingleActiveYear(current.years, savedRecord)
          }
          if (resource === 'years' && record.name !== savedRecord.name) {
          for (const relatedResource of ['grades', 'sections', 'subjects', 'assignments']) {
            updated[relatedResource] = current[relatedResource].map((item) => (
              item.academicYear === record.name ? { ...item, academicYear: savedRecord.name } : item
            ))
          }
        }
        if (resource === 'grades' && record.gradeName !== savedRecord.gradeName) {
          for (const relatedResource of ['sections', 'subjects', 'assignments']) {
            updated[relatedResource] = current[relatedResource].map((item) => (
              item.grade === record.gradeName ? { ...item, grade: savedRecord.gradeName } : item
            ))
          }
        }
        if (resource === 'sections' && record.name !== savedRecord.name) {
          updated.assignments = current.assignments.map((item) => (
            item.grade === record.grade
            && item.section === record.name
            && item.academicYear === record.academicYear
              ? { ...item, section: savedRecord.name }
              : item
          ))
        }
        return updated
      })
      setFeedback(`${recordLabel(resource, savedRecord)} was updated in this demo session.`)
    } else {
      setData((current) => ({
        ...current,
        [resource]: resource === 'years'
          ? setSingleActiveYear(current.years, savedRecord)
          : [savedRecord, ...current[resource]],
      }))
      setNextIds((current) => ({ ...current, [resource]: current[resource] + 1 }))
      if (resource === 'grades' && values.gradeLevel !== 'Early Years') {
        setSummary((current) => ({ ...current, totalGrades: current.totalGrades + 1 }))
      }
      if (resource === 'sections') setSummary((current) => ({ ...current, totalSections: current.totalSections + 1 }))
      if (resource === 'subjects') setSummary((current) => ({ ...current, totalSubjects: current.totalSubjects + 1 }))
      setFeedback(`${recordLabel(resource, savedRecord)} was added to this demo session.`)
    }
    setActiveDialog(null)
  }

  function changeYearStatus(id, status) {
    const year = data.years.find((record) => record.id === id)
    if (!year || year.status === status) return
    setData((current) => ({
      ...current,
      years: setSingleActiveYear(current.years, { ...year, status }),
    }))
    setFeedback(`${year.name} is now marked ${status}.`)
  }

  function deleteRecord() {
    if (!dialogRecord) return
    const { resource } = activeDialog
    const { id } = dialogRecord
    setData((current) => {
      const updated = {
        ...current,
        [resource]: current[resource].filter((record) => record.id !== id),
      }
      if (resource === 'years') {
        updated.grades = current.grades.filter((record) => record.academicYear !== dialogRecord.name)
        updated.sections = current.sections.filter((record) => record.academicYear !== dialogRecord.name)
        updated.subjects = current.subjects.filter((record) => record.academicYear !== dialogRecord.name)
        updated.assignments = current.assignments.filter((record) => record.academicYear !== dialogRecord.name)
      } else if (resource === 'grades') {
        updated.sections = current.sections.filter((record) => record.grade !== dialogRecord.gradeName)
        updated.subjects = current.subjects.filter((record) => record.grade !== dialogRecord.gradeName)
        updated.assignments = current.assignments.filter((record) => record.grade !== dialogRecord.gradeName)
      } else if (resource === 'sections') {
        updated.assignments = current.assignments.filter((record) => !(
          record.grade === dialogRecord.grade
          && record.section === dialogRecord.name
          && record.academicYear === dialogRecord.academicYear
        ))
      }
      return updated
    })

    const removedGradeCount = resource === 'grades'
      ? Number(gradeLevelIsNumbered(dialogRecord))
      : resource === 'years'
        ? data.grades.filter((grade) => grade.academicYear === dialogRecord.name && gradeLevelIsNumbered(grade)).length
        : 0
    const removedSectionCount = resource === 'sections'
      ? 1
      : resource === 'grades'
        ? data.sections.filter((section) => section.grade === dialogRecord.gradeName).length
        : resource === 'years'
          ? data.sections.filter((section) => section.academicYear === dialogRecord.name).length
          : 0
    const removedSubjectCount = resource === 'subjects'
      ? 1
      : resource === 'grades'
        ? data.subjects.filter((subject) => subject.grade === dialogRecord.gradeName).length
        : resource === 'years'
          ? data.subjects.filter((subject) => subject.academicYear === dialogRecord.name).length
          : 0

    setSummary((current) => ({
      ...current,
      totalGrades: Math.max(0, current.totalGrades - removedGradeCount),
      totalSections: Math.max(0, current.totalSections - removedSectionCount),
      totalSubjects: Math.max(0, current.totalSubjects - removedSubjectCount),
    }))
    setFeedback(`${recordLabel(resource, dialogRecord)} and any linked records were deleted from this demo session.`)
    setActiveDialog(null)
  }

  const deletionDescription = dialogRecord
    ? `Delete ${recordLabel(activeDialog.resource, dialogRecord)}?${activeDialog.resource === 'years' || activeDialog.resource === 'grades' ? ' Related records will also be removed.' : ''}`
    : ''

  function renderActions(record) {
    return (
      <div className="acad-row-actions">
        <button type="button" onClick={() => setActiveDialog({ type: 'edit', resource: activeTab, id: record.id })} aria-label={`Edit ${recordLabel(activeTab, record)}`} title="Edit">
          <Pencil size={14} /><span>Edit</span>
        </button>
        <button type="button" onClick={() => setActiveDialog({ type: 'delete', resource: activeTab, id: record.id })} aria-label={`Delete ${recordLabel(activeTab, record)}`} title="Delete">
          <Trash2 size={14} /><span>Delete</span>
        </button>
      </div>
    )
  }

  function renderRow(record) {
    if (activeTab === 'years') {
      return (
        <>
          <td>{record.name}</td>
          <td>{formatDate(record.startDate)}</td>
          <td>{formatDate(record.endDate)}</td>
          <td>
            <select className="acad-status-select" aria-label={`Change status for ${record.name}`} value={record.status} onChange={(event) => changeYearStatus(record.id, event.target.value)}>
              {academicYearStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </td>
          <td>{renderActions(record)}</td>
        </>
      )
    }
    if (activeTab === 'grades') {
      return (
        <>
          <td>{record.gradeName}</td>
          <td>{record.gradeLevel}</td>
          <td>{record.numberSections}</td>
          <td>{record.classTeacher}</td>
          <td>{record.totalStudents}</td>
          <td>{record.academicYear}</td>
          <td>{renderActions(record)}</td>
        </>
      )
    }
    if (activeTab === 'sections') {
      return (
        <>
          <td>{record.name}</td>
          <td>{record.grade}</td>
          <td>{record.classTeacher}</td>
          <td>{record.studentCapacity}</td>
          <td>{record.enrolledStudents}</td>
          <td>{record.academicYear}</td>
          <td>{renderActions(record)}</td>
        </>
      )
    }
    if (activeTab === 'subjects') {
      return (
        <>
          <td>{record.name}</td>
          <td>{record.code}</td>
          <td>{record.grade}</td>
          <td>{record.category}</td>
          <td>{record.assignedTeacher}</td>
          <td><span className={`admin-status admin-status--${statusClass(record.status)}`}>{record.status}</span></td>
          <td>{record.academicYear}</td>
          <td>{renderActions(record)}</td>
        </>
      )
    }
    return (
      <>
        <td>{record.teacherName}</td>
        <td>{record.employeeId}</td>
        <td>{record.grade}</td>
        <td>{record.section}</td>
        <td>{record.academicYear}</td>
        <td>{renderActions(record)}</td>
      </>
    )
  }

  return (
    <>
      <PageHeading
        eyebrow="School administration"
        title="Academics Management"
        description="Organize academic years, grade levels, sections, subjects and class teacher assignments."
      />

      <div className="admin-demo-notice acad-demo-notice">
        <span>Illustrative demo data</span>
        <p>Summary totals represent the full example school; the tables contain representative records. Changes are kept in page state only.</p>
      </div>

      <div className="admin-metrics-grid acad-summary-grid">
        {summaryDefinitions.map((metric) => (
          <MetricCard
            key={metric.key}
            label={metric.label}
            value={(metric.key === 'academicYear' ? currentAcademicYear : summary[metric.key]).toLocaleString()}
            note={metric.note}
            Icon={metric.Icon}
          />
        ))}
      </div>

      {feedback && (
        <div className="acad-feedback" role="status">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} aria-label="Dismiss update message">Dismiss</button>
        </div>
      )}

      <Panel className="acad-management-panel">
        <div className="acad-tabs" role="tablist" aria-label="Academic management sections">
          {academicTabs.map((tab) => (
            <button
              key={tab.id}
              id={`academic-tab-${tab.id}`}
              className={`acad-tab${activeTab === tab.id ? ' is-active' : ''}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls="academic-records-panel"
              onClick={() => chooseTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <section
          id="academic-records-panel"
          className="acad-tab-panel"
          role="tabpanel"
          aria-labelledby={`academic-tab-${activeTab}`}
        >
          <div className="acad-panel-heading">
            <div>
              <h3>{selectedTab.panelTitle}</h3>
              <p>Showing {filteredRecords.length} of {tabRecords.length} illustrative records</p>
            </div>
            <button className="acad-button acad-button--primary" type="button" onClick={() => setActiveDialog({ type: 'new', resource: activeTab })}>
              <Plus size={15} /> {selectedTab.addLabel}
            </button>
          </div>

          <div className="acad-toolbar" aria-label="Academic record filters">
            <label className="acad-search" htmlFor="academic-search">
              <Search size={16} aria-hidden="true" />
              <input
                id="academic-search"
                type="search"
                value={filters.search}
                onChange={(event) => updateFilter('search', event.target.value)}
                placeholder={`Search ${selectedTab.panelTitle.toLowerCase()}`}
              />
            </label>
            {showGradeFilter && (
              <label className="acad-filter">
                <span>Grade</span>
                <select aria-label="Filter by grade" value={filters.grade} onChange={(event) => updateFilter('grade', event.target.value)}>
                  <option value="all">All grades</option>
                  {gradeOptions.map((grade) => <option key={grade}>{grade}</option>)}
                </select>
              </label>
            )}
            {showYearFilter && (
              <label className="acad-filter">
                <span>Academic year</span>
                <select aria-label="Filter by academic year" value={filters.academicYear} onChange={(event) => updateFilter('academicYear', event.target.value)}>
                  <option value="all">All years</option>
                  {yearOptions.map((year) => <option key={year}>{year}</option>)}
                </select>
              </label>
            )}
            {showStatusFilter && (
              <label className="acad-filter">
                <span>Status</span>
                <select aria-label="Filter by status" value={filters.status} onChange={(event) => updateFilter('status', event.target.value)}>
                  <option value="all">All statuses</option>
                  {statusOptions.map((status) => <option key={status}>{status}</option>)}
                </select>
              </label>
            )}
            <button className="acad-button acad-button--quiet acad-reset-button" type="button" onClick={resetFilters}>
              <FilterX size={15} /> Reset filters
            </button>
          </div>

          <div className="admin-table-wrap acad-table-wrap">
            <table className="admin-table acad-table" aria-label={selectedTab.panelTitle}>
              <thead>
                <tr>{tableColumns(activeTab).map((column) => <th key={column} scope="col">{column}</th>)}</tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => <tr key={record.id}>{renderRow(record)}</tr>)}
                {filteredRecords.length === 0 && (
                  <tr>
                    <td className="acad-empty-state" colSpan={tableColumns(activeTab).length}>
                      No records match these filters. Adjust your search or reset the filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </Panel>

      {(activeDialog?.type === 'new' || activeDialog?.type === 'edit') && (
        <AcademicRecordDialog
          key={`${activeDialog.resource}-${activeDialog.id ?? 'new'}`}
          resource={activeDialog.resource}
          record={dialogRecord}
          data={data}
          onClose={() => setActiveDialog(null)}
          onSave={saveRecord}
        />
      )}
      {activeDialog?.type === 'delete' && dialogRecord && (
        <AcademicDeleteDialog
          title={recordLabel(activeDialog.resource, dialogRecord)}
          description={deletionDescription}
          onCancel={() => setActiveDialog(null)}
          onConfirm={deleteRecord}
        />
      )}
    </>
  )
}
