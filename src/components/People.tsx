import { Download, Plus, Search, ShieldCheck } from 'lucide-react'
import type { Employee } from '../types'

export function People({ employees, search, setSearch, onboardingApproved, onAdd }: {
  employees: Employee[]
  search: string
  setSearch: (value: string) => void
  onboardingApproved: boolean
  onAdd: () => void
}) {
  return (
    <>
      <div className="page-heading">
        <div><span>Employee management</span><h2>People</h2><p>Employee details can be added after admin approval.</p></div>
        <button className="button primary" onClick={onAdd} disabled={!onboardingApproved}><Plus size={17} /> Add employee</button>
      </div>
      {!onboardingApproved && (
        <div className="approval-banner">
          <ShieldCheck size={20} />
          <div><strong>Admin approval required</strong><p>Onboarding must be approved by the selected admin before employee details can be added.</p></div>
          <span>Pending</span>
        </div>
      )}
      <div className="tabs"><button className="active">All employees</button><button>Organization chart</button><button>Onboarding</button><button>Offboarding</button></div>
      <div className="toolbar">
        <label><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search employee, role or department" /></label>
        <button className="button secondary"><Download size={17} /> Export</button>
      </div>
      <section className="panel table-panel">
        <div className="employee-table">
          {employees.map((employee) => (
            <div className="employee-row" key={employee.id}>
              <div className="employee-person"><div className="avatar coral">{employee.avatar}</div><div><strong>{employee.name}</strong><span>{employee.email}</span></div></div>
              <div className="employee-meta"><span>{employee.role}</span><small>{employee.department}</small></div>
              <div className="employee-meta"><span>{employee.phone}</span><small>Joined {employee.joined}</small></div>
              <span className={`status ${employee.status === 'Active' ? 'approved' : 'pending'}`}>{employee.status}</span>
            </div>
          ))}
          {!employees.length && <div className="empty-state">{onboardingApproved ? 'No employee records yet.' : 'No employee details are available yet.'}</div>}
        </div>
      </section>
    </>
  )
}
