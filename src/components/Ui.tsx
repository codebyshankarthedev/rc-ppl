import type { LucideIcon } from 'lucide-react'

export function Metric({ label, value, detail, tone, icon: Icon }: {
  label: string
  value: string
  detail: string
  tone: string
  icon: LucideIcon
}) {
  return (
    <article className="metric-card">
      <div className={`metric-icon ${tone}`}><Icon size={20} /></div>
      <div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>
    </article>
  )
}

export function QuickAction({ icon: Icon, label, detail, onClick }: {
  icon: LucideIcon
  label: string
  detail: string
  onClick: () => void
}) {
  return (
    <button className="quick-action" onClick={onClick}>
      <span><Icon size={20} /></span>
      <div><strong>{label}</strong><small>{detail}</small></div>
    </button>
  )
}

export function ActionItem({ icon: Icon, title, detail, status }: {
  icon: LucideIcon
  title: string
  detail: string
  status: string
}) {
  return (
    <div className="action-item">
      <div className="action-icon"><Icon size={18} /></div>
      <div><strong>{title}</strong><span>{detail}</span></div>
      <span className="status pending">{status}</span>
    </div>
  )
}
