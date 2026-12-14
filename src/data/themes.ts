import type { DashboardTheme } from '../types'

export type ThemeOption = {
  name: DashboardTheme
  label: string
  brand: string
  dark: string
  soft: string
}

export const dashboardThemes: ThemeOption[] = [
  { name: 'red', label: 'Red Chariots', brand: '#e84b35', dark: '#c83a27', soft: '#fff0ed' },
  { name: 'blue', label: 'Ocean Blue', brand: '#4d78d4', dark: '#355fb9', soft: '#edf3ff' },
  { name: 'green', label: 'Fresh Green', brand: '#219653', dark: '#16763f', soft: '#e8f7ef' },
  { name: 'purple', label: 'Royal Purple', brand: '#7c5ce7', dark: '#6042c8', soft: '#f1edff' },
  { name: 'orange', label: 'Warm Orange', brand: '#e58a2f', dark: '#bf6819', soft: '#fff3e7' },
  { name: 'teal', label: 'Modern Teal', brand: '#149d98', dark: '#0c7472', soft: '#e5f7f6' },
]
