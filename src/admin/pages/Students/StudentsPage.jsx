import { useMemo, useState } from 'react'
import { FilterX, Search, UserCheck, UserMinus, UserPlus, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import { studentRecords, studentStatuses, studentSummary } from '../../data/studentsData'
import './Students.css'

const summaryIcons = [Users, UserCheck, UserPlus, UserMinus]

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function statusClass(status) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function gradeSortValue(grade) {
  if (grade === 'Early Years') return 0
  return Number(grade.replace(/\D/g, '')) || 0
}

export function StudentsPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [gradeFilter, setGradeFilter] = useState('all')
  const [sectionFilter, setSectionFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('name-asc')

  const grades = [...new Set(studentRecords.map((student) => student.grade))]
    .sort((first, second) => gradeSortValue(first) - gradeSortValue(second))
  const sections = [...new Set(studentRecords.map((student) => student.section))].sort()

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase()
    return studentRecords
      .filter((student) => {
        const matchesSearch = !query
          || student.name.toLowerCase().includes(query)
          || student.id.toLowerCase().includes(query)
        const matchesGrade = gradeFilter === 'all' || student.grade === gradeFilter
        const matchesSection = sectionFilter === 'all' || student.section === sectionFilter
        const matchesStatus = statusFilter === 'all' || student.status === statusFilter
        return matchesSearch && matchesGrade && matchesSection && matchesStatus
      })
      .sort((first, second) => {
        if (sortOrder === 'name-desc') return second.name.localeCompare(first.name)
        if (sortOrder === 'enrollment-newest') return second.enrollmentDate.localeCompare(first.enrollmentDate)
        if (sortOrder === 'enrollment-oldest') return first.enrollmentDate.localeCompare(second.enrollmentDate)
        return first.name.localeCompare(second.name)
      })
  }, [gradeFilter, search, sectionFilter, sortOrder, statusFilter])

  function resetFilters() {
    setSearch('')
    setGradeFilter('all')
    setSectionFilter('all')
    setStatusFilter('all')
    setSortOrder('name-asc')
  }

  function openProfile(studentId) {
    navigate(`/admin/students/${studentId}`)
  }

  return (
    <>
      <PageHeading
        eyebrow="School administration"
        title="Student Management"
        description="Browse student records, confirm class placements and review individual profiles."
      />

      <div className="admin-demo-notice stu-demo-notice">
        <span>Illustrative demo data</span>
        <p>Summary figures represent the school-wide example; the directory contains sample student records only.</p>
      </div>

      <div className="admin-metrics-grid stu-summary-grid">
        {studentSummary.map((metric, index) => {
          const Icon = summaryIcons[index]
          return <MetricCard key={metric.label} {...metric} Icon={Icon} />
        })}
      </div>

      <Panel
        className="stu-directory-panel"
        title="Student Directory"
        description={`Showing ${filteredStudents.length} of ${studentRecords.length} sample records`}
      >
        <div className="stu-toolbar" aria-label="Student filters">
          <label className="stu-search" htmlFor="students-search">
            <Search size={16} aria-hidden="true" />
            <input
              id="students-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search student name or ID"
            />
          </label>
          <label className="stu-filter">
            <span>Grade</span>
            <select aria-label="Filter by grade" value={gradeFilter} onChange={(event) => setGradeFilter(event.target.value)}>
              <option value="all">All grades</option>
              {grades.map((grade) => <option key={grade}>{grade}</option>)}
            </select>
          </label>
          <label className="stu-filter">
            <span>Section</span>
            <select aria-label="Filter by section" value={sectionFilter} onChange={(event) => setSectionFilter(event.target.value)}>
              <option value="all">All sections</option>
              {sections.map((section) => <option key={section}>{section}</option>)}
            </select>
          </label>
          <label className="stu-filter">
            <span>Student status</span>
            <select aria-label="Filter by student status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="all">All statuses</option>
              {studentStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
          <label className="stu-filter stu-filter--sort">
            <span>Sort by</span>
            <select aria-label="Sort student records" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
              <option value="name-asc">Student name · A–Z</option>
              <option value="name-desc">Student name · Z–A</option>
              <option value="enrollment-newest">Enrollment · newest</option>
              <option value="enrollment-oldest">Enrollment · oldest</option>
            </select>
          </label>
          <button className="stu-reset-button" type="button" onClick={resetFilters}>
            <FilterX size={15} /> Reset filters
          </button>
        </div>

        <div className="admin-table-wrap stu-table-wrap">
          <table className="admin-table stu-table" aria-label="Student records">
            <thead>
              <tr>
                <th scope="col">Student ID</th>
                <th scope="col">Student Name</th>
                <th scope="col">Profile Photo / Avatar</th>
                <th scope="col">Grade</th>
                <th scope="col">Section</th>
                <th scope="col">Gender</th>
                <th scope="col">Date of Birth</th>
                <th scope="col">Parent / Guardian</th>
                <th scope="col">Contact Number</th>
                <th scope="col">Enrollment Date</th>
                <th scope="col">Student Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>
                    <button className="stu-name-link" type="button" onClick={() => openProfile(student.id)}>
                      {student.name}
                    </button>
                  </td>
                  <td>
                    <span className="stu-avatar stu-avatar--table" aria-label={`${student.name} avatar`}>
                      {initials(student.name)}
                    </span>
                  </td>
                  <td>{student.grade}</td>
                  <td>{student.section}</td>
                  <td>{student.gender}</td>
                  <td>{formatDate(student.dateOfBirth)}</td>
                  <td>{student.parentName}</td>
                  <td>{student.phone}</td>
                  <td>{formatDate(student.enrollmentDate)}</td>
                  <td><span className={`admin-status admin-status--${statusClass(student.status)}`}>{student.status}</span></td>
                  <td>
                    <button className="stu-view-button" type="button" onClick={() => openProfile(student.id)}>
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td className="stu-empty-state" colSpan={12}>
                    No students match these filters. Adjust your search or reset the filters to see the sample records.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  )
}
