import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  FilterX,
  Pencil,
  Plus,
  Search,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import {
  admissionStatuses,
  applicationGrades,
  initialAdmissionApplications,
  initialAdmissionSummary,
} from '../../data/admissionsData'
import { ApplicationDetailsDialog, ApplicationFormDialog } from './AdmissionsDialogs'
import './Admissions.css'

const summaryCards = [
  { key: 'total', label: 'Total Applications', note: 'Full illustrative pipeline', Icon: Users },
  { key: 'new', label: 'New Applications', note: 'Awaiting initial review', Icon: UserPlus },
  { key: 'underReview', label: 'Under Review', note: 'Includes scheduled assessments', Icon: Clock3 },
  { key: 'approved', label: 'Approved', note: 'Illustrative decisions', Icon: CheckCircle2 },
  { key: 'rejected', label: 'Rejected', note: 'Illustrative decisions', Icon: XCircle },
]

function summaryBucket(status) {
  if (status === 'New') return 'new'
  if (status === 'Under Review' || status === 'Assessment Scheduled') return 'underReview'
  if (status === 'Approved') return 'approved'
  if (status === 'Rejected') return 'rejected'
  return null
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function statusClass(status) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function AdmissionsPage() {
  const [applications, setApplications] = useState(() => initialAdmissionApplications.map((application) => ({
    ...application,
    documents: application.documents.map((document) => ({ ...document })),
    notes: application.notes.map((note) => ({ ...note })),
  })))
  const [summary, setSummary] = useState(initialAdmissionSummary)
  const [search, setSearch] = useState('')
  const [gradeFilter, setGradeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateOrder, setDateOrder] = useState('newest')
  const [formMode, setFormMode] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const [feedback, setFeedback] = useState('')

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase()
    return applications
      .filter((application) => {
        const matchesSearch = !query
          || application.studentName.toLowerCase().includes(query)
          || application.id.toLowerCase().includes(query)
        const matchesGrade = gradeFilter === 'all' || application.grade === gradeFilter
        const matchesStatus = statusFilter === 'all' || application.status === statusFilter
        return matchesSearch && matchesGrade && matchesStatus
      })
      .sort((first, second) => {
        const difference = new Date(first.applicationDate) - new Date(second.applicationDate)
        return dateOrder === 'newest' ? -difference : difference
      })
  }, [applications, dateOrder, gradeFilter, search, statusFilter])

  const selectedApplication = applications.find((application) => application.id === selectedId)
  const editingApplication = formMode?.type === 'edit'
    ? applications.find((application) => application.id === formMode.id)
    : null

  function resetFilters() {
    setSearch('')
    setGradeFilter('all')
    setStatusFilter('all')
    setDateOrder('newest')
  }

  function saveApplication(values) {
    if (formMode?.type === 'edit' && editingApplication) {
      setApplications((current) => current.map((application) => (
        application.id === editingApplication.id
          ? { ...application, ...values }
          : application
      )))
      setFeedback(`${values.studentName}’s application details were updated in this session.`)
    } else {
      const nextId = applications.reduce((highest, application) => {
        const number = Number(application.id.replace(/\D/g, ''))
        return Math.max(highest, number)
      }, 0) + 1
      const application = {
        ...values,
        id: `ADM-${nextId}`,
        applicationDate: new Date().toISOString().slice(0, 10),
        status: 'New',
        documents: [
          { name: 'Proof of age', status: 'Pending' },
          { name: 'Previous school report', status: 'Pending' },
          { name: 'Address proof', status: 'Pending' },
        ],
        notes: [],
      }
      setApplications((current) => [application, ...current])
      setSummary((current) => ({ ...current, total: current.total + 1, new: current.new + 1 }))
      setFeedback(`${values.studentName}’s application was added to the illustrative list.`)
    }
    setFormMode(null)
  }

  function changeApplicationStatus(id, nextStatus) {
    const currentApplication = applications.find((application) => application.id === id)
    if (!currentApplication || currentApplication.status === nextStatus) return

    const previousBucket = summaryBucket(currentApplication.status)
    const nextBucket = summaryBucket(nextStatus)
    setApplications((current) => current.map((application) => (
      application.id === id ? { ...application, status: nextStatus } : application
    )))
    if (previousBucket && nextBucket && previousBucket !== nextBucket) {
      setSummary((current) => ({
        ...current,
        [previousBucket]: Math.max(0, current[previousBucket] - 1),
        [nextBucket]: current[nextBucket] + 1,
      }))
    }
    setFeedback(`Application ${id} is now marked ${nextStatus}.`)
  }

  function addInternalNote(id, text) {
    const note = {
      id: `NOTE-${Date.now()}`,
      author: 'School admin',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      text,
    }
    setApplications((current) => current.map((application) => (
      application.id === id ? { ...application, notes: [...application.notes, note] } : application
    )))
    setFeedback('Internal note added to this application for the current session.')
  }

  function editApplication(application) {
    setSelectedId(null)
    setFormMode({ type: 'edit', id: application.id })
  }

  return (
    <>
      <PageHeading
        eyebrow="School administration"
        title="Admissions Management"
        description="Review applications, follow up with families and manage each applicant’s progress."
        action={(
          <button className="adm-button adm-button--primary" type="button" onClick={() => setFormMode({ type: 'new' })}>
            <Plus size={16} /> New Application
          </button>
        )}
      />

      <div className="admin-demo-notice adm-demo-notice">
        <span>Illustrative demo data</span>
        <p>Summary figures represent the full sample pipeline. The table shows a manageable set of sample applications; changes remain in page state only.</p>
      </div>

      <div className="adm-summary-grid">
        {summaryCards.map((card) => (
          <MetricCard
            key={card.key}
            label={card.label}
            value={summary[card.key].toLocaleString()}
            note={card.note}
            Icon={card.Icon}
          />
        ))}
      </div>

      {feedback && (
        <div className="adm-feedback" role="status">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} aria-label="Dismiss update message">Dismiss</button>
        </div>
      )}

      <Panel
        className="adm-applications-panel"
        title="Applications"
        description={`Showing ${filteredApplications.length} of ${applications.length} sample applications`}
      >
        <div className="adm-toolbar" aria-label="Application filters">
          <label className="adm-search" htmlFor="admissions-search">
            <Search size={16} aria-hidden="true" />
            <input
              id="admissions-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search student or application ID"
            />
          </label>
          <label className="adm-select-control">
            <span>Grade</span>
            <select value={gradeFilter} onChange={(event) => setGradeFilter(event.target.value)} aria-label="Filter by grade">
              <option value="all">All grades</option>
              {applicationGrades
                .filter((grade) => applications.some((application) => application.grade === grade))
                .map((grade) => <option key={grade}>{grade}</option>)}
            </select>
          </label>
          <label className="adm-select-control">
            <span>Status</span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by application status">
              <option value="all">All statuses</option>
              {admissionStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
          <label className="adm-select-control adm-select-control--sort">
            <span>Application date</span>
            <select value={dateOrder} onChange={(event) => setDateOrder(event.target.value)} aria-label="Sort by application date">
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
          <button className="adm-button adm-button--quiet adm-reset-button" type="button" onClick={resetFilters}>
            <FilterX size={15} /> Reset filters
          </button>
        </div>

        <div className="admin-table-wrap adm-table-wrap">
          <table className="admin-table adm-table" aria-label="Admissions applications">
            <thead>
              <tr>
                <th scope="col">Application ID</th>
                <th scope="col">Student Name</th>
                <th scope="col">Parent / Guardian</th>
                <th scope="col">Applying Grade</th>
                <th scope="col">Application Date</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Application Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.map((application) => (
                <tr key={application.id}>
                  <td>{application.id}</td>
                  <td>
                    <button className="adm-student-link" type="button" onClick={() => setSelectedId(application.id)}>
                      {application.studentName}
                    </button>
                  </td>
                  <td>{application.parentName}</td>
                  <td>{application.grade}</td>
                  <td>{formatDate(application.applicationDate)}</td>
                  <td><a className="adm-table-link" href={`mailto:${application.email}`}>{application.email}</a></td>
                  <td>{application.phone}</td>
                  <td><span className={`admin-status admin-status--${statusClass(application.status)}`}>{application.status}</span></td>
                  <td>
                    <div className="adm-row-actions">
                      <button type="button" onClick={() => setSelectedId(application.id)} aria-label={`View Application ${application.id}`} title="View Application">
                        <Eye size={15} /><span>View</span>
                      </button>
                      <button type="button" onClick={() => setFormMode({ type: 'edit', id: application.id })} aria-label={`Edit Application ${application.id}`} title="Edit Application">
                        <Pencil size={14} /><span>Edit</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredApplications.length === 0 && (
                <tr>
                  <td className="adm-empty-state" colSpan={9}>
                    <FileText size={20} />
                    <strong>No applications match these filters.</strong>
                    <span>Adjust your search or reset the filters to see the sample records.</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      {formMode && (
        <ApplicationFormDialog
          key={formMode.type === 'edit' ? formMode.id : 'new-application'}
          application={editingApplication}
          onClose={() => setFormMode(null)}
          onSave={saveApplication}
        />
      )}
      {selectedApplication && (
        <ApplicationDetailsDialog
          application={selectedApplication}
          onClose={() => setSelectedId(null)}
          onEdit={editApplication}
          onStatusChange={changeApplicationStatus}
          onAddNote={addInternalNote}
        />
      )}
    </>
  )
}
