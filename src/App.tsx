import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Attendance } from './components/Attendance'
import { EmployeeModal } from './components/EmployeeModal'
import { Header, MobileNav, Sidebar } from './components/Shell'
import { HomeDashboard } from './components/HomeDashboard'
import { Leave } from './components/Leave'
import { ModuleScreen } from './components/ModuleScreen'
import { OnboardingScreen } from './components/OnboardingScreen'
import { Payroll } from './components/Payroll'
import { People } from './components/People'
import { moduleDefinitions } from './data/modules'
import { navGroups } from './data/navigation'
import type { Employee, LeaveRequest, Page } from './types'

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
  const [onboardingApproved, setOnboardingApproved] = useState<boolean>(() => readStored('rc-onboarding-approved-v2', false))
  const [search, setSearch] = useState('')
  const [showEmployeeModal, setShowEmployeeModal] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => localStorage.setItem('rc-employees-v2', JSON.stringify(employees)), [employees])
  useEffect(() => localStorage.setItem('rc-leaves-v2', JSON.stringify(leaves)), [leaves])
  useEffect(() => localStorage.setItem('rc-onboarding-approved-v2', JSON.stringify(onboardingApproved)), [onboardingApproved])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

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

  const addEmployee = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '')
    const initials = name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    setEmployees((current) => [
      ...current,
      {
        id: Date.now(),
        name,
        role: String(form.get('role') ?? ''),
        department: String(form.get('department') ?? ''),
        email: String(form.get('email') ?? ''),
        phone: String(form.get('phone') ?? ''),
        status: 'Active',
        joined: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        avatar: initials,
      },
    ])
    setShowEmployeeModal(false)
    setToast('Employee added')
  }

  const updateLeave = (id: number, status: LeaveRequest['status']) => {
    setLeaves((current) => current.map((leave) => leave.id === id ? { ...leave, status } : leave))
    setToast(`Leave request ${status.toLowerCase()}`)
  }

  const module = moduleDefinitions[page]
  const currentTitle = navGroups.flatMap((group) => group.items).find((item) => item.page === page)?.label ?? module?.title ?? 'Home'

  return (
    <div className="app-shell">
      <Sidebar page={page} open={sidebarOpen} onClose={() => setSidebarOpen(false)} navigate={navigate} />
      <main>
        <Header title={currentTitle} search={search} setSearch={setSearch} onMenu={() => setSidebarOpen(true)} />
        <div className="content">
          {page === 'home' && <HomeDashboard employees={employees} leaves={leaves} navigate={navigate} />}
          {page === 'people' && (
            <People
              employees={filteredEmployees}
              search={search}
              setSearch={setSearch}
              onboardingApproved={onboardingApproved}
              onAdd={() => setShowEmployeeModal(true)}
            />
          )}
          {page === 'attendance' && <Attendance />}
          {page === 'leave' && <Leave leaves={leaves} updateLeave={updateLeave} />}
          {page === 'payroll' && <Payroll employees={employees} />}
          {page === 'onboarding' && (
            <OnboardingScreen
              approved={onboardingApproved}
              onApprove={() => {
                setOnboardingApproved(true)
                setToast('Onboarding approved')
              }}
            />
          )}
          {module && page !== 'onboarding' && (
            <ModuleScreen module={module} onAction={(action) => setToast(action)} />
          )}
        </div>
      </main>
      <MobileNav page={page} navigate={navigate} />
      {showEmployeeModal && <EmployeeModal onClose={() => setShowEmployeeModal(false)} onSubmit={addEmployee} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default App
