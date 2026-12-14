import { ShieldCheck, Users } from 'lucide-react'

export function OnboardingScreen({ approved, onApprove }: {
  approved: boolean
  onApprove: () => void
}) {
  return (
    <>
      <div className="page-heading">
        <div><span>Employee onboarding</span><h2>Onboarding approval</h2><p>Employee details are unlocked only after an admin approves onboarding.</p></div>
        <button className="button primary" onClick={onApprove} disabled={approved}><ShieldCheck size={17} /> {approved ? 'Approved' : 'Approve onboarding'}</button>
      </div>
      <section className="approval-banner onboarding-status">
        <ShieldCheck size={24} />
        <div><strong>{approved ? 'Onboarding approved' : 'Admin approval pending'}</strong><p>{approved ? 'Employee details can now be added from the People screen.' : 'The selected admin will review and approve onboarding. No employee details are shown until approval.'}</p></div>
        <span className={approved ? 'approved' : ''}>{approved ? 'Approved' : 'Pending'}</span>
      </section>
      <section className="module-grid">
        <div className="panel feature-panel">
          <div className="panel-heading"><div><span>Onboarding flow</span><h3>Approval steps</h3></div></div>
          <div className="feature-grid">
            <div className="feature-static"><span>1</span><strong>Employee submits details</strong><small>Personal and employment information</small></div>
            <div className="feature-static"><span>2</span><strong>Admin reviews request</strong><small>Selected admin approves or rejects</small></div>
            <div className="feature-static"><span>3</span><strong>Employee profile is created</strong><small>Details become visible after approval</small></div>
            <div className="feature-static"><span>4</span><strong>Onboarding tasks start</strong><small>Documents, policies and introductions</small></div>
          </div>
        </div>
        <div className="panel action-panel">
          <div className="panel-heading"><div><span>Admin control</span><h3>Approval status</h3></div></div>
          <div className="action-list">
            <div className="action-item"><div className="action-icon"><Users size={18} /></div><div><strong>Admin assignment</strong><span>Choose the admin later</span></div><span className="status pending">Pending</span></div>
            <div className="action-item"><div className="action-icon"><ShieldCheck size={18} /></div><div><strong>Onboarding approval</strong><span>{approved ? 'Approved' : 'Waiting for admin approval'}</span></div><span className={`status ${approved ? 'approved' : 'pending'}`}>{approved ? 'Approved' : 'Pending'}</span></div>
          </div>
        </div>
      </section>
    </>
  )
}
