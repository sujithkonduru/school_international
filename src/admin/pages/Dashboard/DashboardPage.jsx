import { useState } from 'react'
import {
  Activity,
  ClipboardCheck,
  GraduationCap,
  Users,
} from 'lucide-react'
import { DataTable } from '../../components/common/DataTable'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import {
  dashboardMetrics,
  recentActivities,
  recentAdmissions,
} from '../../data/adminData'
import { eventsStorageKey, initialSchoolEvents } from '../../data/eventsData'
import { readPersistentValue } from '../../hooks/usePersistentState'
import { AttendanceChart } from './AttendanceChart'
import { EnrollmentChart } from './EnrollmentChart'

const metricIcons = [Users, GraduationCap, ClipboardCheck, Activity]

const admissionColumns = [
  { key: 'applicant', label: 'Applicant' },
  { key: 'grade', label: 'Applying grade' },
  { key: 'date', label: 'Application date' },
  { key: 'status', label: 'Status', type: 'status' },
]

const dashboardDate = '2026-12-01'

function formatDashboardDate(date) {
  if (!date) return '—'
  if (!date.includes('-')) return date
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
}

export function DashboardPage() {
  const [storedEvents] = useState(() => readPersistentValue(eventsStorageKey, initialSchoolEvents))
  const upcomingEvents = (Array.isArray(storedEvents) ? storedEvents : initialSchoolEvents)
    .filter((event) => event.endDate >= dashboardDate && !['Completed', 'Cancelled'].includes(event.status))
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 3)

  return (
    <>
      <PageHeading
        eyebrow="School overview"
        title="A clear view of school life"
        description="A snapshot of enrollment, attendance, admissions and what’s coming up."
        action={<span className="admin-academic-year">Academic year 2026–27</span>}
      />

      <div className="admin-demo-notice">
        <span>Illustrative demo data</span>
        <p>These figures and records are examples for the Horizon dashboard preview.</p>
      </div>

      <div className="admin-metrics-grid">
        {dashboardMetrics.map((metric, index) => (
          <MetricCard key={metric.label} {...metric} Icon={metricIcons[index]} />
        ))}
      </div>

      <div className="admin-dashboard-charts">
        <Panel
          title="Enrollment Overview"
          description="Illustrative student enrollment by month"
          className="admin-chart-panel"
        >
          <EnrollmentChart />
          <div className="admin-chart-caption">
            <span><i /> Student enrollment</span>
            <strong>1,250 students</strong>
          </div>
        </Panel>
        <Panel
          title="Attendance Overview"
          description="Today’s school-wide attendance summary"
          className="admin-chart-panel"
        >
          <AttendanceChart />
          <p className="admin-chart-footnote">Based on an illustrative roll of 1,250 students.</p>
        </Panel>
      </div>

      <div className="admin-dashboard-lower">
        <Panel
          title="Recent Admissions"
          description="The latest applications in the review process"
          action={<span className="admin-panel__count">48 pending</span>}
        >
          <DataTable columns={admissionColumns} rows={recentAdmissions} label="Recent admissions" />
        </Panel>

        <div className="admin-dashboard-side">
          <Panel title="Upcoming Events" description="Illustrative dates for the school community">
            <ul className="admin-event-list">
              {upcomingEvents.map((event) => (
                <li key={event.id}>
                  <span className="admin-event-list__date">{formatDashboardDate(event.startDate)}</span>
                  <div><strong>{event.title}</strong><small>{event.category}</small></div>
                </li>
              ))}
              {!upcomingEvents.length && <li className="admin-event-list__empty">No upcoming events are scheduled.</li>}
            </ul>
          </Panel>
          <Panel title="Recent Activities" description="Recent updates · demo activity">
            <ul className="admin-activity-list">
              {recentActivities.slice(0, 3).map((activity) => (
                <li key={activity.id}>
                  <span className={`admin-activity-list__marker admin-activity-list__marker--${activity.type}`} />
                  <div>
                    <strong>{activity.title}</strong>
                    <small>{activity.detail}</small>
                  </div>
                  <time>{activity.time}</time>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  )
}
