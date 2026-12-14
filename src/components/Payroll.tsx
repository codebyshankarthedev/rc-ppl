import { CircleDollarSign, Clock3, Download, WalletCards } from 'lucide-react'
import type { Employee } from '../types'
import { Metric } from './Ui'

export function Payroll({ employees }: { employees: Employee[] }) {
  return (
    <>
      <div className="page-heading"><div><span>December 2026</span><h2>Payroll</h2><p>Run payroll, review salary components and payment status.</p></div><button className="button primary"><Download size={17} /> Download payroll</button></div>
      <section className="metric-grid">
        <Metric label="Gross payroll" value="₹0" detail="0 employees" tone="blue" icon={CircleDollarSign} />
        <Metric label="Deductions" value="₹0" detail="No records" tone="coral" icon={WalletCards} />
        <Metric label="Net payroll" value="₹0" detail="No records" tone="green" icon={CircleDollarSign} />
        <Metric label="Pending" value="0" detail="No payments" tone="amber" icon={Clock3} />
      </section>
      <section className="panel table-panel">
        <div className="simple-table">
          <div className="simple-head"><span>Employee</span><span>Department</span><span>Net salary</span><span>Status</span></div>
          {employees.length ? employees.map((employee, index) => (
            <div className="simple-row" key={employee.id}>
              <span>{employee.name}</span><span>{employee.department}</span>
              <span>₹{(42000 + index * 4500).toLocaleString('en-IN')}</span>
              <span className={`status ${index === 2 ? 'pending' : 'approved'}`}>{index === 2 ? 'Pending' : 'Paid'}</span>
            </div>
          )) : <div className="empty-state">No payroll records yet.</div>}
        </div>
      </section>
    </>
  )
}
