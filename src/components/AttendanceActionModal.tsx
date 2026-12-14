import { Camera, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { AttendanceAction, Employee } from '../types'
import { openDatePicker } from '../utils/datePicker'

export function AttendanceActionModal({ action, employees, onClose, onSubmit }: {
  action: AttendanceAction
  employees: Employee[]
  onClose: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>, photoUrl?: string) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [cameraReady, setCameraReady] = useState(false)
  const [photoUrl, setPhotoUrl] = useState<string>()

  useEffect(() => {
    let stream: MediaStream | undefined
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'user' } })
      .then((mediaStream) => {
        stream = mediaStream
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream
          videoRef.current.play().catch(() => undefined)
          setCameraReady(true)
        }
      })
      .catch(() => setCameraReady(false))

    return () => stream?.getTracks().forEach((track) => track.stop())
  }, [])

  const capturePhoto = () => {
    const video = videoRef.current
    if (!video) return
    const canvas = document.createElement('canvas')
    canvas.width = 320
    canvas.height = 240
    const context = canvas.getContext('2d')
    if (!context) return
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    setPhotoUrl(canvas.toDataURL('image/jpeg', 0.7))
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <form className="modal" onSubmit={(event) => onSubmit(event, photoUrl)} onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-title">
          <div><span>Digital attendance</span><h2>{action}</h2></div>
          <button type="button" onClick={onClose} aria-label="Close"><X /></button>
        </div>
        <div className="camera-panel">
          <video ref={videoRef} muted playsInline />
          {photoUrl && <img src={photoUrl} alt="Captured attendance" />}
          <button type="button" className="button secondary" onClick={capturePhoto} disabled={!cameraReady}>
            <Camera size={17} /> Capture photo
          </button>
          {!cameraReady && <small>Camera permission is required for face capture.</small>}
        </div>
        <div className="form-grid">
          <label>Employee<select name="employeeId" required>
            <option value="">Select employee</option>
            {employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.name}</option>)}
          </select></label>
          <label onClick={openDatePicker}>Date<input name="date" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} /></label>
          <label>Time<input name="time" type="time" required defaultValue={new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} /></label>
          {action.includes('Permission') && <label>Permission reason<textarea name="reason" required placeholder="Reason for permission" /></label>}
        </div>
        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button className="button primary" type="submit">{action}</button>
        </div>
      </form>
    </div>
  )
}
