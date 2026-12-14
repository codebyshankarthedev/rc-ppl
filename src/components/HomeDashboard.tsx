import { CalendarCheck, CalendarDays, Clock3, FileText, Gift, MessageCircle, Timer } from 'lucide-react'
import { governmentHolidays } from '../data/holidays'
import type { AttendanceRecord, Employee, LeaveRequest, Page } from '../types'
import { ActionItem, QuickAction } from './Ui'

export function HomeDashboard({ employees, leaves, attendanceRecords, navigate }: {
  employees: Employee[]
  leaves: LeaveRequest[]
  attendanceRecords: AttendanceRecord[]
  navigate: (page: Page) => void
}) {
  const today = new Date()
  const todayIso = today.toISOString().slice(0, 10)
  const monthDay = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  const present = attendanceRecords.filter((record) => record.date === todayIso).length
  const pendingLeaves = leaves.filter((leave) => leave.status === 'Pending')
  const celebrations = employees.flatMap((employee) => {
    const events: { id: string; name: string; label: string; detail: string }[] = []
    if (employee.dateOfBirth?.slice(5) === monthDay) {
      events.push({ id: `${employee.id}-birthday`, name: employee.name, label: 'Birthday', detail: 'Birthday today' })
    }
    if (employee.joiningDate?.slice(5) === monthDay) {
      const years = today.getFullYear() - Number(employee.joiningDate.slice(0, 4))
      events.push({
        id: `${employee.id}-anniversary`,
        name: employee.name,
        label: 'Work anniversary',
        detail: years > 0 ? `${years}-year work anniversary` : 'Work anniversary',
      })
    }
    return events
  })
  const currentYearHolidays = governmentHolidays.filter((holiday) => holiday.date.startsWith(String(today.getFullYear())))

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
      <section className="dashboard-details-grid">
        <div className="panel">
          <div className="panel-heading"><div><span>People</span><h3>Birthdays & anniversaries</h3></div><button onClick={() => navigate('people')}>Directory</button></div>
          <div className="celebration-list">
            {celebrations.length ? celebrations.map((event) => (
              <div key={event.id}>
                <div className="celebration-icon"><Gift size={18} /></div>
                <div><strong>{event.name}</strong><span>{event.label}</span><small>{event.detail}</small></div>
              </div>
            )) : <div className="empty-state compact">No birthdays or work anniversaries today.</div>}
          </div>
        </div>
        <div className="panel">
          <div className="panel-heading"><div><span>Calendar</span><h3>Government holidays</h3></div></div>
          <div className="holiday-list">
            {currentYearHolidays.map((holiday) => (
              <div key={holiday.date}>
                <time dateTime={holiday.date}>{new Date(`${holiday.date}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</time>
                <div><strong>{holiday.name}</strong><span>{holiday.category} holiday</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="panel-heading"><div><span>Work schedule</span><h3>General shift</h3></div></div>
          <div className="shift-list">
            <div><Clock3 size={18} /><div><strong>Monday – Friday</strong><span>9:30 AM – 6:00 PM</span></div></div>
            <div><Clock3 size={18} /><div><strong>Saturday</strong><span>9:30 AM – 1:00 PM</span></div></div>
            <div><CalendarDays size={18} /><div><strong>Sunday</strong><span>Weekly off</span></div></div>
          </div>
        </div>
      </section>
    </>
  )
}
