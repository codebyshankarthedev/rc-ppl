export type Page =
  | 'home'
  | 'people'
  | 'recruitment'
  | 'onboarding'
  | 'offboarding'
  | 'organization'
  | 'attendance'
  | 'shifts'
  | 'leave'
  | 'timesheets'
  | 'helpdesk'
  | 'documents'
  | 'performance'
  | 'okr'
  | 'compensation'
  | 'learning'
  | 'payroll'
  | 'expenses'
  | 'engagement'
  | 'communication'
  | 'reports'
  | 'workflows'
  | 'integrations'
  | 'settings'

export type Employee = {
  id: string
  employeeId?: string
  name: string
  role: string
  department: string
  email: string
  phone: string
  status: 'Active' | 'On Leave'
  joined: string
  joiningDate?: string
  dateOfBirth?: string
  avatar: string
  faceUrl?: string
  faceDescriptor?: number[]
  fingerprintRegistered?: boolean
}

export type LeaveRequest = {
  id: string
  employeeId?: string
  employee: string
  type: 'Planned' | 'Unplanned' | 'LOP' | 'Comp Off'
  from: string
  to: string
  days: number
  status: 'Pending' | 'Approved' | 'Rejected'
  reason?: string
}

export type AttendanceRecord = {
  id: string
  employeeId: string
  employeeName: string
  date: string
  checkIn?: string
  checkOut?: string
  status: 'Present' | 'Late' | 'On Leave' | 'Absent'
  photoUrl?: string
}

export type PermissionRecord = {
  id: string
  employeeId: string
  employeeName: string
  date: string
  timing: string
  reason: string
  type: 'Late Check-In' | 'Early Check-Out'
}

export type DashboardTheme = 'red' | 'blue' | 'green' | 'purple' | 'orange' | 'teal'

export type DashboardSettings = {
  onboardingApproved: boolean
  dashboardTheme: DashboardTheme
}

export type AttendanceAction =
  | 'Check In'
  | 'Late Check-In (Permission)'
  | 'Early Check-Out (Permission)'
  | 'Check Out'

export type ModuleDefinition = {
  page: Page
  title: string
  description: string
  features: string[]
  actions: string[]
  metrics: { label: string; value: string }[]
  rows: { name: string; detail: string; status: string }[]
}
