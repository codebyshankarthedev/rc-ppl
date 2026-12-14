import { FileText, Layers3, LayoutDashboard, Plus } from 'lucide-react'
import type { ModuleDefinition } from '../types'
import { Metric } from './Ui'

export function ModuleScreen({ module, onAction }: {
  module: ModuleDefinition
  onAction: (action: string) => void
}) {
  return (
    <>
      <div className="page-heading">
        <div><span>Red Chariots People</span><h2>{module.title}</h2><p>{module.description}</p></div>
        <button className="button primary" onClick={() => onAction(module.actions[0])}><Plus size={17} /> {module.actions[0]}</button>
      </div>
      <section className="metric-grid module-metrics">
        {module.metrics.map((metric) => (
          <Metric key={metric.label} label={metric.label} value={metric.value} detail="Current overview" tone="coral" icon={LayoutDashboard} />
        ))}
      </section>
      <section className="module-grid">
        <div className="panel feature-panel">
          <div className="panel-heading"><div><span>Capabilities</span><h3>{module.title} features</h3></div></div>
          <div className="feature-grid">
            {module.features.map((feature, index) => (
              <button key={feature} onClick={() => onAction(feature)}>
                <span>{index + 1}</span><strong>{feature}</strong><small>Configure and manage</small>
              </button>
            ))}
          </div>
        </div>
        <div className="panel action-panel">
          <div className="panel-heading"><div><span>Quick actions</span><h3>Do more</h3></div></div>
          <div className="action-list">
            {module.actions.map((action, index) => (
              <button className="action-item module-action" key={action} onClick={() => onAction(action)}>
                <div className="action-icon"><Layers3 size={18} /></div>
                <div><strong>{action}</strong><span>{module.title} workflow</span></div>
                <span className="status approved">{index === 0 ? 'Start' : 'Open'}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="panel module-records">
        <div className="panel-heading"><div><span>Recent records</span><h3>{module.title} overview</h3></div><button onClick={() => onAction('Export report')}>Export</button></div>
        <div className="record-list">
          {module.rows.length ? module.rows.map((row) => (
            <div className="record-row" key={row.name}>
              <div className="record-icon"><FileText size={17} /></div>
              <div><strong>{row.name}</strong><span>{row.detail}</span></div>
              <span className="status approved">{row.status}</span>
            </div>
          )) : <div className="empty-state">No records yet.</div>}
        </div>
      </section>
    </>
  )
}
