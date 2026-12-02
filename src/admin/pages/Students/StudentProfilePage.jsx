import { useState } from 'react'
import { ArrowLeft, FileText } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import { studentRecords } from '../../data/studentsData'
import './Students.css'

const profileTabs = [
  { id: 'personal', label: 'Personal Information' },
  { id: 'parent', label: 'Parent Information' },
  { id: 'academic', label: 'Academic Information' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'documents', label: 'Documents' },
]

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function formatDate(date) {
  if (!date || date === '—') return date || 'Not provided'
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function StudentInfoList({ fields }) {
  return (
    <dl className="stu-info-list">
      {fields.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value || 'Not provided'}</dd>
        </div>
      ))}
    </dl>
  )
}

function TabContent({ tab, student }) {
  if (tab === 'personal') {
    return (
      <div className="stu-profile-personal">
        <div className="stu-profile-photo">
          <span className="stu-avatar stu-avatar--profile">{initials(student.name)}</span>
          <strong>Profile Photo</strong>
          <small>Demo avatar · no photo file stored</small>
        </div>
        <StudentInfoList fields={[
          ['Student ID', student.id],
          ['Full Name', student.name],
          ['Date of Birth', formatDate(student.dateOfBirth)],
          ['Gender', student.gender],
          ['Address', student.address],
        ]} />
      </div>
    )
  }

  if (tab === 'parent') {
    return (
      <StudentInfoList fields={[
        ['Parent / Guardian Name', student.parentName],
        ['Relationship', student.relationship],
        ['Email', <a href={`mailto:${student.email}`} key={student.email}>{student.email}</a>],
        ['Phone Number', <a href={`tel:${student.phone}`} key={student.phone}>{student.phone}</a>],
        ['Address', student.address],
      ]} />
    )
  }

  if (tab === 'academic') {
    return (
      <StudentInfoList fields={[
        ['Grade', student.grade],
        ['Section', student.section],
        ['Academic Year', student.academicYear],
        ['Class Teacher', student.classTeacher],
        ['Enrollment Date', formatDate(student.enrollmentDate)],
        ['Student Status', <span className={`admin-status admin-status--${student.status.toLowerCase()}`} key={student.status}>{student.status}</span>],
      ]} />
    )
  }

  if (tab === 'attendance') {
    return (
      <div className="stu-attendance-details">
        <div className="stu-attendance-stats">
          <article>
            <span>Attendance</span>
            <strong>{student.attendance.percentage}%</strong>
          </article>
          <article>
            <span>Present Days</span>
            <strong>{student.attendance.presentDays}</strong>
          </article>
          <article>
            <span>Absent Days</span>
            <strong>{student.attendance.absentDays}</strong>
          </article>
        </div>
        <div className="stu-attendance-recent">
          <h3>Recent Attendance Summary <small>Illustrative records</small></h3>
          <ul>
            {student.attendance.recent.map((item) => (
              <li key={`${item.date}-${item.status}`}>
                <span>{item.date}</span>
                <span className={`stu-attendance-status stu-attendance-status--${item.status.toLowerCase()}`}>{item.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  return (
    <div className="stu-document-list">
      <p>Illustrative document records only. No student files are stored in this frontend demo.</p>
      {student.documents.map((document) => (
        <article className="stu-document-row" key={document.name}>
          <span className="stu-document-icon"><FileText size={18} /></span>
          <div>
            <strong>{document.name}</strong>
            <small>{document.date === '—' ? 'No file date recorded' : `Recorded ${document.date}`}</small>
          </div>
          <span className={`stu-document-status${document.status === 'Pending' ? ' is-pending' : ''}`}>{document.status}</span>
        </article>
      ))}
    </div>
  )
}

export function StudentProfilePage() {
  const { studentId } = useParams()
  const student = studentRecords.find((record) => record.id === studentId)
  const [activeTab, setActiveTab] = useState('personal')

  if (!student) return <Navigate to="/admin/students" replace />

  return (
    <>
      <PageHeading
        eyebrow="Student records"
        title="Student Profile"
        description="Review personal, family, academic and attendance information."
        action={(
          <Link className="stu-back-link" to="/admin/students">
            <ArrowLeft size={15} /> Back to Students
          </Link>
        )}
      />

      <section className="stu-profile-summary" aria-label={`${student.name} student summary`}>
        <span className="stu-avatar stu-avatar--summary">{initials(student.name)}</span>
        <div className="stu-profile-summary__identity">
          <h2>{student.name}</h2>
          <p>{student.id} <span aria-hidden="true">·</span> {student.grade} <span aria-hidden="true">·</span> Section {student.section}</p>
        </div>
        <span className={`admin-status admin-status--${student.status.toLowerCase()}`}>{student.status}</span>
      </section>

      <Panel className="stu-profile-panel">
        <div className="stu-tabs" role="tablist" aria-label="Student profile sections">
          {profileTabs.map((tab) => (
            <button
              key={tab.id}
              id={`student-tab-${tab.id}`}
              className={`stu-tab${activeTab === tab.id ? ' is-active' : ''}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls="student-tab-panel"
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <section
          id="student-tab-panel"
          className="stu-tab-panel"
          role="tabpanel"
          aria-labelledby={`student-tab-${activeTab}`}
          tabIndex={0}
        >
          <TabContent tab={activeTab} student={student} />
        </section>
      </Panel>
    </>
  )
}
