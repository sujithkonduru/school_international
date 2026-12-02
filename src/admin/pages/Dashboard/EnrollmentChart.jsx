import { enrollmentByMonth } from '../../data/adminData'

const points = enrollmentByMonth.map((item, index) => ({
  ...item,
  x: 58 + index * 49,
  y: 170 - ((item.students - 1100) / 160) * 125,
}))

const linePath = points
  .map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`)
  .join(' ')

const areaPath = `${linePath} L ${points.at(-1).x} 182 L ${points[0].x} 182 Z`

export function EnrollmentChart() {
  return (
    <div className="admin-enrollment-chart">
      <svg
        viewBox="0 0 640 220"
        role="img"
        aria-label="Monthly student enrollment increased from 1,120 in January to 1,250 in December."
      >
        <defs>
          <linearGradient id="admin-enrollment-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#b99758" stopOpacity=".23" />
            <stop offset="100%" stopColor="#b99758" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[45, 85, 125, 165].map((y) => (
          <line className="admin-chart-gridline" key={y} x1="48" x2="620" y1={y} y2={y} />
        ))}
        <path d={areaPath} fill="url(#admin-enrollment-fill)" />
        <path className="admin-chart-line" d={linePath} />
        {points.map(({ month, students, x, y }) => (
          <g key={month}>
            <circle className="admin-chart-point" cx={x} cy={y} r="3.5">
              <title>{`${month}: ${students.toLocaleString()} students`}</title>
            </circle>
            <text className="admin-chart-month" textAnchor="middle" x={x} y="205">{month}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}
