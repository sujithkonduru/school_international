import { attendanceSummary } from '../../data/adminData'

const circumference = 2 * Math.PI * 48
const chartSegments = attendanceSummary.reduce((segments, item) => {
  const segmentLength = circumference * item.value / 100
  const offset = segments.length
    ? segments[segments.length - 1].offset + segments[segments.length - 1].segmentLength
    : 0

  return [...segments, { ...item, segmentLength, offset }]
}, [])

export function AttendanceChart() {
  return (
    <div className="admin-attendance-chart">
      <div className="admin-attendance-chart__visual">
        <svg viewBox="0 0 132 132" role="img" aria-label="Attendance today: 94 percent present, 3 percent late, 3 percent absent.">
          <circle className="admin-attendance-chart__track" cx="66" cy="66" r="48" />
          {chartSegments.map((item) => (
              <circle
                className="admin-attendance-chart__segment"
                cx="66"
                cy="66"
                key={item.label}
                r="48"
                stroke={item.color}
                strokeDasharray={`${item.segmentLength} ${circumference}`}
                strokeDashoffset={-item.offset}
              />
          ))}
          <text className="admin-attendance-chart__value" textAnchor="middle" x="66" y="65">94%</text>
          <text className="admin-attendance-chart__label" textAnchor="middle" x="66" y="84">Present</text>
        </svg>
      </div>
      <ul className="admin-chart-legend">
        {attendanceSummary.map((item) => (
          <li key={item.label}>
            <span style={{ backgroundColor: item.color }} />
            <span>{item.label}</span>
            <strong>{item.value}%</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}
