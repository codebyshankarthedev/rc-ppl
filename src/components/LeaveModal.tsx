import { X } from 'lucide-react'
import type { FormEvent } from 'react'
import type { Employee } from '../types'
import { openDatePicker } from '../utils/datePicker'

export function LeaveModal({ employees, onClose, onSubmit }: {
  employees: Employee[]
  onClose: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <form className="modal leave-modal" onSubmit={onSubmit} onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-title">
          <div><span>Leave</span><h2>Apply leave</h2></div>
          <button type="button" onClick={onClose} aria-label="Close"><X /></button>
        </div>
        <div className="form-grid leave-form-grid">
          <label>Employee<select name="employeeId" required>
            <option value="">Select employee</option>
            {employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.name}</option>)}
          </select></label>
          <label>Leave type<select name="type" required><option>Planned</option><option>Unplanned</option><option>LOP</option><option>Comp Off</option></select></label>
          <label onClick={openDatePicker}>From<input name="from" type="date" required /></label>
          <label onClick={openDatePicker}>To<input name="to" type="date" required /></label>
          <label className="full-field">Reason<textarea name="reason" required placeholder="Reason for leave" /></label>
        </div>
        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button className="button primary" type="submit">Submit leave</button>
        </div>
      </form>
    </div>
  )
}
