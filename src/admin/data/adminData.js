export const adminNavigation = [
  { label: 'Dashboard', path: '/admin' },
  { label: 'Admissions', path: '/admin/admissions' },
  { label: 'Students', path: '/admin/students' },
  { label: 'Teachers & Staff', path: '/admin/teachers' },
  { label: 'Academics', path: '/admin/academics' },
  { label: 'Attendance', path: '/admin/attendance' },
  { label: 'Fees & Finance', path: '/admin/fees' },
  { label: 'Events & Calendar', path: '/admin/events' },
  { label: 'Reports & Analytics', path: '/admin/reports' },
  { label: 'Settings', path: '/admin/settings' },
]

export const dashboardMetrics = [
  { label: 'Total Students', value: '1,250', note: 'Across all divisions', change: '+4.8%' },
  { label: 'Total Teachers', value: '85', note: 'Teaching and support staff', change: '+2 this term' },
  { label: 'Pending Admissions', value: '48', note: 'Applications under review', change: '12 new this week' },
  { label: 'Attendance Today', value: '94%', note: 'School-wide attendance', change: '+1.2% vs. last week' },
]

export const enrollmentByMonth = [
  { month: 'Jan', students: 1120 },
  { month: 'Feb', students: 1128 },
  { month: 'Mar', students: 1136 },
  { month: 'Apr', students: 1148 },
  { month: 'May', students: 1160 },
  { month: 'Jun', students: 1172 },
  { month: 'Jul', students: 1183 },
  { month: 'Aug', students: 1202 },
  { month: 'Sep', students: 1218 },
  { month: 'Oct', students: 1231 },
  { month: 'Nov', students: 1241 },
  { month: 'Dec', students: 1250 },
]

export const attendanceSummary = [
  { label: 'Present', value: 94, color: '#b99758' },
  { label: 'Late', value: 3, color: '#58798a' },
  { label: 'Absent', value: 3, color: '#d8dfe2' },
]

export const recentAdmissions = [
  { id: 'ADM-2048', applicant: 'Aarav Sharma', grade: 'Grade 1', date: 'Nov 28, 2026', status: 'Under review' },
  { id: 'ADM-2047', applicant: 'Maya Patel', grade: 'Grade 6', date: 'Nov 27, 2026', status: 'Interview' },
  { id: 'ADM-2046', applicant: 'Aisha Khan', grade: 'Grade 9', date: 'Nov 26, 2026', status: 'Documents pending' },
  { id: 'ADM-2045', applicant: 'Noah Williams', grade: 'Early Years', date: 'Nov 25, 2026', status: 'Accepted' },
  { id: 'ADM-2044', applicant: 'Leela Iyer', grade: 'Grade 3', date: 'Nov 24, 2026', status: 'Under review' },
]

export const upcomingAdminEvents = [
  { id: 'EVT-101', name: 'Admissions Open Morning', date: 'Dec 12, 2026', category: 'Admissions' },
  { id: 'EVT-102', name: 'Winter Arts Showcase', date: 'Dec 18, 2026', category: 'Community' },
  { id: 'EVT-103', name: 'New Term Begins', date: 'Jan 05, 2027', category: 'Academic' },
]

export const recentActivities = [
  { id: 'ACT-1', title: 'New admission application received', detail: 'Aarav Sharma · Grade 1', time: '18 minutes ago', type: 'admissions' },
  { id: 'ACT-2', title: 'Student profile registered', detail: 'Leela Iyer · Grade 3', time: '1 hour ago', type: 'student' },
  { id: 'ACT-3', title: 'Staff profile updated', detail: 'Mira Desai · Primary School', time: '3 hours ago', type: 'staff' },
  { id: 'ACT-4', title: 'Application moved to interview', detail: 'Maya Patel · Grade 6', time: 'Yesterday', type: 'admissions' },
]

export const studentRecords = [
  { id: 'ST-1084', name: 'Anaya Mehta', grade: 'Grade 4', division: 'Primary', attendance: '97%', status: 'Active' },
  { id: 'ST-1083', name: 'Kabir Rao', grade: 'Grade 8', division: 'Middle School', attendance: '95%', status: 'Active' },
  { id: 'ST-1082', name: 'Isabel Chen', grade: 'Grade 11', division: 'Senior School', attendance: '98%', status: 'Active' },
  { id: 'ST-1081', name: 'Rohan Das', grade: 'Early Years', division: 'Early Years', attendance: '92%', status: 'Active' },
]

export const teacherRecords = [
  { id: 'EMP-081', name: 'Mira Desai', role: 'Primary Teacher', department: 'Primary School', email: 'm.desai@horizon.example', status: 'Active' },
  { id: 'EMP-080', name: 'Daniel Brooks', role: 'Science Teacher', department: 'Senior School', email: 'd.brooks@horizon.example', status: 'Active' },
  { id: 'EMP-079', name: 'Priya Nair', role: 'Learning Support', department: 'Student Support', email: 'p.nair@horizon.example', status: 'Active' },
  { id: 'EMP-078', name: 'Samuel Okafor', role: 'Athletics Coach', department: 'Student Life', email: 's.okafor@horizon.example', status: 'On leave' },
]

export const academicPrograms = [
  { id: 'PRG-01', program: 'Early Years', division: 'Early Years', ageRange: '3–5 years', coordinator: 'Nina Kapoor', status: 'Active' },
  { id: 'PRG-02', program: 'Primary Programme', division: 'Primary School', ageRange: '6–10 years', coordinator: 'Mira Desai', status: 'Active' },
  { id: 'PRG-03', program: 'Middle Years Programme', division: 'Middle School', ageRange: '11–13 years', coordinator: 'Ethan James', status: 'Active' },
  { id: 'PRG-04', program: 'Senior School Programme', division: 'Senior School', ageRange: '14–18 years', coordinator: 'Priya Nair', status: 'Active' },
]

export const attendanceRecords = [
  { id: 'ATT-01', division: 'Early Years', enrolled: '180', present: '171', attendance: '95%' },
  { id: 'ATT-02', division: 'Primary School', enrolled: '420', present: '394', attendance: '94%' },
  { id: 'ATT-03', division: 'Middle School', enrolled: '290', present: '270', attendance: '93%' },
  { id: 'ATT-04', division: 'Senior School', enrolled: '360', present: '340', attendance: '94%' },
]

export const feeRecords = [
  { id: 'INV-2241', student: 'ST-1084 · Anaya Mehta', grade: 'Grade 4', dueDate: 'Dec 10, 2026', amount: '₹48,000', status: 'Due soon' },
  { id: 'INV-2240', student: 'ST-1083 · Kabir Rao', grade: 'Grade 8', dueDate: 'Dec 08, 2026', amount: '₹52,000', status: 'Overdue' },
  { id: 'INV-2239', student: 'ST-1082 · Isabel Chen', grade: 'Grade 11', dueDate: 'Dec 15, 2026', amount: '₹58,000', status: 'Paid' },
  { id: 'INV-2238', student: 'ST-1081 · Rohan Das', grade: 'Early Years', dueDate: 'Dec 12, 2026', amount: '₹42,000', status: 'Due soon' },
]

export const reports = [
  { id: 'RPT-01', title: 'Enrollment Summary', detail: 'Student counts by division and grade', updated: 'Nov 30, 2026', format: 'Monthly' },
  { id: 'RPT-02', title: 'Attendance Register', detail: 'Attendance overview by division', updated: 'Nov 30, 2026', format: 'Daily' },
  { id: 'RPT-03', title: 'Admissions Pipeline', detail: 'Applications and review statuses', updated: 'Nov 29, 2026', format: 'Weekly' },
]
