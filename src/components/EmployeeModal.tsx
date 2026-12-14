import { X } from 'lucide-react'
import type { FormEvent } from 'react'
import { openDatePicker } from '../utils/datePicker'

export function EmployeeModal({ onClose, onSubmit }: {
  onClose: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <form className="modal" onSubmit={onSubmit} onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-title">
          <div><span>People</span><h2>Add employee</h2></div>
          <button type="button" onClick={onClose} aria-label="Close"><X /></button>
        </div>
        <div className="form-grid">
          <label>Full name<input name="name" required placeholder="Employee name" /></label>
          <label>Role<input name="role" required placeholder="Event manager" /></label>
          <label>Department<select name="department" required><option>Operations</option><option>Creative</option><option>Accounts</option><option>Finance</option><option>Sales</option></select></label>
          <label>Email<input name="email" type="email" required placeholder="name@redchariots.com" /></label>
          <label>Phone<input name="phone" required placeholder="+91 98765 43210" /></label>
          <label>Employee ID<input name="employeeId" placeholder="RC-001" /></label>
          <label onClick={openDatePicker}>Date of birth<input name="dateOfBirth" type="date" required /></label>
          <label onClick={openDatePicker}>Joining date<input name="joiningDate" type="date" required /></label>
        </div>
        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button className="button primary" type="submit">Add employee</button>
        </div>
      </form>
    </div>
  )
}
