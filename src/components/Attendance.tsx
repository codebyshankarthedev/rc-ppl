import { CalendarDays, ClipboardCheck, Clock3, Users } from 'lucide-react'
import { Metric } from './Ui'

export function Attendance() {
  const rows: string[][] = []

  return (
    <>
      <div className="page-heading"><div><span>Time tracking</span><h2>Attendance</h2><p>Check in, review shifts and manage daily attendance.</p></div><button className="button primary"><Clock3 size={17} /> Check in</button></div>
      <section className="metric-grid">
        <Metric label="Present" value="0" detail="No records yet" tone="green" icon={Users} />
        <Metric label="Late arrivals" value="0" detail="No records yet" tone="amber" icon={Clock3} />
        <Metric label="On leave" value="0" detail="No records yet" tone="coral" icon={CalendarDays} />
        <Metric label="Regularized" value="0" detail="No records yet" tone="blue" icon={ClipboardCheck} />
      </section>
      <section className="panel table-panel">
        <div className="simple-table">
          <div className="simple-head"><span>Employee</span><span>Check in</span><span>Check out</span><span>Hours</span><span>Status</span></div>
          {rows.length ? rows.map((row) => (
            <div className="simple-row" key={row[0]}>
              {row.map((cell, index) => index === 4
                ? <span key={cell} className={`status ${cell === 'Present' ? 'approved' : 'pending'}`}>{cell}</span>
                : <span key={cell}>{cell}</span>)}
            </div>
          )) : <div className="empty-state">No attendance records yet.</div>}
        </div>
      </section>
    </>
  )
}
