import { Camera, Fingerprint, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { openDatePicker } from '../utils/datePicker'
import { detectFaceDescriptor } from '../utils/faceRecognition'

export function EmployeeModal({ onClose, onSubmit }: {
  onClose: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [faceUrl, setFaceUrl] = useState('')
  const [faceDescriptor, setFaceDescriptor] = useState<number[]>([])
  const [cameraReady, setCameraReady] = useState(false)
  const [fingerprintRegistered, setFingerprintRegistered] = useState(false)
  const [identityStatus, setIdentityStatus] = useState('')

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
      .catch(() => setIdentityStatus('Camera is unavailable. You can continue without face capture.'))
    return () => stream?.getTracks().forEach((track) => track.stop())
  }, [])

  const captureFace = async () => {
    const video = videoRef.current
    if (!video) return
    const canvas = document.createElement('canvas')
    canvas.width = 320
    canvas.height = 240
    const context = canvas.getContext('2d')
    if (!context) return
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    const captured = canvas.toDataURL('image/jpeg', 0.75)
    setFaceUrl(captured)
    setIdentityStatus('Analyzing face...')
    try {
      const descriptor = await detectFaceDescriptor(video)
      if (!descriptor) {
        setIdentityStatus('No clear face found. Move closer and try again.')
        return
      }
      setFaceDescriptor(Array.from(descriptor))
      setIdentityStatus('Face captured and enrolled.')
    } catch {
      setIdentityStatus('Face model could not load. Try again.')
    }
  }

  const registerFingerprint = async () => {
    if (!window.PublicKeyCredential || !navigator.credentials) {
      setIdentityStatus('Fingerprint registration is not supported on this browser.')
      return
    }
    try {
      const challenge = crypto.getRandomValues(new Uint8Array(32))
      const credential = await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: { name: 'Red Chariots People' },
          user: {
            id: crypto.getRandomValues(new Uint8Array(16)),
            name: 'internal-user',
            displayName: 'Internal employee',
          },
          pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
          authenticatorSelection: {
            authenticatorAttachment: 'platform',
            userVerification: 'required',
            residentKey: 'discouraged',
          },
          timeout: 60000,
          attestation: 'none',
        },
      })
      setFingerprintRegistered(Boolean(credential))
      setIdentityStatus('Fingerprint registered.')
    } catch {
      setIdentityStatus('Fingerprint registration was cancelled or unavailable.')
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <form className="modal" onSubmit={onSubmit} onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-title">
          <div><span>People</span><h2>Add employee</h2></div>
          <button type="button" onClick={onClose} aria-label="Close"><X /></button>
        </div>
        <div className="identity-enrollment">
          <div className="identity-heading"><Camera size={18} /><div><strong>Face recognition</strong><span>Primary attendance identity</span></div></div>
          <div className="identity-camera">
            <video ref={videoRef} muted playsInline />
            {faceUrl && <img src={faceUrl} alt="Captured face" />}
          </div>
          <button type="button" className="button secondary" onClick={captureFace} disabled={!cameraReady}>
            <Camera size={17} /> Capture face
          </button>
          <button type="button" className="button secondary" onClick={registerFingerprint}>
            <Fingerprint size={17} /> {fingerprintRegistered ? 'Fingerprint registered' : 'Register fingerprint (optional)'}
          </button>
          {identityStatus && <small className="identity-status">{identityStatus}</small>}
          <input type="hidden" name="faceUrl" value={faceUrl} />
          <input type="hidden" name="faceDescriptor" value={JSON.stringify(faceDescriptor)} />
          <input type="hidden" name="fingerprintRegistered" value={String(fingerprintRegistered)} />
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
