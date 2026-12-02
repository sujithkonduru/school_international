import { studentRecords } from './studentsData'
import { applicationGrades } from './admissionsData'

export const feePaymentMethods = ['Cash', 'Bank Transfer', 'Card', 'UPI', 'Cheque']
export const feePaymentStatuses = ['Paid', 'Partially Paid', 'Pending', 'Overdue']
export const feesStorageKey = 'horizon-admin-fees-v1'

const today = '2026-12-01'

export function getPaymentStatus(record, date = today) {
  if (record.outstandingBalance <= 0) return 'Paid'
  if (record.dueDate < date) return 'Overdue'
  if (record.amountPaid > 0) return 'Partially Paid'
  return 'Pending'
}

export const initialFeeStructures = applicationGrades.map((grade, index) => {
  const tuitionFee = grade === 'Early Years' ? 180000 : 205000 + (index - 1) * 6500
  const admissionFee = grade === 'Early Years' ? 25000 : 30000
  const transportationFee = grade === 'Early Years' ? 18000 : 24000
  const activityFee = 12000
  return {
    id: `FEE-${String(index + 1).padStart(3, '0')}`,
    grade,
    tuitionFee,
    admissionFee,
    transportationFee,
    activityFee,
    totalAnnualFees: tuitionFee + admissionFee + transportationFee + activityFee,
  }
})

const paidShares = [0.68, 0.42, 1, 0, 0.51, 0.76, 0.82, 0.63, 0.9, 0]
const dueDates = ['2026-12-15', '2026-11-15', '2026-12-15', '2026-11-20', '2026-12-15', '2026-12-15', '2026-11-15', '2026-12-15', '2026-12-15', '2026-11-20']
const paymentMethods = ['UPI', 'Bank Transfer', 'Card', 'Cash', 'Cheque', 'UPI', 'Bank Transfer', 'Card', 'UPI', 'Cash']

export const initialStudentFeeRecords = studentRecords.map((student, index) => {
  const structure = initialFeeStructures.find((item) => item.grade === student.grade)
  const totalFee = structure?.totalAnnualFees ?? 250000
  const amountPaid = Math.round(totalFee * paidShares[index % paidShares.length])
  const record = {
    studentId: student.id,
    studentName: student.name,
    grade: student.grade,
    totalFee,
    amountPaid,
    outstandingBalance: Math.max(0, totalFee - amountPaid),
    dueDate: dueDates[index % dueDates.length],
  }
  return { ...record, paymentStatus: getPaymentStatus(record) }
})

export const initialFeePayments = initialStudentFeeRecords
  .filter((record) => record.amountPaid > 0)
  .map((record, index) => ({
    id: `PAY-${String(index + 1).padStart(4, '0')}`,
    studentId: record.studentId,
    studentName: record.studentName,
    grade: record.grade,
    paymentDate: `2026-${String(8 + (index % 4)).padStart(2, '0')}-${String(5 + (index % 18)).padStart(2, '0')}`,
    amount: record.amountPaid,
    method: paymentMethods[index % paymentMethods.length],
    reference: `HZN-26-${String(501 + index)}`,
    notes: 'Illustrative term payment',
  }))

export const initialFeesState = {
  structures: initialFeeStructures,
  studentRecords: initialStudentFeeRecords,
  payments: initialFeePayments,
}
