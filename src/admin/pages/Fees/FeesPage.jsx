import { useMemo, useState } from 'react'
import {
  AlertCircle,
  Banknote,
  CreditCard,
  Download,
  FilePlus2,
  FilterX,
  IndianRupee,
  Plus,
  Search,
} from 'lucide-react'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeading } from '../../components/common/PageHeading'
import { Panel } from '../../components/common/Panel'
import { applicationGrades } from '../../data/admissionsData'
import {
  feePaymentMethods,
  feePaymentStatuses,
  feesStorageKey,
  getPaymentStatus,
  initialFeesState,
} from '../../data/feesData'
import { usePersistentState } from '../../hooks/usePersistentState'
import { exportCsv } from '../../utils/exportCsv'
import { FeeStructureDialog, PaymentDialog, PaymentReceiptDialog } from './FeesDialogs'
import './Fees.css'

const today = '2026-12-01'
const feeTabs = [
  { id: 'overview', label: 'Finance Overview' },
  { id: 'structures', label: 'Fee Structure' },
  { id: 'students', label: 'Student Fee Records' },
  { id: 'payments', label: 'Payment History' },
]
const moneyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})
const formatMoney = (value) => moneyFormatter.format(value)

function nextFeeId(structures) {
  const maxId = structures.reduce((highest, structure) => {
    const number = Number(structure.id.replace(/\D/g, ''))
    return Math.max(highest, number)
  }, 0)
  return `FEE-${String(maxId + 1).padStart(3, '0')}`
}

function nextPaymentId(payments) {
  const maxId = payments.reduce((highest, payment) => {
    const number = Number(payment.id.replace(/\D/g, ''))
    return Math.max(highest, number)
  }, 0)
  return `PAY-${String(maxId + 1).padStart(4, '0')}`
}

function statusClass(status) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function MonthlyCollections({ payments }) {
  const months = [
    { month: 'Jul', key: '07' },
    { month: 'Aug', key: '08' },
    { month: 'Sep', key: '09' },
    { month: 'Oct', key: '10' },
    { month: 'Nov', key: '11' },
    { month: 'Dec', key: '12' },
  ]
  const data = months.map((item) => ({
    ...item,
    amount: payments
      .filter((payment) => payment.paymentDate.startsWith(`2026-${item.key}`))
      .reduce((sum, payment) => sum + payment.amount, 0),
  }))
  const maxValue = Math.max(...data.map((item) => item.amount), 1)

  return (
    <div className="fin-month-chart" role="img" aria-label="Monthly fee collections from July to December, illustrative sample">
      {data.map((item) => (
        <div className="fin-month-chart__item" key={item.month}>
          <strong>{item.amount ? formatMoney(item.amount) : '—'}</strong>
          <div className="fin-month-chart__track"><i style={{ height: `${Math.max(4, (item.amount / maxValue) * 100)}%` }} /></div>
          <span>{item.month}</span>
        </div>
      ))}
    </div>
  )
}

function GradeCollections({ records }) {
  const grouped = records.reduce((result, record) => {
    result[record.grade] = (result[record.grade] ?? 0) + record.amountPaid
    return result
  }, {})
  const data = Object.entries(grouped).sort((a, b) => b[1] - a[1])
  const maxValue = Math.max(...data.map(([, amount]) => amount), 1)

  return (
    <div className="fin-grade-chart">
      {data.map(([grade, amount]) => (
        <div className="fin-grade-chart__row" key={grade}>
          <span>{grade}</span>
          <div><i style={{ width: `${(amount / maxValue) * 100}%` }} /></div>
          <strong>{formatMoney(amount)}</strong>
        </div>
      ))}
      {!data.length && <p className="fin-empty-note">No grade collection data is available.</p>}
    </div>
  )
}

function FilterToolbar({ search, setSearch, grade, setGrade, status, setStatus, onReset, showMethod = false, method, setMethod }) {
  return (
    <div className="fin-toolbar">
      <label className="fin-search">
        <Search size={16} />
        <input aria-label="Search fee records" type="search" placeholder="Search student or ID" value={search} onChange={(event) => setSearch(event.target.value)} />
      </label>
      <label className="fin-filter">
        <span>Grade</span>
        <select aria-label="Filter fees by grade" value={grade} onChange={(event) => setGrade(event.target.value)}>
          <option value="all">All grades</option>
          {applicationGrades.map((item) => <option value={item} key={item}>{item}</option>)}
        </select>
      </label>
      {!showMethod && (
        <label className="fin-filter">
          <span>Status</span>
          <select aria-label="Filter fees by status" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">All statuses</option>
            {feePaymentStatuses.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </label>
      )}
      {showMethod && (
        <label className="fin-filter">
          <span>Method</span>
          <select aria-label="Filter payments by method" value={method} onChange={(event) => setMethod(event.target.value)}>
            <option value="all">All methods</option>
            {feePaymentMethods.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </label>
      )}
      <button type="button" className="fin-button fin-button--outline fin-reset" onClick={onReset}>
        <FilterX size={15} /> Reset filters
      </button>
    </div>
  )
}

export function FeesPage() {
  const [feesState, setFeesState, storageError] = usePersistentState(feesStorageKey, initialFeesState)
  const [activeTab, setActiveTab] = useState('overview')
  const [search, setSearch] = useState('')
  const [gradeFilter, setGradeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [methodFilter, setMethodFilter] = useState('all')
  const [structureDialog, setStructureDialog] = useState(null)
  const [paymentDialog, setPaymentDialog] = useState(null)
  const [receipt, setReceipt] = useState(null)
  const [message, setMessage] = useState('')

  const records = useMemo(() => feesState.studentRecords.map((record) => ({
    ...record,
    paymentStatus: getPaymentStatus(record, today),
  })), [feesState.studentRecords])
  const collected = feesState.payments.reduce((sum, payment) => sum + payment.amount, 0)
  const pending = records
    .filter((record) => record.paymentStatus !== 'Overdue')
    .reduce((sum, record) => sum + record.outstandingBalance, 0)
  const overdue = records
    .filter((record) => record.paymentStatus === 'Overdue')
    .reduce((sum, record) => sum + record.outstandingBalance, 0)

  const filteredStudentRecords = useMemo(() => {
    const query = search.trim().toLowerCase()
    return records.filter((record) => (
      (!query || `${record.studentName} ${record.studentId}`.toLowerCase().includes(query))
      && (gradeFilter === 'all' || record.grade === gradeFilter)
      && (statusFilter === 'all' || record.paymentStatus === statusFilter)
    ))
  }, [gradeFilter, records, search, statusFilter])

  const filteredPayments = useMemo(() => {
    const query = search.trim().toLowerCase()
    return feesState.payments.filter((payment) => (
      (!query || `${payment.studentName} ${payment.studentId} ${payment.id} ${payment.reference}`.toLowerCase().includes(query))
      && (gradeFilter === 'all' || payment.grade === gradeFilter)
      && (methodFilter === 'all' || payment.method === methodFilter)
    ))
  }, [feesState.payments, gradeFilter, methodFilter, search])

  function resetFilters() {
    setSearch('')
    setGradeFilter('all')
    setStatusFilter('all')
    setMethodFilter('all')
  }

  function saveStructure(values) {
    const existing = feesState.structures.find((structure) => structure.id === values.id)
    const structure = { ...values, id: existing?.id ?? nextFeeId(feesState.structures) }
    const overpaid = feesState.studentRecords.some((record) => (
      record.grade === structure.grade && record.amountPaid > structure.totalAnnualFees
    ))
    if (overpaid) {
      setMessage('That annual total is lower than a payment already recorded for this grade. Adjust the payment record before reducing the fee.')
      setStructureDialog(null)
      return
    }

    setFeesState((current) => {
      const structures = existing
        ? current.structures.map((item) => item.id === structure.id ? structure : item)
        : [...current.structures, structure]
      const studentRecords = current.studentRecords.map((record) => {
        if (record.grade !== structure.grade) return record
        const updated = {
          ...record,
          totalFee: structure.totalAnnualFees,
          outstandingBalance: Math.max(0, structure.totalAnnualFees - record.amountPaid),
        }
        return { ...updated, paymentStatus: getPaymentStatus(updated, today) }
      })
      return { ...current, structures, studentRecords }
    })
    setStructureDialog(null)
    setMessage(`Fee structure for ${structure.grade} saved. Matching student balances were recalculated.`)
  }

  function deleteStructure(structure) {
    const inUse = records.some((record) => record.grade === structure.grade)
    const explanation = inUse
      ? ' Existing student fee records will retain their current totals.'
      : ''
    if (!window.confirm(`Delete the ${structure.grade} fee structure?${explanation}`)) return
    setFeesState((current) => ({
      ...current,
      structures: current.structures.filter((item) => item.id !== structure.id),
    }))
    setMessage(`Fee structure for ${structure.grade} deleted.`)
  }

  function savePayment(values) {
    const target = records.find((record) => record.studentId === values.studentId)
    if (!target || values.amount <= 0 || values.amount > target.outstandingBalance) {
      setMessage('Payment could not be recorded because the outstanding balance changed. Reopen the form and review the balance.')
      return
    }
    const payment = {
      ...values,
      id: nextPaymentId(feesState.payments),
      studentName: target.studentName,
      grade: target.grade,
    }
    setFeesState((current) => ({
      ...current,
      payments: [payment, ...current.payments],
      studentRecords: current.studentRecords.map((record) => {
        if (record.studentId !== values.studentId) return record
        const amountPaid = record.amountPaid + values.amount
        const updated = {
          ...record,
          amountPaid,
          outstandingBalance: Math.max(0, record.totalFee - amountPaid),
        }
        return { ...updated, paymentStatus: getPaymentStatus(updated, today) }
      }),
    }))
    setPaymentDialog(null)
    setMessage(`Payment ${payment.id} recorded in this browser session. No payment gateway was used.`)
  }

  function exportStudentRecords() {
    exportCsv(
      'horizon-student-fees.csv',
      ['Student ID', 'Student Name', 'Grade', 'Total Fee', 'Amount Paid', 'Outstanding Balance', 'Payment Status', 'Due Date'],
      filteredStudentRecords.map((record) => [
        record.studentId,
        record.studentName,
        record.grade,
        record.totalFee,
        record.amountPaid,
        record.outstandingBalance,
        record.paymentStatus,
        record.dueDate,
      ]),
    )
    setMessage(`${filteredStudentRecords.length} filtered student fee records exported to CSV.`)
  }

  function exportPayments() {
    exportCsv(
      'horizon-payment-history.csv',
      ['Transaction ID', 'Payment Date', 'Student ID', 'Student Name', 'Grade', 'Amount', 'Method', 'Reference', 'Notes'],
      filteredPayments.map((payment) => [
        payment.id,
        payment.paymentDate,
        payment.studentId,
        payment.studentName,
        payment.grade,
        payment.amount,
        payment.method,
        payment.reference,
        payment.notes,
      ]),
    )
    setMessage(`${filteredPayments.length} filtered payment transactions exported to CSV.`)
  }

  const metrics = [
    { label: 'Total Fees Collected', value: formatMoney(collected), note: 'Across sample payments', Icon: IndianRupee },
    { label: 'Pending Fees', value: formatMoney(pending), note: 'Balances not yet overdue', Icon: Banknote },
    { label: 'Overdue Payments', value: formatMoney(overdue), note: 'Past illustrative due dates', Icon: AlertCircle },
    { label: 'Total Transactions', value: feesState.payments.length.toLocaleString('en-IN'), note: 'Illustrative payments', Icon: CreditCard },
  ]

  const tableAction = activeTab === 'students'
    ? <button type="button" className="fin-button fin-button--outline" onClick={exportStudentRecords}><Download size={15} /> Export CSV</button>
    : activeTab === 'payments'
      ? <button type="button" className="fin-button fin-button--outline" onClick={exportPayments}><Download size={15} /> Export CSV</button>
      : null

  return (
    <div className="fin-page">
      <PageHeading
        eyebrow="School operations"
        title="Fees & Finance"
        description="Manage grade fee structures, student balances, and frontend-only payment records."
        action={(
          <div className="fin-page-actions">
            <button type="button" className="fin-button fin-button--outline" onClick={() => setStructureDialog({ mode: 'new' })}>
              <FilePlus2 size={16} /> Add fee structure
            </button>
            <button type="button" className="fin-button fin-button--primary" onClick={() => setPaymentDialog({})}>
              <Plus size={16} /> Record payment
            </button>
          </div>
        )}
      />

      <div className="fin-demo-notice">
        <span>Illustrative financial data</span>
        <p>These are sample fee records only. No payment gateway, bank, or accounting service is connected.</p>
      </div>
      {storageError && <p className="fin-error-notice" role="alert">{storageError}</p>}
      {message && <p className="fin-success-notice" role="status">{message}</p>}

      <div className="admin-metrics-grid fin-metrics">
        {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
      </div>

      <div className="fin-tabs" role="tablist" aria-label="Finance sections">
        {feeTabs.map((tab) => (
          <button
            type="button"
            className={`fin-tab${activeTab === tab.id ? ' is-active' : ''}`}
            role="tab"
            aria-selected={activeTab === tab.id}
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id)
              setMessage('')
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="fin-overview">
          <div className="fin-chart-grid">
            <Panel title="Monthly fee collections" description="Sample transactions received in 2026.">
              <MonthlyCollections payments={feesState.payments} />
            </Panel>
            <Panel title="Grade-wise collection" description="Collected amounts across student fee records.">
              <GradeCollections records={records} />
            </Panel>
          </div>
          <div className="fin-overview-lists">
            <Panel title="Pending fee summary" description="Balances that have not passed their illustrative due date.">
              <div className="fin-summary-list">
                {records.filter((record) => ['Pending', 'Partially Paid'].includes(record.paymentStatus)).slice(0, 5).map((record) => (
                  <div className="fin-summary-row" key={record.studentId}>
                    <div><strong>{record.studentName}</strong><small>{record.grade} · Due {record.dueDate}</small></div>
                    <strong>{formatMoney(record.outstandingBalance)}</strong>
                  </div>
                ))}
                {!records.some((record) => ['Pending', 'Partially Paid'].includes(record.paymentStatus)) && <p className="fin-empty-note">No pending balances.</p>}
              </div>
            </Panel>
            <Panel title="Overdue fee summary" description="Student balances with past due dates.">
              <div className="fin-summary-list">
                {records.filter((record) => record.paymentStatus === 'Overdue').map((record) => (
                  <div className="fin-summary-row" key={record.studentId}>
                    <div><strong>{record.studentName}</strong><small>{record.grade} · Due {record.dueDate}</small></div>
                    <strong className="fin-overdue-amount">{formatMoney(record.outstandingBalance)}</strong>
                  </div>
                ))}
                {!records.some((record) => record.paymentStatus === 'Overdue') && <p className="fin-empty-note">No overdue balances.</p>}
              </div>
            </Panel>
          </div>
        </div>
      )}

      {activeTab === 'structures' && (
        <Panel
          className="fin-panel"
          title="Grade-wise fee structure"
          description={`${feesState.structures.length} illustrative grade fee configurations`}
          action={<button type="button" className="fin-button fin-button--primary" onClick={() => setStructureDialog({ mode: 'new' })}><Plus size={15} /> Add structure</button>}
        >
          <div className="fin-table-wrap">
            <table className="fin-table">
              <thead><tr><th>Grade</th><th>Tuition</th><th>Admission</th><th>Transportation</th><th>Activities</th><th>Total annual fees</th><th>Actions</th></tr></thead>
              <tbody>
                {feesState.structures.map((structure) => (
                  <tr key={structure.id}>
                    <td><strong>{structure.grade}</strong></td>
                    <td>{formatMoney(structure.tuitionFee)}</td>
                    <td>{formatMoney(structure.admissionFee)}</td>
                    <td>{formatMoney(structure.transportationFee)}</td>
                    <td>{formatMoney(structure.activityFee)}</td>
                    <td><strong>{formatMoney(structure.totalAnnualFees)}</strong></td>
                    <td>
                      <div className="fin-row-actions">
                        <button type="button" className="fin-text-action" onClick={() => setStructureDialog({ mode: 'edit', structure })}>Edit</button>
                        <button type="button" className="fin-text-action fin-text-action--danger" onClick={() => deleteStructure(structure)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!feesState.structures.length && <tr><td className="fin-empty-cell" colSpan="7">No fee structures have been configured.</td></tr>}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {activeTab === 'students' && (
        <Panel
          className="fin-panel"
          title="Student fee records"
          description={`${filteredStudentRecords.length} of ${records.length} illustrative student accounts`}
          action={tableAction}
        >
          <FilterToolbar
            search={search}
            setSearch={setSearch}
            grade={gradeFilter}
            setGrade={setGradeFilter}
            status={statusFilter}
            setStatus={setStatusFilter}
            onReset={resetFilters}
          />
          <div className="fin-table-wrap">
            <table className="fin-table fin-student-table">
              <thead><tr><th>Student ID</th><th>Student name</th><th>Grade</th><th>Total fee</th><th>Amount paid</th><th>Outstanding balance</th><th>Payment status</th><th>Actions</th></tr></thead>
              <tbody>
                {filteredStudentRecords.map((record) => (
                  <tr key={record.studentId}>
                    <td>{record.studentId}</td>
                    <td><strong>{record.studentName}</strong></td>
                    <td>{record.grade}</td>
                    <td>{formatMoney(record.totalFee)}</td>
                    <td>{formatMoney(record.amountPaid)}</td>
                    <td><strong>{formatMoney(record.outstandingBalance)}</strong></td>
                    <td><span className={`admin-status admin-status--${statusClass(record.paymentStatus)}`}>{record.paymentStatus}</span></td>
                    <td>
                      <button
                        type="button"
                        className="fin-text-action"
                        disabled={!record.outstandingBalance}
                        onClick={() => setPaymentDialog({ studentId: record.studentId })}
                      >
                        Record payment
                      </button>
                    </td>
                  </tr>
                ))}
                {!filteredStudentRecords.length && <tr><td className="fin-empty-cell" colSpan="8">No student fee records match these filters.</td></tr>}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {activeTab === 'payments' && (
        <Panel
          className="fin-panel"
          title="Payment history"
          description={`${filteredPayments.length} of ${feesState.payments.length} illustrative transactions`}
          action={tableAction}
        >
          <FilterToolbar
            search={search}
            setSearch={setSearch}
            grade={gradeFilter}
            setGrade={setGradeFilter}
            status={statusFilter}
            setStatus={setStatusFilter}
            onReset={resetFilters}
            showMethod
            method={methodFilter}
            setMethod={setMethodFilter}
          />
          <div className="fin-table-wrap">
            <table className="fin-table fin-payment-table">
              <thead><tr><th>Transaction</th><th>Date</th><th>Student</th><th>Grade</th><th>Amount</th><th>Method</th><th>Reference</th><th>Receipt</th></tr></thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id}>
                    <td><strong>{payment.id}</strong></td>
                    <td>{payment.paymentDate}</td>
                    <td>{payment.studentName}<small>{payment.studentId}</small></td>
                    <td>{payment.grade}</td>
                    <td><strong>{formatMoney(payment.amount)}</strong></td>
                    <td>{payment.method}</td>
                    <td>{payment.reference}</td>
                    <td><button type="button" className="fin-text-action" onClick={() => setReceipt(payment)}>Print receipt</button></td>
                  </tr>
                ))}
                {!filteredPayments.length && <tr><td className="fin-empty-cell" colSpan="8">No payment transactions match these filters.</td></tr>}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {structureDialog && (
        <FeeStructureDialog
          structure={structureDialog.structure}
          grades={applicationGrades.filter((grade) => (
            structureDialog.structure?.grade === grade
            || !feesState.structures.some((item) => item.grade === grade)
          ))}
          onClose={() => setStructureDialog(null)}
          onSave={saveStructure}
        />
      )}
      {paymentDialog && (
        <PaymentDialog
          studentRecords={records}
          defaultStudentId={paymentDialog.studentId}
          onClose={() => setPaymentDialog(null)}
          onSave={savePayment}
        />
      )}
      {receipt && <PaymentReceiptDialog payment={receipt} onClose={() => setReceipt(null)} />}
    </div>
  )
}
