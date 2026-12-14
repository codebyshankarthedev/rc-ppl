import { CalendarDays, Clock3, FileText, LogIn, LogOut, ShieldCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import type {
  AttendanceAction,
  AttendanceRecord,
  Employee,
  LeaveRequest,
  PermissionRecord,
} from '../types'
import { openDatePicker } from '../utils/datePicker'

type AttendanceView = 'daily' | '30days' | '90days'

export function Attendance({ employees, attendanceRecords, permissions, leaves, onAction, onApplyLeave }: {
  employees: Employee[]
  attendanceRecords: AttendanceRecord[]
  permissions: PermissionRecord[]
  leaves: LeaveRequest[]
  onAction: (action: AttendanceAction) => void
  onApplyLeave: () => void
}) {
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [view, setView] = useState<AttendanceView>('daily')
  const [showNotCheckedIn, setShowNotCheckedIn] = useState(false)

  const dateForRange = useMemo(() => {
    const selected = new Date(`${selectedDate}T00:00:00`)
    const days = view === '30days' ? 30 : view === '90days' ? 90 : 1
    selected.setDate(selected.getDate() - (days - 1))
    return selected.toISOString().slice(0, 10)
  }, [selectedDate, view])

  const filteredAttendance = useMemo(
    () => attendanceRecords.filter((record) =>
      view === 'daily'
        ? record.date === selectedDate
        : record.date >= dateForRange && record.date <= selectedDate,
    ),
    [attendanceRecords, dateForRange, selectedDate, view],
  )

  const filteredPermissions = useMemo(
    () => permissions.filter((permission) =>
      view === 'daily'
        ? permission.date === selectedDate
        : permission.date >= dateForRange && permission.date <= selectedDate,
    ),
    [permissions, dateForRange, selectedDate, view],
  )

  const checkedInIds = new Set(filteredAttendance.map((record) => record.employeeId))
  const onLeave = leaves.filter((leave) =>
    leave.status === 'Approved'
    && leave.from <= selectedDate
    && leave.to >= selectedDate,
  )
  const onLeaveIds = new Set(onLeave.map((leave) => leave.employeeId))
  const notCheckedIn = employees.filter((employee) =>
    !checkedInIds.has(employee.id) && !onLeaveIds.has(employee.id),
  )

  return (
    <>
      <div className="page-heading attendance-heading">
        <div><span>Digital attendance</span><h2>RC Attendance Records</h2><p>Daily clock-in intelligence, permissions, leave, and attendance analytics.</p></div>
        <div className="attendance-actions">
          <button className="button secondary" onClick={() => setView('90days')}><FileText size={17} /> Full Report</button>
          <button className="button primary" onClick={() => onAction('Check In')}><LogIn size={17} /> Check In</button>
          <button className="button secondary" onClick={() => onAction('Check Out')}><LogOut size={17} /> Check Out</button>
          <button className="button secondary" onClick={onApplyLeave}><CalendarDays size={17} /> Apply Leave</button>
        </div>
      </div>

      <section className="attendance-toolbar">
        <label onClick={openDatePicker}>Date<input type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} /></label>
        <div className="view-tabs">
          <button className={view === 'daily' ? 'active' : ''} onClick={() => setView('daily')}>Daily Log</button>
          <button className={view === '30days' ? 'active' : ''} onClick={() => setView('30days')}>Last 30 Days</button>
          <button className={view === '90days' ? 'active' : ''} onClick={() => setView('90days')}>Last 90 Days</button>
        </div>
      </section>

      <section className="attendance-grid">
        <article className="dashboard-card checked-in">
          <div><span>Checked-in</span><small>{view === 'daily' ? 'Today' : view === '30days' ? '30-day range' : '90-day range'}</small></div>
          <strong>{checkedInIds.size}</strong>
          <p>of {employees.length} employees</p>
          <button onClick={() => setShowNotCheckedIn((current) => !current)}>View not checked-in ({notCheckedIn.length})</button>
        </article>
        <article className="dashboard-card on-leave">
          <div><span>On Leave</span><small>Approved leave</small></div>
          <strong>{onLeave.length}</strong>
          <p>approved leaves</p>
          <CalendarDays size={28} />
        </article>
        <article className="dashboard-card permissions">
          <div><span>Permissions</span><small>Approved permission</small></div>
          <strong>{filteredPermissions.length}</strong>
          <p>permission records</p>
          <ShieldCheck size={28} />
        </article>
        <article className="dashboard-card scanner">
          <div><span>Live Scanner</span><small>Face recognition ready</small></div>
          <strong>5</strong>
          <p>attendance actions</p>
          <button onClick={() => onAction('Check In')}>Open scanner</button>
        </article>
      </section>

      {showNotCheckedIn && (
        <section className="panel attendance-list">
          <div className="panel-heading"><div><span>Attendance exception</span><h3>Not checked-in today</h3></div></div>
          <div className="employee-chip-list">
            {notCheckedIn.length ? notCheckedIn.map((employee) => <span key={employee.id}>{employee.name}</span>) : <small>Everyone has checked in or is on approved leave.</small>}
          </div>
        </section>
      )}

      <section className="attendance-content">
        <div className="panel attendance-table-panel">
          <div className="panel-heading"><div><span>Attendance log</span><h3>{view === 'daily' ? 'Daily records' : `${view === '30days' ? '30' : '90'}-day pattern`}</h3></div></div>
          <div className="attendance-table">
            <div className="attendance-head"><span>ID</span><span>Name</span><span>Timestamp</span><span>Status</span><span>Photo</span></div>
            {filteredAttendance.length ? filteredAttendance.map((record, index) => (
              <div className="attendance-row" key={record.id}>
                <span>{index + 1}</span>
                <strong>{record.employeeName}</strong>
                <span>{record.checkIn ?? '—'} · {record.date}</span>
                <span className={`status ${record.status === 'Late' ? 'pending' : 'approved'}`}>{record.status}</span>
                <span>{record.photoUrl ? <img src={record.photoUrl} alt={`${record.employeeName} attendance`} /> : '—'}</span>
              </div>
            )) : <div className="empty-state">No attendance records for this range.</div>}
          </div>
        </div>

        <div className="attendance-side">
          <div className="panel">
            <div className="panel-heading"><div><span>Leave</span><h3>On leave today</h3></div></div>
            <div className="attendance-side-list">
              {onLeave.length ? onLeave.map((leave) => (
                <div key={leave.id}><CalendarDays size={17} /><div><strong>{leave.employee}</strong><span>{leave.type} · {leave.days} day(s) · {leave.reason ?? 'Approved leave'}</span></div></div>
              )) : <div className="empty-state compact">No approved leave today.</div>}
            </div>
          </div>
          <div className="panel">
            <div className="panel-heading"><div><span>Permission</span><h3>Permission details</h3></div></div>
            <div className="permission-list">
              {filteredPermissions.length ? filteredPermissions.map((permission) => (
                <div key={permission.id}>
                  <div><strong>{permission.employeeName}</strong><span>{permission.type} · {permission.timing}</span></div>
                  <p>{permission.reason}</p>
                </div>
              )) : <div className="empty-state compact">No permission records.</div>}
            </div>
          </div>
        </div>
      </section>

      <section className="panel scanner-actions">
        <div className="panel-heading"><div><span>RC Digital Attendance</span><h3>Choose an action</h3></div></div>
        <div>
          <button onClick={() => onAction('Check In')}><LogIn size={18} /><span>Check In</span></button>
          <button onClick={() => onAction('Late Check-In (Permission)')}><Clock3 size={18} /><span>Late Check-In</span></button>
          <button onClick={() => onAction('Early Check-Out (Permission)')}><ShieldCheck size={18} /><span>Early Check-Out</span></button>
          <button onClick={() => onAction('Check Out')}><LogOut size={18} /><span>Check Out</span></button>
          <button onClick={onApplyLeave}><FileText size={18} /><span>Apply Leave</span></button>
        </div>
      </section>
    </>
  )
}
