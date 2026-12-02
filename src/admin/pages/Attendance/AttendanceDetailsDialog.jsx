import { useEffect } from 'react'
import { FileText, X } from 'lucide-react'

function formatLongDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function statusClass(status) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function AttendanceDetailsDialog({ student, attendance, history, date, onClose }) {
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

  const recentRecords = [
    {
      date: formatLongDate(date),
      status: attendance.status,
      arrivalTime: attendance.arrivalTime,
      remarks: attendance.remarks,
    },
    ...history.recentRecords,
  ]

  return (
    <div
      className="att-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="att-dialog" role="dialog" aria-modal="true" aria-labelledby="att-dialog-title">
        <header className="att-dialog__header">
          <div>
            <span>Attendance detail</span>
            <h2 id="att-dialog-title">{student.name}</h2>
          </div>
          <button type="button" className="att-icon-button" onClick={onClose} aria-label="Close attendance details">
            <X size={18} />
          </button>
        </header>

        <div className="att-dialog__body">
          <section className="att-student-summary">
            <div className="att-student-avatar">{student.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}</div>
            <div>
              <strong>{student.id} · {student.grade}, Section {student.section}</strong>
              <span>{student.parentName} · {student.phone}</span>
            </div>
            <span className={`admin-status admin-status--${statusClass(attendance.status)}`}>{attendance.status}</span>
          </section>

          <div className="att-detail-grid">
            <section className="att-detail-section">
              <h3>Student information</h3>
              <dl>
                <div><dt>Student ID</dt><dd>{student.id}</dd></div>
                <div><dt>Full name</dt><dd>{student.name}</dd></div>
                <div><dt>Grade & section</dt><dd>{student.grade} · {student.section}</dd></div>
                <div><dt>Current status</dt><dd><span className={`admin-status admin-status--${statusClass(attendance.status)}`}>{attendance.status}</span></dd></div>
              </dl>
            </section>
            <section className="att-detail-section">
              <h3>Monthly attendance history <small>Illustrative</small></h3>
              <div className="att-student-months">
                {history.monthlyAttendance.map((rate, index) => (
                  <div className="att-student-month" key={`${student.id}-month-${index}`}>
                    <span>{new Date(2026, index, 1).toLocaleDateString('en-US', { month: 'short' })}</span>
                    <div><i style={{ height: `${rate}%` }} /></div>
                    <small>{rate}%</small>
                  </div>
                ))}
              </div>
            </section>
            <section className="att-detail-section att-detail-section--full">
              <h3>Recent attendance records</h3>
              <div className="att-recent-table-wrap">
                <table className="att-recent-table" aria-label={`${student.name} recent attendance`}>
                  <thead>
                    <tr><th>Date</th><th>Status</th><th>Arrival Time</th><th>Remarks</th></tr>
                  </thead>
                  <tbody>
                    {recentRecords.map((record, index) => (
                      <tr key={`${record.date}-${record.status}-${index}`}>
                        <td>{record.date}</td>
                        <td><span className={`admin-status admin-status--${statusClass(record.status)}`}>{record.status}</span></td>
                        <td>{record.arrivalTime || '—'}</td>
                        <td>{record.remarks || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="att-current-remarks">
                <FileText size={14} />
                <span><strong>Current remarks:</strong> {attendance.remarks || 'No remarks for this date.'}</span>
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  )
}
