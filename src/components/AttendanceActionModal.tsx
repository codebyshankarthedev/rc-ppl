import { Camera, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { AttendanceAction, Employee } from '../types'
import { openDatePicker } from '../utils/datePicker'
import { matchEmployeeFace } from '../utils/faceRecognition'

export function AttendanceActionModal({ action, employees, onClose, onActionChange, onSubmit }: {
  action: AttendanceAction
  employees: Employee[]
  onClose: () => void
  onActionChange: (action: AttendanceAction) => void
  onSubmit: (event: FormEvent<HTMLFormElement>, photoUrl?: string) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [cameraReady, setCameraReady] = useState(false)
  const [photoUrl, setPhotoUrl] = useState<string>()
  const [recognizedEmployee, setRecognizedEmployee] = useState<Employee>()
  const [recognitionStatus, setRecognitionStatus] = useState('Camera is starting...')
  const [confidence, setConfidence] = useState(0)
  const [recognizedAt, setRecognizedAt] = useState('')

  useEffect(() => {
    let stream: MediaStream | undefined
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'user' } })
      .then((mediaStream) => {
        stream = mediaStream
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream
          videoRef.current.play().catch(() => undefined)
          setCameraReady(true)
          setRecognitionStatus('Looking for a registered face...')
        }
      })
      .catch(() => {
        setCameraReady(false)
        setRecognitionStatus('Camera permission is required.')
      })

    return () => stream?.getTracks().forEach((track) => track.stop())
  }, [])

  useEffect(() => {
    if (!cameraReady) return
    let active = true
    const recognize = async () => {
      const video = videoRef.current
      if (!video || !active) return
      try {
        const match = await matchEmployeeFace(video, employees)
        if (!active) return
        if (match) {
          setRecognizedEmployee(match.employee)
          setConfidence(match.confidence)
          setRecognizedAt(new Date().toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }))
          setRecognitionStatus(`Recognized ${match.employee.name}`)
        } else {
          setRecognizedEmployee(undefined)
          setConfidence(0)
          setRecognitionStatus('No matching employee face found.')
        }
      } catch {
        setRecognitionStatus('Face recognition model is loading...')
      }
    }
    const timer = window.setInterval(recognize, 900)
    recognize()
    return () => {
      active = false
      window.clearInterval(timer)
    }
  }, [cameraReady, employees])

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
        <div className="camera-panel face-recognition-panel">
          <video ref={videoRef} muted playsInline />
          {photoUrl && <img src={photoUrl} alt="Captured attendance" />}
          <button type="button" className="button secondary" onClick={capturePhoto} disabled={!cameraReady || !recognizedEmployee}>
            <Camera size={17} /> Capture verified photo
          </button>
          <small className={recognizedEmployee ? 'recognition-success' : ''}>{recognitionStatus}</small>
        </div>
        {recognizedEmployee && (
          <div className="recognized-employee">
            <div className="recognized-avatar">{recognizedEmployee.avatar}</div>
            <div>
              <strong>{recognizedEmployee.name}</strong>
              <span>{recognizedEmployee.employeeId ?? 'No employee ID'} · {recognizedEmployee.role}</span>
              <small>{recognizedEmployee.department} · {recognizedEmployee.email}</small>
              <small>Recognized at {recognizedAt}</small>
            </div>
            <div className="recognition-confidence">{confidence}% match</div>
          </div>
        )}
        <div className="form-grid">
          <label>Attendance action<select name="attendanceAction" value={action} onChange={(event) => onActionChange(event.target.value as AttendanceAction)}>
            <option>Check In</option>
            <option>Check Out</option>
            <option>Late Check-In (Permission)</option>
            <option>Early Check-Out (Permission)</option>
          </select></label>
          <input type="hidden" name="employeeId" value={recognizedEmployee?.id ?? ''} />
          <label onClick={openDatePicker}>Date<input name="date" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} /></label>
          <label>Time<input name="time" type="time" required defaultValue={new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} /></label>
          {action.includes('Permission') && <label>Permission reason<textarea name="reason" required placeholder="Reason for permission" /></label>}
        </div>
        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button className="button primary" type="submit" disabled={!recognizedEmployee}>{action}</button>
        </div>
      </form>
    </div>
  )
}
