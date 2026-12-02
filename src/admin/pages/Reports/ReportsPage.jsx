import { useMemo, useState } from 'react'
import {
  CalendarDays,
  Download,
  FilterX,
  GraduationCap,
  Printer,
  UserPlus,
  Users,
} from 'lucide-react'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import {
  applicationGrades,
  initialAdmissionApplications,
  initialAdmissionSummary,
} from '../../data/admissionsData'
import {
  initialAcademicData,
} from '../../data/academicsData'
import { attendanceOverview, gradeAttendanceSummary, monthlyAttendanceTrend, studentAttendanceHistory } from '../../data/attendanceData'
import { initialFeesState, feesStorageKey, getPaymentStatus } from '../../data/feesData'
import { eventsStorageKey, initialSchoolEvents } from '../../data/eventsData'
import { initialStaffRecords, initialStaffSummary } from '../../data/staffData'
import { studentRecords } from '../../data/studentsData'
import { readPersistentValue } from '../../hooks/usePersistentState'
import { exportCsv } from '../../utils/exportCsv'
import './Reports.css'

const initialReportFilters = {
  from: '2026-01-01',
  to: '2027-12-31',
  academicYear: '2026–2027',
  grade: 'all',
}
const today = '2026-12-01'
const moneyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})
const formatMoney = (value) => moneyFormatter.format(value)

function inRange(date, from, to) {
  return Boolean(date && date >= from && date <= to)
}

function BarList({ items, valueLabel = (value) => value.toLocaleString('en-IN'), color = 'gold' }) {
  const maximum = Math.max(...items.map((item) => item.value), 1)
  return (
    <div className={`rep-bars rep-bars--${color}`}>
      {items.map((item) => (
        <div className="rep-bars__row" key={item.label}>
          <span>{item.label}</span>
          <div className="rep-bars__track"><i style={{ width: `${Math.max(2, (item.value / maximum) * 100)}%` }} /></div>
          <strong>{valueLabel(item.value)}</strong>
        </div>
      ))}
      {!items.length && <p className="rep-empty">No data matches these filters.</p>}
    </div>
  )
}

function AttendanceBars({ items }) {
  return (
    <div className="rep-attendance-bars" role="img" aria-label="Monthly school attendance rates">
      {items.map((item) => (
        <div className="rep-attendance-bars__item" key={item.month}>
          <strong>{item.attendance}%</strong>
          <div><i style={{ height: `${Math.max(5, (item.attendance - 80) * 5)}%` }} /></div>
          <span>{item.month}</span>
        </div>
      ))}
    </div>
  )
}

function statusCounts(records) {
  return records.reduce((counts, record) => {
    counts[record.status] = (counts[record.status] ?? 0) + 1
    return counts
  }, {})
}

export function ReportsPage() {
  const [filters, setFilters] = useState(initialReportFilters)
  const [message, setMessage] = useState('')
  const [storedFees] = useState(() => readPersistentValue(feesStorageKey, initialFeesState))
  const [storedEvents] = useState(() => readPersistentValue(eventsStorageKey, initialSchoolEvents))
  const feesState = storedFees?.studentRecords && storedFees?.payments ? storedFees : initialFeesState
  const events = Array.isArray(storedEvents) ? storedEvents : initialSchoolEvents
  const isDefaultDateRange = filters.from === initialReportFilters.from && filters.to === initialReportFilters.to

  const filteredStudents = useMemo(() => studentRecords.filter((student) => (
    (filters.grade === 'all' || student.grade === filters.grade)
    && (filters.academicYear === 'all' || student.academicYear === filters.academicYear)
  )), [filters.academicYear, filters.grade])
  const filteredAdmissions = useMemo(() => initialAdmissionApplications.filter((application) => (
    inRange(application.applicationDate, filters.from, filters.to)
    && (filters.grade === 'all' || application.grade === filters.grade)
  )), [filters.from, filters.grade, filters.to])
  const filteredAttendanceHistory = useMemo(() => studentAttendanceHistory.filter((item) => (
    filters.grade === 'all' || item.grade === filters.grade
  )), [filters.grade])
  const filteredFeeRecords = useMemo(() => feesState.studentRecords.filter((record) => (
    filters.grade === 'all' || record.grade === filters.grade
  )).map((record) => ({ ...record, paymentStatus: getPaymentStatus(record, today) })), [feesState.studentRecords, filters.grade])
  const filteredPayments = useMemo(() => feesState.payments.filter((payment) => (
    inRange(payment.paymentDate, filters.from, filters.to)
    && (filters.grade === 'all' || payment.grade === filters.grade)
  )), [feesState.payments, filters.from, filters.grade, filters.to])
  const filteredEvents = useMemo(() => events.filter((event) => (
    event.endDate >= filters.from
    && event.startDate <= filters.to
  )), [events, filters.from, filters.to])
  const filteredStaff = useMemo(() => initialStaffRecords.filter((staff) => (
    inRange(staff.joiningDate, filters.from, filters.to)
  )), [filters.from, filters.to])

  const gradeDistribution = initialAcademicData.grades
    .filter((grade) => filters.grade === 'all' || grade.gradeName === filters.grade)
    .map((grade) => ({ label: grade.gradeName, value: grade.totalStudents }))
  const studentStatusCounts = statusCounts(filteredStudents)
  const admissionCounts = isDefaultDateRange && filters.grade === 'all'
    ? {
      total: initialAdmissionSummary.total,
      approved: initialAdmissionSummary.approved,
      rejected: initialAdmissionSummary.rejected,
      pending: initialAdmissionSummary.new + initialAdmissionSummary.underReview,
    }
    : (() => {
      const counts = statusCounts(filteredAdmissions.map((application) => ({ status: application.status })))
      return {
        total: filteredAdmissions.length,
        approved: counts.Approved ?? 0,
        rejected: counts.Rejected ?? 0,
        pending: filteredAdmissions.filter((application) => ['New', 'Under Review', 'Assessment Scheduled'].includes(application.status)).length,
      }
    })()
  const financeCollected = filteredPayments.reduce((sum, payment) => sum + payment.amount, 0)
  const financePending = filteredFeeRecords
    .filter((record) => record.paymentStatus !== 'Overdue')
    .reduce((sum, record) => sum + record.outstandingBalance, 0)
  const financeOverdue = filteredFeeRecords
    .filter((record) => record.paymentStatus === 'Overdue')
    .reduce((sum, record) => sum + record.outstandingBalance, 0)
  const selectedAcademicGrade = initialAcademicData.grades.find((grade) => grade.gradeName === filters.grade)
  const enrollmentTotal = filters.grade === 'all' && filters.academicYear === '2026–2027'
    ? 1250
    : filters.grade === 'all'
      ? filteredStudents.length
      : selectedAcademicGrade?.totalStudents ?? filteredStudents.length
  const schoolEvents = filteredEvents
  const upcomingEvents = schoolEvents.filter((event) => event.endDate >= today && !['Completed', 'Cancelled'].includes(event.status))
  const completedEvents = schoolEvents.filter((event) => event.status === 'Completed')
  const monthlyCollection = Array.from({ length: 6 }, (_, index) => {
    const month = String(index + 7).padStart(2, '0')
    return {
      label: new Date(2026, index + 6, 1).toLocaleDateString('en-US', { month: 'short' }),
      value: filteredPayments
        .filter((payment) => payment.paymentDate.startsWith(`2026-${month}`))
        .reduce((sum, payment) => sum + payment.amount, 0),
    }
  })
  const staffDepartments = filteredStaff.reduce((departments, staff) => {
    departments[staff.department] = (departments[staff.department] ?? 0) + 1
    return departments
  }, {})
  const subjectCategories = initialAcademicData.subjects.reduce((categories, subject) => {
    if (filters.grade !== 'all' && subject.grade !== filters.grade) return categories
    categories[subject.category] = (categories[subject.category] ?? 0) + 1
    return categories
  }, {})
  const paymentMethodCounts = filteredPayments.reduce((methods, payment) => {
    methods[payment.method] = (methods[payment.method] ?? 0) + payment.amount
    return methods
  }, {})

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }))
    setMessage('')
  }

  function resetFilters() {
    setFilters(initialReportFilters)
    setMessage('')
  }

  function exportReport() {
    const rows = [
      ['Students', 'Total enrollment', enrollmentTotal, filters.grade === 'all' ? 'All grades' : filters.grade],
      ...gradeDistribution.map((item) => ['Students', 'Grade-wise distribution', item.value, item.label]),
      ...Object.entries(studentStatusCounts).map(([status, count]) => ['Students', 'Student status', count, status]),
      ['Admissions', 'Total applications', admissionCounts.total, ''],
      ['Admissions', 'Approved applications', admissionCounts.approved, ''],
      ['Admissions', 'Rejected applications', admissionCounts.rejected, ''],
      ['Admissions', 'Pending applications', admissionCounts.pending, ''],
      ['Attendance', 'Present today', attendanceOverview.present, ''],
      ['Attendance', 'Absent today', attendanceOverview.absent, ''],
      ['Attendance', 'Late arrivals', attendanceOverview.late, ''],
      ['Attendance', 'Attendance rate', `${attendanceOverview.rate}%`, ''],
      ['Staff', 'Teaching staff', initialStaffSummary.teaching, ''],
      ['Staff', 'Non-teaching staff', initialStaffSummary.nonTeaching, ''],
      ...Object.entries(staffDepartments).map(([department, count]) => ['Staff', 'Department distribution', count, department]),
      ['Finance', 'Fee collection', financeCollected, ''],
      ['Finance', 'Pending fees', financePending, ''],
      ['Finance', 'Overdue fees', financeOverdue, ''],
      ...Object.entries(paymentMethodCounts).map(([method, amount]) => ['Finance', 'Payment method amount', amount, method]),
      ...gradeDistribution.map((item) => ['Academics', 'Grade enrollment summary', item.value, item.label]),
      ...Object.entries(subjectCategories).map(([category, count]) => ['Academics', 'Subject distribution', count, category]),
      ['Events', 'Upcoming events', upcomingEvents.length, ''],
      ['Events', 'Completed events', completedEvents.length, ''],
      ...schoolEvents.map((event) => ['Events', event.title, event.status, event.startDate]),
    ]
    exportCsv(
      'horizon-school-report.csv',
      ['Report section', 'Metric', 'Value', 'Details'],
      rows,
    )
    setMessage(`${rows.length} filtered report rows exported.`)
  }

  const studentMetrics = [
    { label: 'Total enrollment', value: enrollmentTotal.toLocaleString('en-IN'), note: filters.grade === 'all' ? 'Illustrative school roll' : 'Grade-level illustrative total', Icon: Users },
    { label: 'Active sample students', value: filteredStudents.filter((student) => student.status === 'Active').length.toLocaleString('en-IN'), note: `${filteredStudents.length} shared student records`, Icon: GraduationCap },
    { label: 'New admissions', value: admissionCounts.pending.toLocaleString('en-IN'), note: 'New and review-stage applications', Icon: UserPlus },
  ]

  return (
    <div className="rep-page">
      <PageHeading
        eyebrow="School leadership"
        title="Reports & Analytics"
        description="Review enrollment, admissions, attendance, staffing, finance, academic, and event summaries."
        action={(
          <div className="rep-actions">
            <button type="button" className="rep-button rep-button--outline" onClick={exportReport}><Download size={15} /> Export CSV</button>
            <button type="button" className="rep-button rep-button--primary" onClick={() => window.print()}><Printer size={15} /> Print reports</button>
          </div>
        )}
      />
      <div className="rep-demo-note">
        <span>Illustrative reports</span>
        <p>Reports combine shared demo fixtures and locally saved fee and event records. Aggregate school totals remain illustrative.</p>
      </div>
      {message && <p className="rep-message" role="status">{message}</p>}

      <div className="rep-filter-bar" aria-label="Report filters">
        <label className="rep-filter"><span>From</span><input aria-label="Report date from" type="date" value={filters.from} onChange={(event) => updateFilter('from', event.target.value)} /></label>
        <label className="rep-filter"><span>To</span><input aria-label="Report date to" type="date" value={filters.to} onChange={(event) => updateFilter('to', event.target.value)} /></label>
        <label className="rep-filter">
          <span>Academic year</span>
          <select aria-label="Report academic year" value={filters.academicYear} onChange={(event) => updateFilter('academicYear', event.target.value)}>
            <option value="all">All years</option><option>2025–2026</option><option>2026–2027</option>
          </select>
        </label>
        <label className="rep-filter">
          <span>Grade</span>
          <select aria-label="Report grade" value={filters.grade} onChange={(event) => updateFilter('grade', event.target.value)}>
            <option value="all">All grades</option>
            {applicationGrades.map((grade) => <option value={grade} key={grade}>{grade}</option>)}
          </select>
        </label>
        <button type="button" className="rep-button rep-button--outline" onClick={resetFilters}><FilterX size={14} /> Reset filters</button>
      </div>

      <div className="rep-report-section">
        <div className="rep-section-heading"><div><span>01 · Enrollment</span><h3>Student Reports</h3></div><p>Enrollment and student status from shared student and academic fixtures.</p></div>
        <div className="admin-metrics-grid rep-student-metrics">{studentMetrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}</div>
        <div className="rep-grid rep-grid--two">
          <Panel title="Grade-wise enrollment" description="Illustrative grade totals from Academics Management.">
            <BarList items={gradeDistribution} />
          </Panel>
          <Panel title="Student status" description="Statuses from shared student records.">
            <BarList items={Object.entries(studentStatusCounts).map(([label, value]) => ({ label, value }))} color="navy" />
          </Panel>
        </div>
      </div>

      <div className="rep-report-section">
        <div className="rep-section-heading"><div><span>02 · Application pipeline</span><h3>Admissions Reports</h3></div><p>School-wide application totals use the admissions demo summary; narrower date or grade filters use the sample applications.</p></div>
        <div className="rep-stat-row">
          {[
            ['Total applications', admissionCounts.total],
            ['Approved applications', admissionCounts.approved],
            ['Rejected applications', admissionCounts.rejected],
            ['Pending applications', admissionCounts.pending],
          ].map(([label, value]) => <article key={label}><span>{label}</span><strong>{value.toLocaleString('en-IN')}</strong></article>)}
        </div>
        <Panel title="Application status summary" description="Counts for the active date range and grade filter.">
          <BarList items={[
            { label: 'Approved', value: admissionCounts.approved },
            { label: 'Rejected', value: admissionCounts.rejected },
            { label: 'Pending', value: admissionCounts.pending },
          ]} color="navy" />
        </Panel>
      </div>

      <div className="rep-report-section">
        <div className="rep-section-heading"><div><span>03 · Daily and monthly</span><h3>Attendance Reports</h3></div><p>Daily school totals plus grade and student history from the attendance module’s shared illustrative data.</p></div>
        <div className="rep-stat-row">
          {[
            ['Present today', attendanceOverview.present.toLocaleString('en-IN')],
            ['Absent today', attendanceOverview.absent.toLocaleString('en-IN')],
            ['Late arrivals', attendanceOverview.late.toLocaleString('en-IN')],
            ['Attendance rate', `${attendanceOverview.rate}%`],
          ].map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong></article>)}
        </div>
        <div className="rep-grid rep-grid--two">
          <Panel title="Monthly attendance" description="Illustrative school-wide monthly attendance rates."><AttendanceBars items={monthlyAttendanceTrend} /></Panel>
          <Panel title="Grade-wise attendance" description="Illustrative attendance percentages by grade.">
            <BarList items={gradeAttendanceSummary.filter((item) => filters.grade === 'all' || item.grade === filters.grade).map((item) => ({ label: item.grade, value: item.attendance }))} valueLabel={(value) => `${value}%`} />
          </Panel>
        </div>
        <Panel title="Student attendance summaries" description={`${filteredAttendanceHistory.length} shared student history records`}>
          <div className="rep-table-wrap">
            <table className="rep-table">
              <thead><tr><th>Student</th><th>Grade</th><th>School days</th><th>Present</th><th>Absent</th><th>Excused</th><th>Attendance</th></tr></thead>
              <tbody>
                {filteredAttendanceHistory.map((item) => <tr key={item.studentId}><td><strong>{item.studentName}</strong><small>{item.studentId}</small></td><td>{item.grade}</td><td>{item.totalSchoolDays}</td><td>{item.presentDays}</td><td>{item.absentDays}</td><td>{item.excusedDays}</td><td>{item.attendanceRate}%</td></tr>)}
                {!filteredAttendanceHistory.length && <tr><td className="rep-empty-cell" colSpan="7">No student attendance summaries match this grade.</td></tr>}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <div className="rep-report-section">
        <div className="rep-section-heading"><div><span>04 · People</span><h3>Staff Reports</h3></div><p>School-wide staff totals with department distribution from the shared staff directory sample.</p></div>
        <div className="rep-stat-row">
          <article><span>Teaching staff</span><strong>{initialStaffSummary.teaching}</strong></article>
          <article><span>Non-teaching staff</span><strong>{initialStaffSummary.nonTeaching}</strong></article>
          <article><span>Active staff</span><strong>{initialStaffSummary.active}</strong></article>
          <article><span>Sample directory</span><strong>{filteredStaff.length}</strong></article>
        </div>
        <Panel title="Department-wise staff distribution" description="Staff records whose joining date falls within the selected range.">
          <BarList items={Object.entries(staffDepartments).map(([label, value]) => ({ label, value }))} color="navy" />
        </Panel>
      </div>

      <div className="rep-report-section">
        <div className="rep-section-heading"><div><span>05 · Finance</span><h3>Finance Reports</h3></div><p>Collections and balances use saved fee-module data in this browser.</p></div>
        <div className="rep-stat-row">
          <article><span>Total fee collection</span><strong>{formatMoney(financeCollected)}</strong></article>
          <article><span>Pending fees</span><strong>{formatMoney(financePending)}</strong></article>
          <article><span>Overdue fees</span><strong>{formatMoney(financeOverdue)}</strong></article>
          <article><span>Transactions</span><strong>{filteredPayments.length}</strong></article>
        </div>
        <div className="rep-grid rep-grid--two">
          <Panel title="Monthly fee collection" description="Filtered payment transactions by month."><BarList items={monthlyCollection} valueLabel={formatMoney} /></Panel>
          <Panel title="Payment method breakdown" description="Collected amount by payment method."><BarList items={Object.entries(paymentMethodCounts).map(([label, value]) => ({ label, value }))} valueLabel={formatMoney} color="navy" /></Panel>
        </div>
        <Panel title="Grade-wise fee collection" description="Student account amounts paid in the selected grade filter.">
          <BarList items={(() => {
            const grouped = filteredFeeRecords.reduce((result, record) => {
              result[record.grade] = (result[record.grade] ?? 0) + record.amountPaid
              return result
            }, {})
            return Object.entries(grouped).map(([label, value]) => ({ label, value }))
          })()} valueLabel={formatMoney} />
        </Panel>
      </div>

      <div className="rep-report-section">
        <div className="rep-section-heading"><div><span>06 · Curriculum</span><h3>Academic Reports</h3></div><p>Grade summaries and subject categories from Academics Management.</p></div>
        <div className="rep-grid rep-grid--two">
          <Panel title="Grade-wise academic summary" description="Enrollment figures configured for the current academic year."><BarList items={gradeDistribution} /></Panel>
          <Panel title="Subject distribution" description="Configured subjects grouped by category.">
            <BarList items={Object.entries(subjectCategories).map(([label, value]) => ({ label, value }))} color="navy" />
          </Panel>
        </div>
      </div>

      <div className="rep-report-section">
        <div className="rep-section-heading"><div><span>07 · Calendar</span><h3>Event Reports</h3></div><p>Upcoming and completed events from the shared school calendar.</p></div>
        <div className="rep-stat-row">
          <article><span>Upcoming events</span><strong>{upcomingEvents.length}</strong></article>
          <article><span>Completed events</span><strong>{completedEvents.length}</strong></article>
          <article><span>Filtered events</span><strong>{schoolEvents.length}</strong></article>
        </div>
        <Panel title="Event participation summaries" description="Participation figures are illustrative and can be edited in Events & Calendar.">
          <div className="rep-event-list">
            {schoolEvents.map((event) => (
              <div className="rep-event-row" key={event.id}>
                <CalendarDays size={16} />
                <div><strong>{event.title}</strong><small>{event.startDate} · {event.category} · {event.status}</small></div>
                <span>{event.participation?.toLocaleString('en-IN') ?? '—'} attendees</span>
              </div>
            ))}
            {!schoolEvents.length && <p className="rep-empty">No events match the date range.</p>}
          </div>
        </Panel>
      </div>
    </div>
  )
}
