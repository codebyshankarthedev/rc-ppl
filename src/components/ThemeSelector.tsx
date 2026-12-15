import { Check, Settings } from 'lucide-react'
import { useState } from 'react'
import { dashboardThemes } from '../data/themes'
import type { DashboardTheme } from '../types'

export function ThemeSelector({ theme, onChange }: {
  theme: DashboardTheme
  onChange: (theme: DashboardTheme) => void
}) {
  const [open, setOpen] = useState(false)
  const selected = dashboardThemes.find((option) => option.name === theme) ?? dashboardThemes[0]

  return (
    <div className="theme-selector">
      <button className="icon-button" onClick={() => setOpen((current) => !current)} aria-label="Choose dashboard color">
        <Settings size={19} />
        <i style={{ background: selected.brand }} />
      </button>
      {open && (
        <div className="theme-popover">
          <span>Dashboard color</span>
          <div>
            {dashboardThemes.map((option) => (
              <button
                key={option.name}
                onClick={() => {
                  onChange(option.name)
                  setOpen(false)
                }}
                aria-label={`Use ${option.label}`}
              >
                <i style={{ background: option.brand }} />
                <small>{option.label}</small>
                {option.name === theme && <Check size={14} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
