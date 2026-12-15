import { Bell, ChevronDown, HelpCircle, Menu, MessageCircle, Pin, Plus, Search, Users, X } from 'lucide-react'
import { navGroups } from '../data/navigation'
import type { DashboardTheme, Page } from '../types'
import { ThemeSelector } from './ThemeSelector'

const logoUrl = `${import.meta.env.BASE_URL}images/logo-1121.png`

export function Sidebar({ page, open, onClose, navigate }: {
  page: Page
  open: boolean
  onClose: () => void
  navigate: (page: Page) => void
}) {
  const railItems = [
    navGroups[0].items[0],
    navGroups[0].items[1],
    navGroups[1].items[1],
    navGroups[0].items[3],
    navGroups[0].items[2],
    navGroups[0].items[4],
    navGroups[2].items[0],
    navGroups[4].items[3],
    navGroups[1].items[3],
    navGroups[4].items[0],
  ]

  return (
    <>
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><img src={logoUrl} alt="" /></div>
        </div>
        <button className="close-sidebar" onClick={onClose} aria-label="Close menu"><X /></button>
        <nav className="side-nav">
          {railItems.map(({ page: target, label, icon: Icon }) => (
            <button key={target} className={page === target ? 'active' : ''} onClick={() => navigate(target)} title={label}>
              <Icon size={21} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="profile-mini">
          <div className="avatar coral">UA</div>
          <div><strong>Your account</strong><span>Role pending</span></div>
          <ChevronDown size={15} />
        </div>
      </aside>
      {open && <button className="scrim" onClick={onClose} aria-label="Close menu" />}
    </>
  )
}

export function Header({ title, search, setSearch, onMenu, onCommunication, navigate, theme, setTheme }: {
  title: string
  search: string
  setSearch: (value: string) => void
  onMenu: () => void
  onCommunication: () => void
  navigate: (page: Page) => void
  theme: DashboardTheme
  setTheme: (theme: DashboardTheme) => void
}) {
  return (
    <>
      <header className="workspace-header">
        <button className="menu-button" onClick={onMenu} aria-label="Open menu"><Menu /></button>
        <div className="workspace-logo"><img src={logoUrl} alt="Red Chariots" /></div>
        <nav className="workspace-primary" aria-label={`${title} workspace`}>
          <button className="active" onClick={() => navigate('home')}>My Space</button>
          <button onClick={() => navigate('people')}>Team</button>
          <button onClick={() => navigate('organization')}>Organization</button>
        </nav>
        <div className="workspace-actions">
          <button className="workspace-add" aria-label="Create"><Plus size={21} /></button>
          <button className="workspace-icon" aria-label="Chat and call" onClick={onCommunication}><MessageCircle size={19} /></button>
          <label className="workspace-search">
            <Search size={18} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search people and modules" />
          </label>
          <button className="workspace-icon" aria-label="Notifications"><Bell size={19} /><i /></button>
          <ThemeSelector theme={theme} onChange={setTheme} />
          <div className="workspace-profile">UA</div>
        </div>
      </header>
      <nav className="workspace-tabs mobile-only" aria-label="Dashboard sections">
        <button className="active">Overview</button>
        <button>More</button>
      </nav>
    </>
  )
}

export function MobileNav({ page, navigate, onCommunication }: {
  page: Page
  navigate: (page: Page) => void
  onCommunication: () => void
}) {
  const items = [
    { page: 'home' as Page, label: 'My Pins', icon: Pin },
    { page: 'helpdesk' as Page, label: 'Chats', icon: MessageCircle },
    { page: 'people' as Page, label: 'Contacts', icon: Users },
    { page: 'helpdesk' as Page, label: 'Support Hub', icon: HelpCircle },
  ]

  return (
    <nav className="mobile-nav">
      {items.map(({ page: target, label, icon: Icon }, index) => (
        <button key={`${target}-${index}`} className={`${page === target ? 'active' : ''}${index === 3 ? ' support' : ''}`} onClick={() => index === 1 ? onCommunication() : navigate(target)}>
          <Icon size={21} /><span>{label}</span>
        </button>
      ))}
    </nav>
  )
}
