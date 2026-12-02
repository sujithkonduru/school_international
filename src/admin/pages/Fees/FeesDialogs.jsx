import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { feePaymentMethods } from '../../data/feesData'

function useDialogDismiss(onClose) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])
}

function DialogFrame({ title, description, onClose, children, className = '' }) {
  useDialogDismiss(onClose)
  return (
    <div
      className="fin-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className={`fin-dialog ${className}`} role="dialog" aria-modal="true" aria-labelledby="fin-dialog-title">
        <header className="fin-dialog__header">
          <div>
            <h2 id="fin-dialog-title">{title}</h2>
            {description && <p>{description}</p>}
          </div>
          <button type="button" className="fin-icon-button" onClick={onClose} aria-label="Close dialog"><X size={18} /></button>
        </header>
        {children}
      </section>
    </div>
  )
}

const emptyStructure = {
  grade: '',
  tuitionFee: '',
  admissionFee: '',
  transportationFee: '',
  activityFee: '',
}

export function FeeStructureDialog({ structure, grades, onClose, onSave }) {
  const [values, setValues] = useState(() => structure ? { ...structure } : { ...emptyStructure })
  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  function submit(event) {
    event.preventDefault()
    if (!values.grade) {
      setError('Select a grade before saving the fee structure.')
      return
    }
    const fields = ['tuitionFee', 'admissionFee', 'transportationFee', 'activityFee']
    if (fields.some((field) => values[field] === '' || !Number.isFinite(Number(values[field])) || Number(values[field]) < 0)) {
      setError('Enter a valid zero or positive amount for every fee component.')
      return
    }
    const structureValues = Object.fromEntries(fields.map((field) => [field, Number(values[field])]))
    const totalAnnualFees = Object.values(structureValues).reduce((sum, amount) => sum + amount, 0)
    onSave({
      ...values,
      ...structureValues,
      totalAnnualFees,
    })
  }

  return (
    <DialogFrame
      title={structure ? 'Edit fee structure' : 'Add fee structure'}
      description="Set annual fee components for one grade. Amounts are illustrative."
      onClose={onClose}
    >
      <form className="fin-form" onSubmit={submit} noValidate>
        <label className="fin-field">
          <span>Grade <b>*</b></span>
          <select name="grade" value={values.grade} onChange={updateField} disabled={Boolean(structure)}>
            <option value="">Choose a grade</option>
            {grades.map((grade) => <option key={grade} value={grade}>{grade}</option>)}
          </select>
        </label>
        {[
          ['tuitionFee', 'Tuition fee'],
          ['admissionFee', 'Admission fee'],
          ['transportationFee', 'Transportation fee'],
          ['activityFee', 'Activity fee'],
        ].map(([name, label]) => (
          <label className="fin-field" key={name}>
            <span>{label} (₹) <b>*</b></span>
            <input name={name} type="number" min="0" step="1" value={values[name]} onChange={updateField} required />
          </label>
        ))}
        {error && <p className="fin-form-error" role="alert">{error}</p>}
        <div className="fin-dialog__actions">
          <button type="button" className="fin-button fin-button--outline" onClick={onClose}>Cancel</button>
          <button type="submit" className="fin-button fin-button--primary">Save fee structure</button>
        </div>
      </form>
    </DialogFrame>
  )
}

export function PaymentDialog({ studentRecords, defaultStudentId, onClose, onSave }) {
  const payableRecords = studentRecords.filter((record) => record.outstandingBalance > 0)
  const [values, setValues] = useState({
    studentId: payableRecords.some((record) => record.studentId === defaultStudentId)
      ? defaultStudentId
      : payableRecords[0]?.studentId ?? '',
    paymentDate: '2026-12-01',
    amount: '',
    method: feePaymentMethods[0],
    reference: '',
    notes: '',
  })
  const [error, setError] = useState('')
  const student = payableRecords.find((record) => record.studentId === values.studentId)

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  function submit(event) {
    event.preventDefault()
    const amount = Number(values.amount)
    if (!values.studentId || !values.paymentDate || !values.method || !values.reference.trim()) {
      setError('Complete the required payment fields.')
      return
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Enter a payment amount greater than zero.')
      return
    }
    if (!student || amount > student.outstandingBalance) {
      setError('Payment cannot exceed the student’s outstanding balance.')
      return
    }
    onSave({ ...values, amount, reference: values.reference.trim(), notes: values.notes.trim() })
  }

  return (
    <DialogFrame
      title="Record a payment"
      description="Record an illustrative payment only. No payment gateway is connected."
      onClose={onClose}
    >
      {payableRecords.length ? (
        <form className="fin-form" onSubmit={submit} noValidate>
          <label className="fin-field fin-field--full">
            <span>Student <b>*</b></span>
            <select name="studentId" value={values.studentId} onChange={(event) => {
              updateField(event)
              setError('')
            }}>
              {payableRecords.map((record) => (
                <option key={record.studentId} value={record.studentId}>
                  {record.studentName} · {record.studentId} · Balance {record.outstandingBalance.toLocaleString('en-IN')}
                </option>
              ))}
            </select>
          </label>
          <label className="fin-field">
            <span>Payment date <b>*</b></span>
            <input name="paymentDate" type="date" value={values.paymentDate} onChange={updateField} required />
          </label>
          <label className="fin-field">
            <span>Payment amount (₹) <b>*</b></span>
            <input name="amount" type="number" min="1" max={student?.outstandingBalance ?? undefined} step="1" value={values.amount} onChange={updateField} required />
          </label>
          <label className="fin-field">
            <span>Payment method <b>*</b></span>
            <select name="method" value={values.method} onChange={updateField}>
              {feePaymentMethods.map((method) => <option key={method} value={method}>{method}</option>)}
            </select>
          </label>
          <label className="fin-field">
            <span>Transaction reference <b>*</b></span>
            <input name="reference" type="text" maxLength="50" value={values.reference} onChange={updateField} required />
          </label>
          <label className="fin-field fin-field--full">
            <span>Payment notes</span>
            <textarea name="notes" rows="3" maxLength="240" value={values.notes} onChange={updateField} />
          </label>
          {student && <p className="fin-balance-note">Current outstanding balance: <strong>₹{student.outstandingBalance.toLocaleString('en-IN')}</strong></p>}
          {error && <p className="fin-form-error" role="alert">{error}</p>}
          <div className="fin-dialog__actions fin-field--full">
            <button type="button" className="fin-button fin-button--outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="fin-button fin-button--primary">Save payment</button>
          </div>
        </form>
      ) : (
        <div className="fin-empty-note">There are no outstanding balances to receive a payment against.</div>
      )}
    </DialogFrame>
  )
}

export function PaymentReceiptDialog({ payment, onClose }) {
  return (
    <DialogFrame
      title="Payment receipt"
      description="Illustrative receipt · not a tax invoice"
      onClose={onClose}
      className="fin-dialog--receipt"
    >
      <div className="fin-receipt">
        <div className="fin-receipt__brand">
          <span>H</span>
          <div><strong>Horizon International School</strong><small>School fee payment acknowledgement</small></div>
        </div>
        <div className="fin-receipt__title">
          <span>Payment receipt</span>
          <strong>{payment.id}</strong>
        </div>
        <dl>
          <div><dt>Student</dt><dd>{payment.studentName}</dd></div>
          <div><dt>Student ID</dt><dd>{payment.studentId}</dd></div>
          <div><dt>Grade</dt><dd>{payment.grade}</dd></div>
          <div><dt>Payment date</dt><dd>{payment.paymentDate}</dd></div>
          <div><dt>Payment method</dt><dd>{payment.method}</dd></div>
          <div><dt>Transaction reference</dt><dd>{payment.reference}</dd></div>
          <div className="fin-receipt__amount"><dt>Amount received</dt><dd>₹{payment.amount.toLocaleString('en-IN')}</dd></div>
          {payment.notes && <div><dt>Notes</dt><dd>{payment.notes}</dd></div>}
        </dl>
        <p>This receipt is a frontend demo record. It does not confirm a real payment.</p>
        <button type="button" className="fin-button fin-button--primary fin-receipt__print" onClick={() => window.print()}>
          Print receipt
        </button>
      </div>
    </DialogFrame>
  )
}
