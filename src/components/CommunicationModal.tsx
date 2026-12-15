import { MessageCircle, Phone, PhoneOff, Send, Video, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function CommunicationModal({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const [calling, setCalling] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    let stream: MediaStream | undefined
    if (!calling) return
    navigator.mediaDevices?.getUserMedia({ audio: true, video: true })
      .then((mediaStream) => {
        stream = mediaStream
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream
          videoRef.current.play().catch(() => undefined)
        }
      })
      .catch(() => undefined)
    return () => stream?.getTracks().forEach((track) => track.stop())
  }, [calling])

  const sendMessage = () => {
    const value = message.trim()
    if (!value) return
    setMessages((current) => [...current, value])
    setMessage('')
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal communication-modal" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-title">
          <div><span>Internal communication</span><h2>Chat & call</h2></div>
          <button type="button" onClick={onClose} aria-label="Close"><X /></button>
        </div>
        <div className="communication-layout">
          <div className="chat-panel">
            <div className="chat-heading"><MessageCircle size={18} /><strong>Team chat</strong></div>
            <div className="chat-messages">
              {!messages.length && <small>Start an internal conversation.</small>}
              {messages.map((item, index) => <p key={`${item}-${index}`}>{item}</p>)}
            </div>
            <div className="chat-input">
              <input value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => {
                if (event.key === 'Enter') sendMessage()
              }} placeholder="Type a message" />
              <button type="button" onClick={sendMessage} aria-label="Send"><Send size={18} /></button>
            </div>
          </div>
          <div className="call-panel">
            <div className="call-preview">
              {calling ? <video ref={videoRef} muted playsInline /> : <Phone size={34} />}
              <strong>{calling ? 'Internal call active' : 'Start an internal call'}</strong>
              <span>Camera and microphone are requested only when you start.</span>
            </div>
            <div className="call-actions">
              <button type="button" className="button primary" onClick={() => setCalling(true)} disabled={calling}><Video size={17} /> Start call</button>
              <button type="button" className="button secondary" onClick={() => setCalling(false)} disabled={!calling}><PhoneOff size={17} /> End call</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
