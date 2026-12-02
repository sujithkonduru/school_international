import { useMemo, useState } from 'react'
import {
  BookOpen,
  Building2,
  Eye,
  FilterX,
  Pencil,
  Plus,
  Search,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import {
  employmentStatuses,
  employmentTypes,
  initialStaffRecords,
  initialStaffSummary,
} from '../../data/staffData'
import {
  ConfirmDeleteDialog,
  StaffFormDialog,
  StaffProfileDialog,
} from './StaffDialogs'
import './Teachers.css'

const staffSummaryCards = [
  { key: 'total', label: 'Total Staff', note: 'Illustrative school-wide total', Icon: Users },
  { key: 'teaching', label: 'Teaching Staff', note: 'Teaching roles', Icon: BookOpen },
  { key: 'nonTeaching', label: 'Non-Teaching Staff', note: 'Operations and support', Icon: Building2 },
  { key: 'active', label: 'Active Staff', note: 'Currently active', Icon: UserCheck },
]

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function statusClass(status) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function categoryFromDesignation(designation) {
  return /teacher|educator|instructor|faculty|coach/i.test(designation)
    ? 'Teaching'
    : 'Non-Teaching'
}

export function TeachersPage() {
  const [staff, setStaff] = useState(() => initialStaffRecords.map((record) => ({
    ...record,
    subjectsHandled: [...record.subjectsHandled],
    classesAssigned: [...record.classesAssigned],
    documents: record.documents.map((document) => ({ ...document })),
  })))
  const [nextEmployeeNumber, setNextEmployeeNumber] = useState(() => (
    Math.max(...initialStaffRecords.map((employee) => Number(employee.id.replace(/\D/g, '')))) + 1
  ))
  const [summary, setSummary] = useState(initialStaffSummary)
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [designationFilter, setDesignationFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [joiningOrder, setJoiningOrder] = useState('newest')
  const [activeDialog, setActiveDialog] = useState(null)
  const [feedback, setFeedback] = useState('')

  const departments = [...new Set(staff.map((employee) => employee.department))].sort()
  const designations = [...new Set(staff.map((employee) => employee.designation))].sort()

  const filteredStaff = useMemo(() => {
    const query = search.trim().toLowerCase()
    return staff
      .filter((employee) => {
        const matchesSearch = !query
          || employee.name.toLowerCase().includes(query)
          || employee.id.toLowerCase().includes(query)
        const matchesDepartment = departmentFilter === 'all' || employee.department === departmentFilter
        const matchesDesignation = designationFilter === 'all' || employee.designation === designationFilter
        const matchesType = typeFilter === 'all' || employee.employmentType === typeFilter
        const matchesStatus = statusFilter === 'all' || employee.status === statusFilter
        return matchesSearch && matchesDepartment && matchesDesignation && matchesType && matchesStatus
      })
      .sort((first, second) => {
        const difference = first.joiningDate.localeCompare(second.joiningDate)
        return joiningOrder === 'newest' ? -difference : difference
      })
  }, [departmentFilter, designationFilter, joiningOrder, search, staff, statusFilter, typeFilter])

  const selectedEmployee = activeDialog?.type === 'profile'
    ? staff.find((employee) => employee.id === activeDialog.id)
    : null
  const editingEmployee = activeDialog?.type === 'edit'
    ? staff.find((employee) => employee.id === activeDialog.id)
    : null
  const deletingEmployee = activeDialog?.type === 'delete'
    ? staff.find((employee) => employee.id === activeDialog.id)
    : null

  function resetFilters() {
    setSearch('')
    setDepartmentFilter('all')
    setDesignationFilter('all')
    setTypeFilter('all')
    setStatusFilter('all')
    setJoiningOrder('newest')
  }

  function updateSummaryForChange(previousEmployee, nextEmployee) {
    setSummary((current) => ({
      ...current,
      teaching: current.teaching
        + (nextEmployee.staffCategory === 'Teaching' ? 1 : 0)
        - (previousEmployee.staffCategory === 'Teaching' ? 1 : 0),
      nonTeaching: current.nonTeaching
        + (nextEmployee.staffCategory === 'Non-Teaching' ? 1 : 0)
        - (previousEmployee.staffCategory === 'Non-Teaching' ? 1 : 0),
      active: current.active
        + (nextEmployee.status === 'Active' ? 1 : 0)
        - (previousEmployee.status === 'Active' ? 1 : 0),
    }))
  }

  function saveStaff(values) {
    if (editingEmployee) {
      const updatedEmployee = {
        ...editingEmployee,
        ...values,
        experience: Number(values.experience),
        staffCategory: categoryFromDesignation(values.designation),
      }
      setStaff((current) => current.map((employee) => (
        employee.id === updatedEmployee.id ? updatedEmployee : employee
      )))
      updateSummaryForChange(editingEmployee, updatedEmployee)
      setFeedback(`${updatedEmployee.name}’s staff profile was updated in this session.`)
    } else {
      const newEmployee = {
        ...values,
        id: `EMP-${nextEmployeeNumber}`,
        experience: Number(values.experience),
        staffCategory: categoryFromDesignation(values.designation),
        subjectsHandled: [],
        classesAssigned: [],
        classTeacherResponsibility: 'Not assigned',
        documents: [
          { name: 'Resume', status: 'Pending' },
          { name: 'Qualification certificates', status: 'Pending' },
          { name: 'ID proof', status: 'Pending' },
          { name: 'Other documents', status: 'Pending' },
        ],
      }
      setNextEmployeeNumber((current) => current + 1)
      setStaff((current) => [newEmployee, ...current])
      setSummary((current) => ({
        ...current,
        total: current.total + 1,
        teaching: current.teaching + (newEmployee.staffCategory === 'Teaching' ? 1 : 0),
        nonTeaching: current.nonTeaching + (newEmployee.staffCategory === 'Non-Teaching' ? 1 : 0),
        active: current.active + (newEmployee.status === 'Active' ? 1 : 0),
      }))
      setFeedback(`${newEmployee.name} was added to the staff directory.`)
    }
    setActiveDialog(null)
  }

  function changeEmploymentStatus(id, nextStatus) {
    const employee = staff.find((record) => record.id === id)
    if (!employee || employee.status === nextStatus) return
    const updatedEmployee = { ...employee, status: nextStatus }
    setStaff((current) => current.map((record) => (
      record.id === id ? updatedEmployee : record
    )))
    updateSummaryForChange(employee, updatedEmployee)
    setFeedback(`${employee.name}’s employment status is now ${nextStatus}.`)
  }

  function confirmDelete() {
    if (!deletingEmployee) return
    setStaff((current) => current.filter((employee) => employee.id !== deletingEmployee.id))
    setSummary((current) => ({
      ...current,
      total: Math.max(0, current.total - 1),
      teaching: Math.max(0, current.teaching - (deletingEmployee.staffCategory === 'Teaching' ? 1 : 0)),
      nonTeaching: Math.max(0, current.nonTeaching - (deletingEmployee.staffCategory === 'Non-Teaching' ? 1 : 0)),
      active: Math.max(0, current.active - (deletingEmployee.status === 'Active' ? 1 : 0)),
    }))
    setFeedback(`${deletingEmployee.name} was removed from the illustrative staff directory.`)
    setActiveDialog(null)
  }

  return (
    <>
      <PageHeading
        eyebrow="School administration"
        title="Teachers & Staff"
        description="Manage staff records, review responsibilities and keep employment details up to date."
        action={(
          <button className="staff-button staff-button--primary" type="button" onClick={() => setActiveDialog({ type: 'new' })}>
            <Plus size={16} /> Add New Staff
          </button>
        )}
      />

      <div className="admin-demo-notice staff-demo-notice">
        <span>Illustrative demo data</span>
        <p>Summary figures represent the school-wide example; the directory contains sample staff records only. Changes stay in page state.</p>
      </div>

      <div className="admin-metrics-grid staff-summary-grid">
        {staffSummaryCards.map((card) => {
          const Icon = card.Icon
          return (
            <MetricCard
              key={card.key}
              label={card.label}
              value={summary[card.key].toLocaleString()}
              note={card.note}
              Icon={Icon}
            />
          )
        })}
      </div>

      {feedback && (
        <div className="staff-feedback" role="status">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} aria-label="Dismiss update message">Dismiss</button>
        </div>
      )}

      <Panel
        className="staff-directory-panel"
        title="Staff Directory"
        description={`Showing ${filteredStaff.length} of ${staff.length} sample staff records`}
      >
        <div className="staff-toolbar" aria-label="Staff filters">
          <label className="staff-search" htmlFor="staff-search">
            <Search size={16} aria-hidden="true" />
            <input
              id="staff-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search employee name or ID"
            />
          </label>
          <label className="staff-filter">
            <span>Department</span>
            <select aria-label="Filter by department" value={departmentFilter} onChange={(event) => setDepartmentFilter(event.target.value)}>
              <option value="all">All departments</option>
              {departments.map((department) => <option key={department}>{department}</option>)}
            </select>
          </label>
          <label className="staff-filter">
            <span>Designation</span>
            <select aria-label="Filter by designation" value={designationFilter} onChange={(event) => setDesignationFilter(event.target.value)}>
              <option value="all">All designations</option>
              {designations.map((designation) => <option key={designation}>{designation}</option>)}
            </select>
          </label>
          <label className="staff-filter">
            <span>Employment type</span>
            <select aria-label="Filter by employment type" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All types</option>
              {employmentTypes.map((type) => <option key={type}>{type}</option>)}
            </select>
          </label>
          <label className="staff-filter">
            <span>Employment status</span>
            <select aria-label="Filter by employment status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="all">All statuses</option>
              {employmentStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
          <label className="staff-filter staff-filter--sort">
            <span>Joining date</span>
            <select aria-label="Sort by joining date" value={joiningOrder} onChange={(event) => setJoiningOrder(event.target.value)}>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
          <button className="staff-button staff-button--quiet staff-reset-button" type="button" onClick={resetFilters}>
            <FilterX size={15} /> Reset filters
          </button>
        </div>

        <div className="admin-table-wrap staff-table-wrap">
          <table className="admin-table staff-table" aria-label="Staff directory">
            <thead>
              <tr>
                <th scope="col">Employee ID</th>
                <th scope="col">Profile Photo / Avatar</th>
                <th scope="col">Employee Name</th>
                <th scope="col">Designation</th>
                <th scope="col">Department</th>
                <th scope="col">Email Address</th>
                <th scope="col">Phone Number</th>
                <th scope="col">Joining Date</th>
                <th scope="col">Employment Type</th>
                <th scope="col">Employment Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td><span className="staff-avatar staff-avatar--table" aria-label={`${employee.name} avatar`}>{initials(employee.name)}</span></td>
                  <td>
                    <button className="staff-name-link" type="button" onClick={() => setActiveDialog({ type: 'profile', id: employee.id })}>
                      {employee.name}
                    </button>
                  </td>
                  <td>{employee.designation}</td>
                  <td>{employee.department}</td>
                  <td><a className="staff-email-link" href={`mailto:${employee.email}`}>{employee.email}</a></td>
                  <td>{employee.phone}</td>
                  <td>{formatDate(employee.joiningDate)}</td>
                  <td>{employee.employmentType}</td>
                  <td><span className={`admin-status admin-status--${statusClass(employee.status)}`}>{employee.status}</span></td>
                  <td>
                    <div className="staff-row-actions">
                      <button type="button" onClick={() => setActiveDialog({ type: 'profile', id: employee.id })} aria-label={`View Profile ${employee.id}`} title="View Profile">
                        <Eye size={14} /><span>View</span>
                      </button>
                      <button type="button" onClick={() => setActiveDialog({ type: 'edit', id: employee.id })} aria-label={`Edit Staff ${employee.id}`} title="Edit Staff">
                        <Pencil size={14} /><span>Edit</span>
                      </button>
                      <button type="button" onClick={() => setActiveDialog({ type: 'delete', id: employee.id })} aria-label={`Delete Staff ${employee.id}`} title="Delete Staff">
                        <Trash2 size={14} /><span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStaff.length === 0 && (
                <tr>
                  <td className="staff-empty-state" colSpan={11}>
                    No staff records match these filters. Adjust your search or reset the filters to see the sample records.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      {(activeDialog?.type === 'new' || activeDialog?.type === 'edit') && (
        <StaffFormDialog
          key={activeDialog.type === 'edit' ? activeDialog.id : 'new-staff'}
          employee={editingEmployee}
          onClose={() => setActiveDialog(null)}
          onSave={saveStaff}
        />
      )}
      {selectedEmployee && (
        <StaffProfileDialog
          employee={selectedEmployee}
          onClose={() => setActiveDialog(null)}
          onEdit={(employee) => setActiveDialog({ type: 'edit', id: employee.id })}
          onDelete={(employee) => setActiveDialog({ type: 'delete', id: employee.id })}
          onStatusChange={changeEmploymentStatus}
        />
      )}
      {deletingEmployee && (
        <ConfirmDeleteDialog
          employee={deletingEmployee}
          onCancel={() => setActiveDialog(null)}
          onConfirm={confirmDelete}
        />
      )}
    </>
  )
}
