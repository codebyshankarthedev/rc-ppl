import {
  CalendarCheck,
  CalendarDays,
  ChartNoAxesColumn,
  CircleDollarSign,
  ClipboardCheck,
  Clock3,
  FileText,
  GraduationCap,
  Home,
  Layers3,
  MessageCircle,
  Plug,
  Settings,
  ShieldCheck,
  Sparkles,
  Timer,
  UserPlus,
  Users,
  UsersRound,
  WalletCards,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Page } from '../types'

export type NavigationItem = {
  page: Page
  label: string
  icon: LucideIcon
}

export const navGroups: { label: string; items: NavigationItem[] }[] = [
  {
    label: 'My workspace',
    items: [
      { page: 'home', label: 'Home', icon: Home },
      { page: 'people', label: 'People', icon: Users },
      { page: 'attendance', label: 'Attendance', icon: CalendarCheck },
      { page: 'leave', label: 'Leave', icon: CalendarDays },
      { page: 'timesheets', label: 'Timesheets', icon: Timer },
    ],
  },
  {
    label: 'Manage',
    items: [
      { page: 'recruitment', label: 'Recruitment', icon: UserPlus },
      { page: 'onboarding', label: 'Onboarding', icon: ClipboardCheck },
      { page: 'offboarding', label: 'Offboarding', icon: ShieldCheck },
      { page: 'organization', label: 'Organization', icon: UsersRound },
      { page: 'shifts', label: 'Shifts', icon: Clock3 },
      { page: 'helpdesk', label: 'HR Help Desk', icon: MessageCircle },
      { page: 'documents', label: 'Documents', icon: FileText },
    ],
  },
  {
    label: 'Grow',
    items: [
      { page: 'performance', label: 'Performance', icon: ChartNoAxesColumn },
      { page: 'okr', label: 'OKRs', icon: Sparkles },
      { page: 'compensation', label: 'Compensation', icon: CircleDollarSign },
      { page: 'learning', label: 'Learning', icon: GraduationCap },
    ],
  },
  {
    label: 'Pay & engage',
    items: [
      { page: 'payroll', label: 'Payroll', icon: WalletCards },
      { page: 'expenses', label: 'Expenses', icon: CircleDollarSign },
      { page: 'engagement', label: 'Engagement', icon: UsersRound },
      { page: 'communication', label: 'Communication', icon: MessageCircle },
    ],
  },
  {
    label: 'Configure',
    items: [
      { page: 'reports', label: 'Reports', icon: ChartNoAxesColumn },
      { page: 'workflows', label: 'Workflows', icon: Workflow },
      { page: 'integrations', label: 'Integrations', icon: Plug },
      { page: 'settings', label: 'Settings', icon: Settings },
    ],
  },
]

export const mobileNavItems: NavigationItem[] = [
  { page: 'home', label: 'Home', icon: Home },
  { page: 'people', label: 'People', icon: Users },
  { page: 'attendance', label: 'Time', icon: CalendarCheck },
  { page: 'leave', label: 'Leave', icon: CalendarDays },
  { page: 'settings', label: 'More', icon: Layers3 },
]
