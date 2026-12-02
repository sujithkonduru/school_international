export const academicYearStatuses = ['Active', 'Upcoming', 'Completed']
export const subjectStatuses = ['Active', 'Inactive']
export const subjectCategories = [
  'Languages',
  'Mathematics',
  'Sciences',
  'Humanities',
  'Arts',
  'Physical Education',
  'Technology',
]

export const initialAcademicSummary = {
  academicYear: '2026–2027',
  totalGrades: 12,
  totalSections: 36,
  totalSubjects: 24,
}

export const initialAcademicData = {
  years: [
    { id: 'AY-2024', name: '2024–2025', startDate: '2024-06-03', endDate: '2025-03-28', status: 'Completed' },
    { id: 'AY-2025', name: '2025–2026', startDate: '2025-06-02', endDate: '2026-03-27', status: 'Completed' },
    { id: 'AY-2026', name: '2026–2027', startDate: '2026-06-01', endDate: '2027-03-26', status: 'Active' },
    { id: 'AY-2027', name: '2027–2028', startDate: '2027-06-07', endDate: '2028-03-24', status: 'Upcoming' },
  ],
  grades: [
    { id: 'GR-001', gradeName: 'Early Years', gradeLevel: 'Early Years', numberSections: 3, classTeacher: 'Nina Kapoor', totalStudents: 180, academicYear: '2026–2027' },
    { id: 'GR-002', gradeName: 'Grade 1', gradeLevel: '1', numberSections: 3, classTeacher: 'Mira Desai', totalStudents: 92, academicYear: '2026–2027' },
    { id: 'GR-003', gradeName: 'Grade 2', gradeLevel: '2', numberSections: 3, classTeacher: 'Mira Desai', totalStudents: 94, academicYear: '2026–2027' },
    { id: 'GR-004', gradeName: 'Grade 3', gradeLevel: '3', numberSections: 3, classTeacher: 'Mira Desai', totalStudents: 88, academicYear: '2026–2027' },
    { id: 'GR-005', gradeName: 'Grade 4', gradeLevel: '4', numberSections: 3, classTeacher: 'Mira Desai', totalStudents: 90, academicYear: '2026–2027' },
    { id: 'GR-006', gradeName: 'Grade 5', gradeLevel: '5', numberSections: 3, classTeacher: 'Samuel Okafor', totalStudents: 96, academicYear: '2026–2027' },
    { id: 'GR-007', gradeName: 'Grade 6', gradeLevel: '6', numberSections: 3, classTeacher: 'Samuel Okafor', totalStudents: 101, academicYear: '2026–2027' },
    { id: 'GR-008', gradeName: 'Grade 7', gradeLevel: '7', numberSections: 3, classTeacher: 'Ethan James', totalStudents: 104, academicYear: '2026–2027' },
    { id: 'GR-009', gradeName: 'Grade 8', gradeLevel: '8', numberSections: 3, classTeacher: 'Ethan James', totalStudents: 99, academicYear: '2026–2027' },
    { id: 'GR-010', gradeName: 'Grade 9', gradeLevel: '9', numberSections: 3, classTeacher: 'Daniel Brooks', totalStudents: 106, academicYear: '2026–2027' },
    { id: 'GR-011', gradeName: 'Grade 10', gradeLevel: '10', numberSections: 3, classTeacher: 'Daniel Brooks', totalStudents: 105, academicYear: '2026–2027' },
    { id: 'GR-012', gradeName: 'Grade 11', gradeLevel: '11', numberSections: 3, classTeacher: 'Priya Nair', totalStudents: 97, academicYear: '2026–2027' },
    { id: 'GR-013', gradeName: 'Grade 12', gradeLevel: '12', numberSections: 3, classTeacher: 'Priya Nair', totalStudents: 98, academicYear: '2026–2027' },
  ],
  sections: [
    { id: 'SEC-001', name: 'A', grade: 'Grade 1', classTeacher: 'Mira Desai', studentCapacity: 32, enrolledStudents: 30, academicYear: '2026–2027' },
    { id: 'SEC-002', name: 'B', grade: 'Grade 1', classTeacher: 'Nina Kapoor', studentCapacity: 32, enrolledStudents: 31, academicYear: '2026–2027' },
    { id: 'SEC-003', name: 'C', grade: 'Grade 1', classTeacher: 'Samuel Okafor', studentCapacity: 32, enrolledStudents: 31, academicYear: '2026–2027' },
    { id: 'SEC-004', name: 'A', grade: 'Grade 2', classTeacher: 'Mira Desai', studentCapacity: 32, enrolledStudents: 31, academicYear: '2026–2027' },
    { id: 'SEC-005', name: 'B', grade: 'Grade 2', classTeacher: 'Nina Kapoor', studentCapacity: 32, enrolledStudents: 32, academicYear: '2026–2027' },
    { id: 'SEC-006', name: 'C', grade: 'Grade 2', classTeacher: 'Samuel Okafor', studentCapacity: 32, enrolledStudents: 31, academicYear: '2026–2027' },
    { id: 'SEC-007', name: 'A', grade: 'Grade 3', classTeacher: 'Mira Desai', studentCapacity: 32, enrolledStudents: 29, academicYear: '2026–2027' },
    { id: 'SEC-008', name: 'B', grade: 'Grade 3', classTeacher: 'Nina Kapoor', studentCapacity: 32, enrolledStudents: 30, academicYear: '2026–2027' },
    { id: 'SEC-009', name: 'C', grade: 'Grade 3', classTeacher: 'Samuel Okafor', studentCapacity: 32, enrolledStudents: 29, academicYear: '2026–2027' },
  ],
  subjects: [
    { id: 'SUB-001', name: 'English Language', code: 'ENG-01', grade: 'Grade 1', category: 'Languages', assignedTeacher: 'Mira Desai', status: 'Active', academicYear: '2026–2027' },
    { id: 'SUB-002', name: 'Mathematics', code: 'MAT-01', grade: 'Grade 1', category: 'Mathematics', assignedTeacher: 'Ethan James', status: 'Active', academicYear: '2026–2027' },
    { id: 'SUB-003', name: 'Integrated Science', code: 'SCI-06', grade: 'Grade 6', category: 'Sciences', assignedTeacher: 'Daniel Brooks', status: 'Active', academicYear: '2026–2027' },
    { id: 'SUB-004', name: 'World History', code: 'HUM-08', grade: 'Grade 8', category: 'Humanities', assignedTeacher: 'Priya Nair', status: 'Active', academicYear: '2026–2027' },
    { id: 'SUB-005', name: 'Visual Arts', code: 'ART-04', grade: 'Grade 4', category: 'Arts', assignedTeacher: 'Nina Kapoor', status: 'Active', academicYear: '2026–2027' },
    { id: 'SUB-006', name: 'Physical Education', code: 'PED-05', grade: 'Grade 5', category: 'Physical Education', assignedTeacher: 'Samuel Okafor', status: 'Active', academicYear: '2026–2027' },
    { id: 'SUB-007', name: 'Digital Design', code: 'TEC-09', grade: 'Grade 9', category: 'Technology', assignedTeacher: 'Daniel Brooks', status: 'Active', academicYear: '2026–2027' },
    { id: 'SUB-008', name: 'French', code: 'LAN-07', grade: 'Grade 7', category: 'Languages', assignedTeacher: 'Priya Nair', status: 'Active', academicYear: '2026–2027' },
    { id: 'SUB-009', name: 'Chemistry', code: 'SCI-11', grade: 'Grade 11', category: 'Sciences', assignedTeacher: 'Daniel Brooks', status: 'Inactive', academicYear: '2026–2027' },
  ],
  assignments: [
    { id: 'ASN-001', teacherName: 'Mira Desai', employeeId: 'EMP-125', grade: 'Grade 4', section: 'A', academicYear: '2026–2027' },
    { id: 'ASN-002', teacherName: 'Ethan James', employeeId: 'EMP-120', grade: 'Grade 8', section: 'B', academicYear: '2026–2027' },
    { id: 'ASN-003', teacherName: 'Daniel Brooks', employeeId: 'EMP-124', grade: 'Grade 11', section: 'A', academicYear: '2026–2027' },
    { id: 'ASN-004', teacherName: 'Nina Kapoor', employeeId: 'EMP-121', grade: 'Early Years', section: 'A', academicYear: '2026–2027' },
    { id: 'ASN-005', teacherName: 'Priya Nair', employeeId: 'EMP-123', grade: 'Grade 12', section: 'B', academicYear: '2026–2027' },
  ],
}
