import { useMemo, useState } from 'react'
import {
  CalendarDays,
  Check,
  Clock3,
  Download,
  FileDown,
  FilterX,
  Search,
  UsersRound,
} from 'lucide-react'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import {
  attendanceAcademicYears,
  attendanceOverview,
  attendanceStatuses,
  attendanceToday,
  gradeAttendanceSummary,
  initialDailyAttendance,
  monthlyAttendanceTrend,
  studentAttendanceHistory,
} from '../../data/attendanceData'
import { studentRecords } from '../../data/studentsData'
import { AttendanceDetailsDialog } from './AttendanceDetailsDialog'
import './Attendance.css'

const summaryCards = [
  { key: 'totalStudents', label: 'Total Students', note: 'Illustrative school roll', Icon: UsersRound },
  { key: 'present', label: 'Present Today', note: 'Illustrative daily count', Icon: Check },
  { key: 'absent', label: 'Absent Today', note: 'Illustrative daily count', Icon: CalendarDays },
  { key: 'late', label: 'Late Arrivals', note: 'Illustrative daily count', Icon: Clock3 },
]

const dateToday = attendanceToday

function copyRecords(records) {
  return records.map((record) => ({ ...record }))
}

function createDefaultRecords(date) {
  return initialDailyAttendance.map((record) => ({
    ...record,
    date,
    status: 'Present',
    arrivalTime: '08:00',
    remarks: '',
  }))
}

function formatDate(date, options = { year: 'numeric', month: 'short', day: 'numeric' }) {
  if (!date) return '—'
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', options)
}

function statusClass(status) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function csvCell(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`
}

function downloadCsv(records, date) {
  const headers = ['Date', 'Student ID', 'Student Name', 'Grade', 'Section', 'Academic Year', 'Attendance Status', 'Arrival Time', 'Remarks']
  const rows = records.map((record) => [
    date,
    record.studentId,
    record.studentName,
    record.grade,
    record.section,
    record.academicYear,
    record.status,
    record.arrivalTime,
    record.remarks,
  ])
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const objectUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = objectUrl
  link.download = `attendance-${date}-filtered.csv`
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
}

function MonthlyTrendChart() {
  return (
    <div className="att-trend-chart" role="img" aria-label="Monthly attendance rates from January to December, ranging from 90 to 95 percent.">
      {monthlyAttendanceTrend.map((item) => (
        <div className="att-trend-chart__item" key={item.month} title={`${item.month}: ${item.attendance}%`}>
          <strong>{item.attendance}%</strong>
          <div className="att-trend-chart__track">
            <i style={{ height: `${Math.max(14, (item.attendance - 80) * 5)}%` }} />
          </div>
          <span>{item.month}</span>
        </div>
      ))}
    </div>
  )
}

function GradeAttendanceChart() {
  return (
    <div className="att-grade-chart" role="img" aria-label="Grade-wise attendance rates, ranging from 92 to 96 percent.">
      {gradeAttendanceSummary.map((item) => (
        <div className="att-grade-chart__row" key={item.grade}>
          <span>{item.grade}</span>
          <div className="att-grade-chart__track"><i style={{ width: `${item.attendance}%` }} /></div>
          <strong>{item.attendance}%</strong>
        </div>
      ))}
    </div>
  )
}

export function AttendancePage() {
  const [activeTab, setActiveTab] = useState('daily')
  const [selectedDate, setSelectedDate] = useState(dateToday)
  const [selectedAcademicYear, setSelectedAcademicYear] = useState('2026–2027')
  const [gradeFilter, setGradeFilter] = useState('all')
  const [sectionFilter, setSectionFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [historySearch, setHistorySearch] = useState('')
  const [savedRecordsByDate, setSavedRecordsByDate] = useState(() => ({
    [dateToday]: copyRecords(initialDailyAttendance),
  }))
  const [draftRecords, setDraftRecords] = useState(() => copyRecords(initialDailyAttendance))
  const [selectedStudentId, setSelectedStudentId] = useState('')
  const [feedback, setFeedback] = useState('')

  const gradeOptions = useMemo(
    () => [...new Set(studentRecords.map((student) => student.grade))].sort((a, b) => a.localeCompare(b)),
    [],
  )
  const sectionOptions = useMemo(() => {
    const records = gradeFilter === 'all'
      ? studentRecords
      : studentRecords.filter((student) => student.grade === gradeFilter)
    return [...new Set(records.map((student) => student.section))].sort()
  }, [gradeFilter])

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase()
    return draftRecords.filter((record) => {
      const matchesSearch = !query
        || record.studentName.toLowerCase().includes(query)
        || record.studentId.toLowerCase().includes(query)
      return matchesSearch
        && (selectedAcademicYear === 'all' || record.academicYear === selectedAcademicYear)
        && (gradeFilter === 'all' || record.grade === gradeFilter)
        && (sectionFilter === 'all' || record.section === sectionFilter)
        && (statusFilter === 'all' || record.status === statusFilter)
    })
  }, [draftRecords, gradeFilter, search, sectionFilter, selectedAcademicYear, statusFilter])

  const historyRows = useMemo(() => studentAttendanceHistory.filter((item) => (
    !historySearch
    || item.studentName.toLowerCase().includes(historySearch.trim().toLowerCase())
    || item.studentId.toLowerCase().includes(historySearch.trim().toLowerCase())
  )), [historySearch])

  const selectedAttendance = draftRecords.find((record) => record.studentId === selectedStudentId)
  const selectedStudent = studentRecords.find((student) => student.id === selectedStudentId)
  const selectedHistory = studentAttendanceHistory.find((item) => item.studentId === selectedStudentId)
  const currentSavedRecords = savedRecordsByDate[selectedDate]
    ?? createDefaultRecords(selectedDate)
  const hasUnsavedChanges = JSON.stringify(draftRecords) !== JSON.stringify(currentSavedRecords)

  function recordsForDate(date) {
    const records = savedRecordsByDate[date] ?? createDefaultRecords(date)
    return copyRecords(records)
  }

  function updateDate(date) {
    setSelectedDate(date)
    setDraftRecords(recordsForDate(date))
    setFeedback('')
  }

  function updateField(studentId, field, value) {
    setDraftRecords((records) => records.map((record) => (
      record.studentId === studentId ? { ...record, [field]: value } : record
    )))
    setFeedback('')
  }

  function updateAcademicYear(year) {
    setSelectedAcademicYear(year)
    setFeedback('')
  }

  function markVisiblePresent() {
    const visibleIds = new Set(filteredRecords.map((record) => record.studentId))
    setDraftRecords((records) => records.map((record) => (
      visibleIds.has(record.studentId)
        ? { ...record, status: 'Present', arrivalTime: record.arrivalTime || '08:00' }
        : record
    )))
    setFeedback(`${visibleIds.size} visible student${visibleIds.size === 1 ? '' : 's'} marked present. Save to keep these changes in this session.`)
  }

  function saveAttendance() {
    setSavedRecordsByDate((recordsByDate) => ({
      ...recordsByDate,
      [selectedDate]: copyRecords(draftRecords),
    }))
    setFeedback(`Attendance changes for ${formatDate(selectedDate)} are saved in this session only.`)
  }

  function resetChanges() {
    setDraftRecords(recordsForDate(selectedDate))
    setFeedback('Unsaved changes were reset to the last saved attendance for this date.')
  }

  function resetFilters() {
    setSearch('')
    setGradeFilter('all')
    setSectionFilter('all')
    setStatusFilter('all')
    setSelectedDate(dateToday)
    setSelectedAcademicYear('2026–2027')
    setHistorySearch('')
    setDraftRecords(recordsForDate(dateToday))
    setFeedback('')
  }

  function exportFilteredRecords() {
    downloadCsv(filteredRecords, selectedDate)
    setFeedback(`CSV exported for ${filteredRecords.length} filtered attendance record${filteredRecords.length === 1 ? '' : 's'}.`)
  }

  const reportCards = [
    { label: 'Present students', value: attendanceOverview.present.toLocaleString(), detail: 'Illustrative school-wide count', className: 'present' },
    { label: 'Absent students', value: attendanceOverview.absent.toLocaleString(), detail: 'Illustrative school-wide count', className: 'absent' },
    { label: 'Late arrivals', value: attendanceOverview.late.toLocaleString(), detail: 'Illustrative school-wide count', className: 'late' },
    { label: 'Attendance rate', value: `${attendanceOverview.rate}%`, detail: 'Illustrative school-wide rate', className: 'rate' },
  ]

  return (
    <div className="att-page">
      <PageHeading
        eyebrow="School operations"
        title="Attendance"
        description="Record daily attendance, review trends, and explore student attendance history."
        action={(
          <button type="button" className="att-button att-button--outline" onClick={exportFilteredRecords}>
            <Download size={15} /> Export filtered CSV
          </button>
        )}
      />

      <div className="att-demo-note">
        <span>Illustrative demo data</span>
        <p>Figures and records are examples for this frontend. Attendance updates remain in the current browser session and are not sent to a database.</p>
      </div>

      <div className="att-summary-grid">
        {summaryCards.map(({ key, ...card }) => (
          <MetricCard key={key} {...card} value={attendanceOverview[key].toLocaleString()} />
        ))}
        <MetricCard label="Attendance Rate" value={`${attendanceOverview.rate}%`} note="Illustrative school-wide rate" Icon={Clock3} />
      </div>

      <div className="att-tabs" role="tablist" aria-label="Attendance sections">
        <button
          type="button"
          className={`att-tab${activeTab === 'daily' ? ' is-active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'daily'}
          onClick={() => setActiveTab('daily')}
        >
          <CalendarDays size={15} /> Daily Attendance
        </button>
        <button
          type="button"
          className={`att-tab${activeTab === 'reports' ? ' is-active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'reports'}
          onClick={() => setActiveTab('reports')}
        >
          <FileDown size={15} /> Attendance Reports
        </button>
      </div>

      {activeTab === 'daily' ? (
        <Panel
          className="att-panel"
          title="Daily attendance register"
          description={`${formatDate(selectedDate, { year: 'numeric', month: 'long', day: 'numeric' })} · ${filteredRecords.length} of ${draftRecords.length} sample records`}
          action={(
            <div className="att-panel-actions">
              <button type="button" className="att-button att-button--outline" onClick={markVisiblePresent} disabled={!filteredRecords.length}>
                <Check size={15} /> Mark All Present
              </button>
              <button type="button" className="att-button att-button--outline" onClick={resetChanges} disabled={!hasUnsavedChanges}>
                <FilterX size={15} /> Reset Changes
              </button>
              <button type="button" className="att-button att-button--primary" onClick={saveAttendance} disabled={!hasUnsavedChanges}>
                <Check size={15} /> Save Attendance
              </button>
            </div>
          )}
        >
          <div className="att-toolbar">
            <label className="att-filter">
              <span>Date</span>
              <input aria-label="Attendance date" type="date" value={selectedDate} onChange={(event) => {
                if (event.target.value) updateDate(event.target.value)
              }} />
            </label>
            <label className="att-filter">
              <span>Academic year</span>
              <select aria-label="Academic year" value={selectedAcademicYear} onChange={(event) => updateAcademicYear(event.target.value)}>
                {attendanceAcademicYears.map((year) => <option key={year} value={year}>{year}</option>)}
              </select>
            </label>
            <label className="att-filter">
              <span>Grade</span>
              <select aria-label="Filter by grade" value={gradeFilter} onChange={(event) => {
                setGradeFilter(event.target.value)
                setSectionFilter('all')
              }}>
                <option value="all">All grades</option>
                {gradeOptions.map((grade) => <option key={grade} value={grade}>{grade}</option>)}
              </select>
            </label>
            <label className="att-filter">
              <span>Section</span>
              <select aria-label="Filter by section" value={sectionFilter} onChange={(event) => setSectionFilter(event.target.value)}>
                <option value="all">All sections</option>
                {sectionOptions.map((section) => <option key={section} value={section}>{section}</option>)}
              </select>
            </label>
            <label className="att-filter">
              <span>Attendance status</span>
              <select aria-label="Filter by attendance status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                <option value="all">All statuses</option>
                {attendanceStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </label>
            <label className="att-search">
              <Search size={15} />
              <input aria-label="Search student name or ID" type="search" placeholder="Search name or ID" value={search} onChange={(event) => setSearch(event.target.value)} />
            </label>
            <button type="button" className="att-button att-button--reset" onClick={resetFilters}>
              <FilterX size={14} /> Reset filters
            </button>
          </div>

          {feedback && <p className="att-feedback" role="status">{feedback}</p>}

          <div className="att-table-wrap">
            <table className="att-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Grade</th>
                  <th>Section</th>
                  <th>Attendance Status</th>
                  <th>Arrival Time</th>
                  <th>Remarks</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.studentId}>
                    <td className="att-id">{record.studentId}</td>
                    <td>
                      <button type="button" className="att-student-link" onClick={() => setSelectedStudentId(record.studentId)}>
                        {record.studentName}
                      </button>
                    </td>
                    <td>{record.grade}</td>
                    <td>{record.section}</td>
                    <td>
                      <select
                        aria-label={`Attendance status for ${record.studentName}`}
                        className={`att-status-select att-status-select--${statusClass(record.status)}`}
                        value={record.status}
                        onChange={(event) => updateField(record.studentId, 'status', event.target.value)}
                      >
                        {attendanceStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
                      </select>
                    </td>
                    <td>
                      <input
                        className="att-time-input"
                        aria-label={`Arrival time for ${record.studentName}`}
                        type="time"
                        value={record.arrivalTime}
                        onChange={(event) => updateField(record.studentId, 'arrivalTime', event.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        className="att-remark-input"
                        aria-label={`Remarks for ${record.studentName}`}
                        type="text"
                        maxLength={160}
                        placeholder="Add remark"
                        value={record.remarks}
                        onChange={(event) => updateField(record.studentId, 'remarks', event.target.value)}
                      />
                    </td>
                    <td>
                      <button type="button" className="att-view-button" onClick={() => setSelectedStudentId(record.studentId)}>
                        View details
                      </button>
                    </td>
                  </tr>
                ))}
                {!filteredRecords.length && (
                  <tr><td className="att-empty" colSpan="8">No attendance records match these filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="att-table-footnote">The register shows the illustrative student sample. School-wide figures above are separate demo totals.</p>
        </Panel>
      ) : (
        <div className="att-reports">
          <div className="att-report-summary">
            {reportCards.map((card) => (
              <article className={`att-report-stat att-report-stat--${card.className}`} key={card.label}>
                <span>{card.label}</span>
                <strong>{card.value}</strong>
                <small>{card.detail}</small>
              </article>
            ))}
          </div>

          <div className="att-report-charts">
            <Panel title="Monthly attendance trends" description="Illustrative school-wide attendance rate by month.">
              <MonthlyTrendChart />
            </Panel>
            <Panel title="Grade-wise attendance" description="Illustrative attendance rate across grade levels.">
              <GradeAttendanceChart />
            </Panel>
          </div>

          <Panel
            className="att-history-panel"
            title="Student attendance history"
            description="Illustrative attendance summaries for the student sample."
            action={(
              <label className="att-search att-history-search">
                <Search size={15} />
                <input aria-label="Search attendance history" type="search" placeholder="Search student name or ID" value={historySearch} onChange={(event) => setHistorySearch(event.target.value)} />
              </label>
            )}
          >
            <div className="att-table-wrap">
              <table className="att-table att-history-table">
                <thead>
                  <tr><th>Student</th><th>Grade</th><th>Total School Days</th><th>Present</th><th>Absent</th><th>Excused</th><th>Attendance</th><th>Details</th></tr>
                </thead>
                <tbody>
                  {historyRows.map((row) => (
                    <tr key={row.studentId}>
                      <td><span className="att-history-name">{row.studentName}</span><small>{row.studentId}</small></td>
                      <td>{row.grade}</td>
                      <td>{row.totalSchoolDays}</td>
                      <td>{row.presentDays}</td>
                      <td>{row.absentDays}</td>
                      <td>{row.excusedDays}</td>
                      <td><strong className="att-rate-value">{row.attendanceRate}%</strong></td>
                      <td>
                        <button type="button" className="att-view-button" onClick={() => setSelectedStudentId(row.studentId)}>
                          View details
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!historyRows.length && <tr><td className="att-empty" colSpan="8">No students match this search.</td></tr>}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      )}

      {selectedStudent && selectedAttendance && selectedHistory && (
        <AttendanceDetailsDialog
          student={selectedStudent}
          attendance={selectedAttendance}
          history={selectedHistory}
          date={selectedDate}
          onClose={() => setSelectedStudentId('')}
        />
      )}
    </div>
  )
}
