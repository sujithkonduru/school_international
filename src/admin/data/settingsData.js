import { initialStaffRecords } from './staffData'

export const settingsStorageKey = 'horizon-admin-settings-v1'
export const activeRoleStorageKey = 'horizon-admin-role'

export const roleOptions = [
  'Super Admin',
  'School Admin',
  'Admissions Staff',
  'Teacher',
]

export const roleNavigation = {
  'Super Admin': ['/admin', '/admin/admissions', '/admin/students', '/admin/teachers', '/admin/academics', '/admin/attendance', '/admin/fees', '/admin/events', '/admin/reports', '/admin/settings'],
  'School Admin': ['/admin', '/admin/admissions', '/admin/students', '/admin/teachers', '/admin/academics', '/admin/attendance', '/admin/fees', '/admin/events', '/admin/reports'],
  'Admissions Staff': ['/admin', '/admin/admissions', '/admin/students'],
  Teacher: ['/admin', '/admin/students', '/admin/academics', '/admin/attendance', '/admin/events'],
}

export const roleDescriptions = {
  'Super Admin': 'Full system access, including school configuration and user management.',
  'School Admin': 'School operations, records, finance, calendar, and reporting.',
  'Admissions Staff': 'Admissions workflows and the student records needed to support applicants.',
  Teacher: 'Assigned academic information, student records, attendance, and school events.',
}

export const initialSettingsState = {
  profile: {
    schoolName: 'Horizon International School',
    logoUrl: '',
    address: 'School Campus, Your City',
    phone: '+91 00000 00000',
    email: 'admissions@horizoninternational.edu',
    website: 'https://horizoninternational.edu',
  },
  academic: {
    academicYear: '2026–2027',
    terms: [
      { name: 'Term 1', startDate: '2026-06-01', endDate: '2026-10-16' },
      { name: 'Term 2', startDate: '2026-10-26', endDate: '2027-03-26' },
    ],
    grades: 'Early Years, Grade 1, Grade 2, Grade 3, Grade 4, Grade 5, Grade 6, Grade 7, Grade 8, Grade 9, Grade 10, Grade 11, Grade 12',
    sections: 'A, B, C',
  },
  users: [
    { id: 'USR-001', name: 'School Administrator', email: 'admin@horizon.example', role: 'Super Admin', status: 'Active' },
    { id: 'USR-002', name: 'Admissions Coordinator', email: 'admissions@horizon.example', role: 'Admissions Staff', status: 'Active' },
    ...initialStaffRecords.slice(0, 4).map((staff, index) => ({
      id: `USR-00${index + 3}`,
      name: staff.name,
      email: staff.email,
      role: index === 1 ? 'Teacher' : 'School Admin',
      status: staff.status === 'Inactive' ? 'Inactive' : 'Active',
    })),
  ],
  notifications: {
    admissionUpdates: true,
    attendanceAlerts: true,
    feeReminders: true,
    weeklyDigest: false,
  },
  display: {
    compactTables: false,
    showIllustrativeData: true,
    accent: 'Muted gold',
  },
}
