import { CalendarCheck, CalendarDays, Clock3, Plus, ShieldCheck } from 'lucide-react'
import type { LeaveRequest } from '../types'
import { Metric } from './Ui'

export function Leave({ leaves, updateLeave, onApplyLeave }: {
  leaves: LeaveRequest[]
  updateLeave: (id: string, status: LeaveRequest['status']) => void
  onApplyLeave: () => void
}) {
  return (
    <>
      <div className="page-heading"><div><span>Time off</span><h2>Leave</h2><p>Manage leave policies, balances and approvals.</p></div><button className="button primary" onClick={onApplyLeave}><Plus size={17} /> Apply leave</button></div>
      <section className="metric-grid">
        <Metric label="Planned leave" value="0 days" detail="No policy set" tone="green" icon={CalendarDays} />
        <Metric label="Unplanned leave" value="0 days" detail="No policy set" tone="coral" icon={ShieldCheck} />
        <Metric label="LOP / Comp Off" value="0 days" detail="No policy set" tone="blue" icon={CalendarCheck} />
        <Metric label="Pending" value="0" detail="No requests" tone="amber" icon={Clock3} />
      </section>
      <div className="tabs"><button className="active">Leave requests</button><button>Leave balances</button><button>Holiday calendar</button><button>Leave policies</button></div>
      <section className="panel table-panel">
        <div className="leave-list">
          {leaves.length ? leaves.map((leave) => (
            <div className="leave-row" key={leave.id}>
              <div className="avatar amber">{leave.employee.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div>
              <div className="leave-name"><strong>{leave.employee}</strong><span>{leave.type} leave</span></div>
              <div className="leave-dates"><strong>{leave.from} – {leave.to}</strong><span>{leave.days} day(s)</span></div>
              <span className={`status ${leave.status.toLowerCase()}`}>{leave.status}</span>
              <div className="leave-actions">
                {leave.status === 'Pending' && <>
                  <button onClick={() => updateLeave(leave.id, 'Approved')}>Approve</button>
                  <button onClick={() => updateLeave(leave.id, 'Rejected')}>Reject</button>
                </>}
              </div>
            </div>
          )) : <div className="empty-state">No leave requests yet.</div>}
        </div>
      </section>
    </>
  )
}
