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
  id: number
  name: string
  role: string
  department: string
  email: string
  phone: string
  status: 'Active' | 'On Leave'
  joined: string
  avatar: string
}

export type LeaveRequest = {
  id: number
  employee: string
  type: 'Casual' | 'Sick' | 'Annual'
  from: string
  to: string
  days: number
  status: 'Pending' | 'Approved' | 'Rejected'
}

export type ModuleDefinition = {
  page: Page
  title: string
  description: string
  features: string[]
  actions: string[]
  metrics: { label: string; value: string }[]
  rows: { name: string; detail: string; status: string }[]
}
