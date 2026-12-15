import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Attendance } from './components/Attendance'
import { AttendanceActionModal } from './components/AttendanceActionModal'
import { CommunicationScreen } from './components/CommunicationScreen'
import { EmployeeModal } from './components/EmployeeModal'
import { Header, MobileNav, Sidebar } from './components/Shell'
import { HomeDashboard } from './components/HomeDashboard'
import { Leave } from './components/Leave'
import { LeaveModal } from './components/LeaveModal'
import { ModuleScreen } from './components/ModuleScreen'
import { OnboardingScreen } from './components/OnboardingScreen'
import { Payroll } from './components/Payroll'
import { People } from './components/People'
import { moduleDefinitions } from './data/modules'
import { navGroups } from './data/navigation'
import { dashboardThemes } from './data/themes'
import { ensureFirebaseAuth, isFirebaseConfigured } from './firebase'
import {
  createAttendance,
  createEmployee,
  createLeave,
  createPermission,
  saveDashboardSettings,
  subscribeAttendance,
  subscribeDashboardSettings,
  subscribeEmployees,
  subscribeLeaves,
  subscribePermissions,
  updateAttendance,
  updateLeaveStatus,
} from './services/firebaseData'
import type {
  AttendanceAction,
  AttendanceRecord,
  DashboardTheme,
  Employee,
  LeaveRequest,
  Page,
  PermissionRecord,
} from './types'

function readStored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [employees, setEmployees] = useState<Employee[]>(() => readStored('rc-employees-v2', []))
  const [leaves, setLeaves] = useState<LeaveRequest[]>(() => readStored('rc-leaves-v2', []))
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => readStored('rc-attendance-v2', []))
  const [permissions, setPermissions] = useState<PermissionRecord[]>(() => readStored('rc-permissions-v2', []))
  const [onboardingApproved, setOnboardingApproved] = useState<boolean>(() => readStored('rc-onboarding-approved-v2', false))
  const [dashboardTheme, setDashboardTheme] = useState<DashboardTheme>(() => readStored('rc-dashboard-theme-v2', 'red'))
  const [search, setSearch] = useState('')
  const [showEmployeeModal, setShowEmployeeModal] = useState(false)
  const [showLeaveModal, setShowLeaveModal] = useState(false)
  const [attendanceAction, setAttendanceAction] = useState<AttendanceAction>()
  const [toast, setToast] = useState('')

  useEffect(() => localStorage.setItem('rc-employees-v2', JSON.stringify(employees)), [employees])
  useEffect(() => localStorage.setItem('rc-leaves-v2', JSON.stringify(leaves)), [leaves])
  useEffect(() => localStorage.setItem('rc-attendance-v2', JSON.stringify(attendanceRecords)), [attendanceRecords])
  useEffect(() => localStorage.setItem('rc-permissions-v2', JSON.stringify(permissions)), [permissions])
  useEffect(() => localStorage.setItem('rc-onboarding-approved-v2', JSON.stringify(onboardingApproved)), [onboardingApproved])
  useEffect(() => localStorage.setItem('rc-dashboard-theme-v2', JSON.stringify(dashboardTheme)), [dashboardTheme])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const theme = dashboardThemes.find((option) => option.name === dashboardTheme) ?? dashboardThemes[0]
    document.documentElement.style.setProperty('--brand', theme.brand)
    document.documentElement.style.setProperty('--brand-dark', theme.dark)
    document.documentElement.style.setProperty('--brand-soft', theme.soft)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.brand)
  }, [dashboardTheme])

  useEffect(() => {
    if (!isFirebaseConfigured) return
    let cancelled = false
    const unsubscribes: (() => void)[] = []

    ensureFirebaseAuth()
      .then(() => {
        if (cancelled) return
        unsubscribes.push(
          subscribeEmployees(setEmployees, (error) => setToast(error.message)),
          subscribeLeaves(setLeaves, (error) => setToast(error.message)),
          subscribeAttendance(setAttendanceRecords, (error) => setToast(error.message)),
          subscribePermissions(setPermissions, (error) => setToast(error.message)),
          subscribeDashboardSettings((settings) => {
            if (typeof settings.onboardingApproved === 'boolean') setOnboardingApproved(settings.onboardingApproved)
            if (settings.dashboardTheme) setDashboardTheme(settings.dashboardTheme)
          }, (error) => setToast(error.message)),
        )
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : 'Firebase authentication failed.'
        setToast(message)
      })

    return () => {
      cancelled = true
      unsubscribes.forEach((unsubscribe) => unsubscribe())
    }
  }, [])

  const filteredEmployees = useMemo(
    () => employees.filter((employee) =>
      `${employee.name} ${employee.role} ${employee.department}`.toLowerCase().includes(search.toLowerCase()),
    ),
    [employees, search],
  )

  const navigate = (next: Page) => {
    setPage(next)
    setSidebarOpen(false)
  }

  const addEmployee = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '')
    const dateOfBirth = String(form.get('dateOfBirth') ?? '')
    const joiningDate = String(form.get('joiningDate') ?? '')
    const initials = name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    const employee = {
      employeeId: String(form.get('employeeId') ?? ''),
      name,
      role: String(form.get('role') ?? ''),
      department: String(form.get('department') ?? ''),
      email: String(form.get('email') ?? ''),
      phone: String(form.get('phone') ?? ''),
      status: 'Active' as const,
      joined: joiningDate
        ? new Date(`${joiningDate}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
        : new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      joiningDate,
      dateOfBirth,
      avatar: initials,
      faceUrl: String(form.get('faceUrl') ?? ''),
      faceDescriptor: JSON.parse(String(form.get('faceDescriptor') ?? '[]')) as number[],
      fingerprintRegistered: form.get('fingerprintRegistered') === 'true',
    }

    try {
      if (isFirebaseConfigured) {
        await createEmployee(employee)
      } else {
        setEmployees((current) => [...current, { id: Date.now().toString(), ...employee }])
      }
    } catch (error) {
      setToast(error instanceof Error ? error.message : 'Employee could not be added.')
      return
    }
    setShowEmployeeModal(false)
    setToast('Employee added')
  }

  const updateLeave = async (id: string, status: LeaveRequest['status']) => {
    try {
      if (isFirebaseConfigured) {
        await updateLeaveStatus(id, status)
      } else {
        setLeaves((current) => current.map((leave) => leave.id === id ? { ...leave, status } : leave))
      }
    } catch (error) {
      setToast(error instanceof Error ? error.message : 'Leave status could not be updated.')
      return
    }
    setToast(`Leave request ${status.toLowerCase()}`)
  }

  const addLeave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const employeeId = String(form.get('employeeId') ?? '')
    const employee = employees.find((item) => item.id === employeeId)
    const from = String(form.get('from') ?? '')
    const to = String(form.get('to') ?? '')
    const dayMs = 24 * 60 * 60 * 1000
    const days = Math.max(1, Math.round((new Date(to).getTime() - new Date(from).getTime()) / dayMs) + 1)
    const leave = {
      employeeId,
      employee: employee?.name ?? 'Employee',
      type: String(form.get('type') ?? 'Planned') as LeaveRequest['type'],
      from,
      to,
      days,
      status: 'Pending' as const,
      reason: String(form.get('reason') ?? ''),
    }

    try {
      if (isFirebaseConfigured) {
        await createLeave(leave)
      } else {
        setLeaves((current) => [...current, { id: Date.now().toString(), ...leave }])
      }
    } catch (error) {
      setToast(error instanceof Error ? error.message : 'Leave could not be submitted.')
      return
    }
    setShowLeaveModal(false)
    setToast('Leave submitted')
  }

  const saveAttendanceAction = async (event: FormEvent<HTMLFormElement>, photoUrl?: string) => {
    event.preventDefault()
    if (!attendanceAction) return
    const form = new FormData(event.currentTarget)
    const employeeId = String(form.get('employeeId') ?? '')
    const employee = employees.find((item) => item.id === employeeId)
    const date = String(form.get('date') ?? '')
    const time = String(form.get('time') ?? '')
    const reason = String(form.get('reason') ?? '')
    const employeeName = employee?.name ?? 'Employee'

    try {
      if (attendanceAction === 'Check In' || attendanceAction === 'Late Check-In (Permission)') {
        const record = {
          employeeId,
          employeeName,
          date,
          checkIn: time,
          status: attendanceAction === 'Late Check-In (Permission)' ? 'Late' as const : 'Present' as const,
          photoUrl,
        }
        if (isFirebaseConfigured) {
          await createAttendance(record)
        } else {
          setAttendanceRecords((current) => [...current, { id: Date.now().toString(), ...record }])
        }
      } else {
        const existing = attendanceRecords.find((record) => record.employeeId === employeeId && record.date === date)
        const update = { checkOut: time, photoUrl: photoUrl ?? existing?.photoUrl }
        if (isFirebaseConfigured && existing) {
          await updateAttendance(existing.id, update)
        } else if (isFirebaseConfigured) {
          await createAttendance({
            employeeId,
            employeeName,
            date,
            checkOut: time,
            status: 'Present',
            photoUrl,
          })
        } else if (existing) {
          setAttendanceRecords((current) => current.map((record) =>
            record.id === existing.id ? { ...record, ...update } : record,
          ))
        } else {
          setAttendanceRecords((current) => [
            ...current,
            { id: Date.now().toString(), employeeId, employeeName, date, checkOut: time, status: 'Present', photoUrl },
          ])
        }
      }

      if (attendanceAction.includes('Permission')) {
        const permission = {
          employeeId,
          employeeName,
          date,
          timing: time,
          reason,
          type: attendanceAction === 'Late Check-In (Permission)' ? 'Late Check-In' as const : 'Early Check-Out' as const,
        }
        if (isFirebaseConfigured) {
          await createPermission(permission)
        } else {
          setPermissions((current) => [...current, { id: Date.now().toString(), ...permission }])
        }
      }
    } catch (error) {
      setToast(error instanceof Error ? error.message : 'Attendance action could not be saved.')
      return
    }
    setAttendanceAction(undefined)
    setToast(`${attendanceAction} saved`)
  }

  const changeTheme = async (theme: DashboardTheme) => {
    setDashboardTheme(theme)
    if (isFirebaseConfigured) {
      try {
        await saveDashboardSettings({ dashboardTheme: theme })
      } catch (error) {
        setToast(error instanceof Error ? error.message : 'Dashboard color could not be saved.')
      }
    }
  }

  const approveOnboarding = async () => {
    setOnboardingApproved(true)
    if (isFirebaseConfigured) {
      try {
        await saveDashboardSettings({ onboardingApproved: true })
      } catch (error) {
        setToast(error instanceof Error ? error.message : 'Onboarding approval could not be saved.')
        return
      }
    }
    setToast('Onboarding approved')
  }

  const module = moduleDefinitions[page]
  const currentTitle = navGroups.flatMap((group) => group.items).find((item) => item.page === page)?.label ?? module?.title ?? 'Home'

  return (
    <div className="app-shell">
      <Sidebar page={page} open={sidebarOpen} onClose={() => setSidebarOpen(false)} navigate={navigate} />
      <main>
        <Header
          title={currentTitle}
          search={search}
          setSearch={setSearch}
          onMenu={() => setSidebarOpen(true)}
          onCommunication={() => navigate('communication')}
          navigate={navigate}
          theme={dashboardTheme}
          setTheme={changeTheme}
        />
        <div className={page === 'home' ? 'content target-content' : 'content'}>
          {page === 'home' && (
            <HomeDashboard
              employees={employees}
              leaves={leaves}
              attendanceRecords={attendanceRecords}
              permissions={permissions}
              navigate={navigate}
              onCheckIn={() => setAttendanceAction('Check In')}
            />
          )}
          {page === 'people' && (
            <People
              employees={filteredEmployees}
              search={search}
              setSearch={setSearch}
              onAdd={() => setShowEmployeeModal(true)}
            />
          )}
          {page === 'attendance' && (
            <Attendance
              employees={employees}
              attendanceRecords={attendanceRecords}
              permissions={permissions}
              leaves={leaves}
              onAction={setAttendanceAction}
              onApplyLeave={() => setShowLeaveModal(true)}
            />
          )}
          {page === 'leave' && <Leave leaves={leaves} updateLeave={updateLeave} onApplyLeave={() => setShowLeaveModal(true)} />}
          {page === 'communication' && <CommunicationScreen />}
          {page === 'payroll' && <Payroll employees={employees} />}
          {page === 'onboarding' && (
            <OnboardingScreen
              approved={onboardingApproved}
              onApprove={approveOnboarding}
            />
          )}
          {module && page !== 'onboarding' && page !== 'communication' && (
            <ModuleScreen module={module} onAction={(action) => setToast(action)} />
          )}
        </div>
      </main>
      <MobileNav page={page} navigate={navigate} onCommunication={() => navigate('communication')} />
      {showEmployeeModal && <EmployeeModal onClose={() => setShowEmployeeModal(false)} onSubmit={addEmployee} />}
      {showLeaveModal && <LeaveModal employees={employees} onClose={() => setShowLeaveModal(false)} onSubmit={addLeave} />}
      {attendanceAction && (
        <AttendanceActionModal
          action={attendanceAction}
          employees={employees}
          onClose={() => setAttendanceAction(undefined)}
          onActionChange={setAttendanceAction}
          onSubmit={saveAttendanceAction}
        />
      )}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default App
