import { Camera, Clock3, Ellipsis, HelpCircle, SlidersHorizontal } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { AttendanceRecord, Employee, LeaveRequest, Page, PermissionRecord } from '../types'

const logoUrl = `${import.meta.env.BASE_URL}images/logo-1121.png`
const defaultCoverUrl = 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1600&q=88'

function readImage(key: string, fallback: string) {
  try {
    return localStorage.getItem(key) || fallback
  } catch {
    return fallback
  }
}

export function HomeDashboard({ employees, leaves, attendanceRecords, permissions, navigate, onCheckIn }: {
  employees: Employee[]
  leaves: LeaveRequest[]
  attendanceRecords: AttendanceRecord[]
  permissions: PermissionRecord[]
  navigate: (page: Page) => void
  onCheckIn: () => void
}) {
  const [coverPhoto, setCoverPhoto] = useState(() => readImage('rc-cover-photo-v2', defaultCoverUrl))
  const [profilePhoto, setProfilePhoto] = useState(() => readImage('rc-profile-photo-v2', logoUrl))
  const [now, setNow] = useState(() => new Date())
  const [showWorkTotal, setShowWorkTotal] = useState(false)
  const todayIso = new Date().toISOString().slice(0, 10)
  const reportees = employees.length
    ? employees.slice(0, 3).map((employee, index) => {
      const leave = leaves.find((item) => item.employeeId === employee.id && item.status !== 'Rejected')
      const attendance = attendanceRecords.find((item) => item.employeeId === employee.id && item.date === todayIso)
      const permission = permissions.find((item) => item.employeeId === employee.id && item.date === todayIso)
      return {
        id: employee.employeeId ?? `S${index + 1}`,
        name: employee.name,
        status: leave ? `${leave.type} leave` : permission ? permission.type : attendance?.checkIn ? 'Checked-in' : 'Yet to check-in',
        avatar: employee.avatar,
      }
    })
    : []
  const profileName = employees[0]?.name ?? 'Shankar Shanmugam'
  const profileEmployeeId = employees[0]?.employeeId ?? '1'
  const indianHour = Number(new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    hourCycle: 'h23',
  }).format(new Date()))
  const greeting = indianHour < 12 ? 'Good Morning' : indianHour < 17 ? 'Good Afternoon' : indianHour < 21 ? 'Good Evening' : 'Good Night'
  const todayAttendance = attendanceRecords.filter((record) => record.date === todayIso)
  const totalMinutes = todayAttendance.reduce((total, record) => {
    if (!record.checkIn) return total
    const toMinutes = (time: string) => {
      const [hours, minutes] = time.split(':').map(Number)
      return hours * 60 + minutes
    }
    const end = record.checkOut ? toMinutes(record.checkOut) : now.getHours() * 60 + now.getMinutes()
    return total + Math.max(0, end - toMinutes(record.checkIn))
  }, 0)
  const workTotal = `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const updateImage = (event: React.ChangeEvent<HTMLInputElement>, key: string, setImage: (value: string) => void) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') return
      setImage(reader.result)
      try {
        localStorage.setItem(key, reader.result)
      } catch {
        setImage(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="workspace-dashboard">
      <section className="workspace-hero">
        <div
          className="workspace-hero-photo"
          style={{ backgroundImage: `linear-gradient(90deg, rgba(20,61,38,.78), rgba(20,61,38,.08) 55%, rgba(20,61,38,.2)), url("${coverPhoto}")` }}
        >
          <label className="cover-photo-edit" title="Change cover photo">
            <Camera size={17} />
            <input
              type="file"
              accept="image/*"
              onChange={(event) => updateImage(event, 'rc-cover-photo-v2', setCoverPhoto)}
            />
          </label>
        </div>
      </section>

      <section className="workspace-hero-cards">
        <article className="clock-card">
          <div className="clock-card-logo">
            <img src={profilePhoto} alt="Profile" />
            <label className="profile-photo-edit" title="Change profile photo">
              <Camera size={14} />
              <input
                type="file"
                accept="image/*"
                onChange={(event) => updateImage(event, 'rc-profile-photo-v2', setProfilePhoto)}
              />
            </label>
          </div>
          <div className="clock-card-person">
            <strong>{profileEmployeeId} - {profileName}</strong>
            <span>Yet to check-in</span>
          </div>
          <button className="clock-time" type="button" onClick={() => setShowWorkTotal((current) => !current)}>
            {showWorkTotal ? `Today: ${workTotal}` : now.toLocaleTimeString('en-IN', {
              timeZone: 'Asia/Kolkata',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false,
            })}
          </button>
          <button onClick={onCheckIn}>Check-in / Check-out</button>
        </article>
        <article className="activities-card">
          <header>
            <h3>Activities</h3>
            <div><Ellipsis size={18} /><SlidersHorizontal size={18} /></div>
          </header>
          <div className="activity-greeting">
            <div><strong>{greeting}</strong><span>{profileName}</span><small>Have a productive day!</small></div>
            <div className="greeting-sun" />
          </div>
          <div className="activity-reminder">
            <Clock3 size={20} />
            <div><strong>Check-in reminder</strong><span>Your shift has already started</span></div>
            <div><strong>General</strong><span>9:00 AM - 6:00 PM</span></div>
          </div>
          <div className="activity-schedule">
            <div><Clock3 size={20} /><strong>Work Schedule</strong></div>
            <p>13-Dec-2026 - 19-Dec-2026</p>
            <div className="activity-shift"><strong>General</strong><span>9:00 AM - 6:00 PM</span></div>
            <div className="activity-week">
              <span>Sun 13<small>Weekend</small></span>
              <span>Mon 14<small>Absent</small></span>
              <span>Tue 15</span>
              <span>Wed 16</span>
              <span>Thu 17</span>
              <span>Fri 18</span>
              <span>Sat 19<small>Weekend</small></span>
            </div>
          </div>
        </article>
      </section>

      {reportees.length > 0 && <section className="workspace-bottom-grid">
        {reportees.length > 0 && <article className="reportees-card">
          <header><h3>People</h3></header>
          <div className="reportee-list">
            {reportees.map((person, index) => (
              <div className="reportee-row" key={person.id}>
                <div className={`reportee-avatar avatar-${index}`}>{person.avatar}</div>
                <div><strong><span>{person.id}</span> · {person.name}</strong><small>{person.status}</small></div>
              </div>
            ))}
          </div>
          {employees.length > 3 && <button className="more-reportees">+{employees.length - 3} More</button>}
        </article>}
      </section>}

      <button className="support-hub" onClick={() => navigate('helpdesk')}>
        <HelpCircle size={20} />
        <span>Support hub</span>
      </button>
    </div>
  )
}
