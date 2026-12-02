import { studentRecords } from './studentsData'

export const attendanceStatuses = ['Present', 'Absent', 'Late', 'Excused']
export const attendanceAcademicYears = ['2025–2026', '2026–2027']
export const attendanceToday = '2026-12-01'

export const attendanceOverview = {
  totalStudents: 1250,
  present: 1175,
  absent: 55,
  late: 20,
  rate: 94,
}

const dailyStatusSamples = [
  { status: 'Present', arrivalTime: '07:54', remarks: '' },
  { status: 'Late', arrivalTime: '08:24', remarks: 'Traffic delay' },
  { status: 'Present', arrivalTime: '07:58', remarks: '' },
  { status: 'Present', arrivalTime: '08:01', remarks: '' },
  { status: 'Absent', arrivalTime: '', remarks: 'Family notified the office' },
  { status: 'Present', arrivalTime: '07:51', remarks: '' },
  { status: 'Excused', arrivalTime: '', remarks: 'Approved medical leave' },
  { status: 'Present', arrivalTime: '07:56', remarks: '' },
  { status: 'Late', arrivalTime: '08:19', remarks: 'Bus service delay' },
  { status: 'Present', arrivalTime: '07:49', remarks: '' },
]

export const initialDailyAttendance = studentRecords.map((student, index) => ({
  id: student.id,
  studentId: student.id,
  studentName: student.name,
  grade: student.grade,
  section: student.section,
  academicYear: student.academicYear,
  ...dailyStatusSamples[index % dailyStatusSamples.length],
}))

const monthlyAttendancePattern = [96, 95, 94, 93, 95, 96, 92, 94, 95, 93, 96, 94]

export const studentAttendanceHistory = studentRecords.map((student, index) => {
  const presentDays = student.attendance.presentDays
  const absentDays = student.attendance.absentDays
  const totalSchoolDays = 180
  const excusedDays = Math.max(0, totalSchoolDays - presentDays - absentDays)
  return {
    studentId: student.id,
    studentName: student.name,
    grade: student.grade,
    totalSchoolDays,
    presentDays,
    absentDays,
    excusedDays,
    attendanceRate: Math.round((presentDays / (presentDays + absentDays + excusedDays)) * 100),
    monthlyAttendance: monthlyAttendancePattern.map((rate, monthIndex) => (
      Math.max(75, Math.min(100, rate + ((index + monthIndex) % 3) - 1))
    )),
    recentRecords: student.attendance.recent.map((entry, entryIndex) => ({
      ...entry,
      arrivalTime: entry.status === 'Present' && entryIndex % 2 === 0 ? '07:58' : '',
      remarks: entry.status === 'Absent' ? 'Family notified the office' : '',
    })),
  }
})

export const monthlyAttendanceTrend = [
  { month: 'Jan', attendance: 91 },
  { month: 'Feb', attendance: 93 },
  { month: 'Mar', attendance: 92 },
  { month: 'Apr', attendance: 94 },
  { month: 'May', attendance: 95 },
  { month: 'Jun', attendance: 93 },
  { month: 'Jul', attendance: 90 },
  { month: 'Aug', attendance: 92 },
  { month: 'Sep', attendance: 94 },
  { month: 'Oct', attendance: 93 },
  { month: 'Nov', attendance: 95 },
  { month: 'Dec', attendance: 94 },
]

export const gradeAttendanceSummary = [
  { grade: 'Early Years', attendance: 92 },
  { grade: 'Grade 1', attendance: 95 },
  { grade: 'Grade 2', attendance: 94 },
  { grade: 'Grade 3', attendance: 93 },
  { grade: 'Grade 4', attendance: 96 },
  { grade: 'Grade 5', attendance: 94 },
  { grade: 'Grade 6', attendance: 93 },
  { grade: 'Grade 7', attendance: 95 },
  { grade: 'Grade 8', attendance: 94 },
  { grade: 'Grade 9', attendance: 92 },
  { grade: 'Grade 10', attendance: 95 },
  { grade: 'Grade 11', attendance: 96 },
  { grade: 'Grade 12', attendance: 94 },
]
