import { adminNavigation, recentAdmissions } from '../data/adminData'

export function useAdminSearch(query) {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return []

  const navigationResults = adminNavigation
    .filter((item) => item.label.toLowerCase().includes(normalizedQuery))
    .map((item) => ({ ...item, detail: 'Go to section', type: 'Section' }))

  const admissionResults = recentAdmissions
    .filter((item) => item.applicant.toLowerCase().includes(normalizedQuery))
    .map((item) => ({
      label: item.applicant,
      path: '/admin/admissions',
      detail: `${item.grade} · ${item.id}`,
      type: 'Applicant',
    }))

  return [...navigationResults, ...admissionResults].slice(0, 6)
}
