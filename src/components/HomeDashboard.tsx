import { CalendarCheck, CalendarDays, Clock3, FileText, MessageCircle, Timer } from 'lucide-react'
import type { Employee, LeaveRequest, Page } from '../types'
import { ActionItem, QuickAction } from './Ui'

export function HomeDashboard({ employees, leaves, navigate }: {
  employees: Employee[]
  leaves: LeaveRequest[]
  navigate: (page: Page) => void
}) {
  const present = employees.filter((employee) => employee.status === 'Active').length
  const pendingLeaves = leaves.filter((leave) => leave.status === 'Pending')

  return (
    <>
      <div className="home-hero">
        <div><span>Red Chariots People</span><h2>Welcome to Red Chariots People</h2><p>Employee details appear only after onboarding is approved.</p></div>
        <div className="hero-actions">
          <button className="button secondary" onClick={() => navigate('attendance')}><Clock3 size={17} /> Check in</button>
          <button className="button primary" onClick={() => navigate('people')}><CalendarCheck size={17} /> Add employee</button>
        </div>
      </div>
      <section className="quick-grid">
        <QuickAction icon={CalendarCheck} label="Check in" detail="Mark attendance" onClick={() => navigate('attendance')} />
        <QuickAction icon={CalendarDays} label="Apply leave" detail="Submit time off" onClick={() => navigate('leave')} />
        <QuickAction icon={Timer} label="Log time" detail="Add timesheet" onClick={() => navigate('timesheets')} />
        <QuickAction icon={FileText} label="Upload document" detail="Employee files" onClick={() => navigate('documents')} />
        <QuickAction icon={MessageCircle} label="Ask HR" detail="Create support ticket" onClick={() => navigate('helpdesk')} />
      </section>
      <section className="overview-grid">
        <div className="panel action-panel">
          <div className="panel-heading"><div><span>My actions</span><h3>Action list</h3></div><button onClick={() => navigate('leave')}>View all</button></div>
          <div className="action-list">
            {pendingLeaves.length ? pendingLeaves.map((leave) => (
              <ActionItem key={leave.id} icon={CalendarDays} title="Leave request" detail={`${leave.type} leave · ${leave.days} day(s)`} status="Pending" />
            )) : <div className="empty-state compact">No pending actions.</div>}
          </div>
        </div>
        <div className="panel summary-panel">
          <div className="panel-heading"><div><span>Today</span><h3>Team summary</h3></div></div>
          <div className="summary-stats">
            <div><strong>{employees.length}</strong><span>Total employees</span></div>
            <div><strong>{present}</strong><span>Present</span></div>
            <div><strong>{employees.length - present}</strong><span>On leave</span></div>
            <div><strong>0%</strong><span>Attendance</span></div>
          </div>
          <div className="attendance-bar"><i style={{ width: '0%' }} /></div>
          <p>No attendance data yet.</p>
        </div>
      </section>
      <section className="overview-grid lower">
        <div className="panel">
          <div className="panel-heading"><div><span>Engagement</span><h3>Announcements</h3></div><button onClick={() => navigate('communication')}>View all</button></div>
          <div className="empty-state compact">No announcements yet.</div>
        </div>
        <div className="panel">
          <div className="panel-heading"><div><span>People</span><h3>Birthdays & anniversaries</h3></div><button onClick={() => navigate('people')}>Directory</button></div>
          <div className="empty-state compact">No birthdays or anniversaries yet.</div>
        </div>
      </section>
    </>
  )
}
