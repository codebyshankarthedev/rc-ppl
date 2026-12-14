import { Bell, ChevronDown, Menu, Search, X } from 'lucide-react'
import { mobileNavItems, navGroups } from '../data/navigation'
import type { DashboardTheme, Page } from '../types'
import { ThemeSelector } from './ThemeSelector'

export function Sidebar({ page, open, onClose, navigate }: {
  page: Page
  open: boolean
  onClose: () => void
  navigate: (page: Page) => void
}) {
  return (
    <>
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">RC</div>
          <div><strong>Red Chariots</strong><span>People</span></div>
        </div>
        <button className="close-sidebar" onClick={onClose} aria-label="Close menu"><X /></button>
        <nav className="side-nav">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <p>{group.label}</p>
              {group.items.map(({ page: target, label, icon: Icon }) => (
                <button key={target} className={page === target ? 'active' : ''} onClick={() => navigate(target)}>
                  <Icon size={18} /><span>{label}</span>
                </button>
              ))}
            </div>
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

export function Header({ title, search, setSearch, onMenu, theme, setTheme }: {
  title: string
  search: string
  setSearch: (value: string) => void
  onMenu: () => void
  theme: DashboardTheme
  setTheme: (theme: DashboardTheme) => void
}) {
  return (
    <header>
      <button className="menu-button" onClick={onMenu} aria-label="Open menu"><Menu /></button>
      <div className="header-title">
        <span>Red Chariots Event Management & Technologies</span>
        <h1>{title}</h1>
      </div>
      <div className="header-actions">
        <label className="global-search">
          <Search size={17} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search people and modules" />
        </label>
        <button className="icon-button" aria-label="Notifications"><Bell size={19} /><i /></button>
        <ThemeSelector theme={theme} onChange={setTheme} />
        <div className="avatar coral">UA</div>
      </div>
    </header>
  )
}

export function MobileNav({ page, navigate }: {
  page: Page
  navigate: (page: Page) => void
}) {
  return (
    <nav className="mobile-nav">
      {mobileNavItems.map(({ page: target, label, icon: Icon }) => (
        <button key={target} className={page === target ? 'active' : ''} onClick={() => navigate(target)}>
          <Icon size={21} /><span>{label}</span>
        </button>
      ))}
    </nav>
  )
}
