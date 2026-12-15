import { MessageCircle, Phone, PhoneOff, Send, Users, Video } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Conversation = {
  id: string
  name: string
  type: 'Private' | 'Group'
  unread?: number
}

export function CommunicationScreen() {
  const [conversations, setConversations] = useState<Conversation[]>([
    { id: 'general', name: 'General', type: 'Group', unread: 3 },
    { id: 'shankar', name: 'Shankar Shanmugam', type: 'Private' },
  ])
  const [activeId, setActiveId] = useState('general')
  const [messages, setMessages] = useState<Record<string, string[]>>({ general: [] })
  const [message, setMessage] = useState('')
  const [calling, setCalling] = useState(false)
  const [callMode, setCallMode] = useState<'voice' | 'video'>('voice')
  const videoRef = useRef<HTMLVideoElement>(null)
  const active = conversations.find((item) => item.id === activeId) ?? conversations[0]

  useEffect(() => {
    let stream: MediaStream | undefined
    if (!calling) return
    navigator.mediaDevices?.getUserMedia({ audio: true, video: callMode === 'video' })
      .then((mediaStream) => {
        stream = mediaStream
        if (videoRef.current && callMode === 'video') {
          videoRef.current.srcObject = mediaStream
          videoRef.current.play().catch(() => undefined)
        }
      })
      .catch(() => undefined)
    return () => stream?.getTracks().forEach((track) => track.stop())
  }, [calling, callMode])

  const addConversation = (type: 'Private' | 'Group') => {
    const name = window.prompt(type === 'Group' ? 'Group name' : 'Person name')
    if (!name?.trim()) return
    const id = `${type}-${Date.now()}`
    setConversations((current) => [...current, { id, name: name.trim(), type }])
    setMessages((current) => ({ ...current, [id]: [] }))
    setActiveId(id)
  }

  const sendMessage = () => {
    const value = message.trim()
    if (!value) return
    setMessages((current) => ({ ...current, [activeId]: [...(current[activeId] ?? []), value] }))
    setMessage('')
  }

  return (
    <div className="communication-screen">
      <div className="page-heading">
        <div><span>Internal communication</span><h2>Chats & calls</h2><p>Private and group conversations for your team.</p></div>
      </div>
      <section className="communication-screen-grid">
        <aside className="conversation-sidebar">
          <div className="conversation-heading">
            <strong>Conversations</strong>
            <div>
              <button onClick={() => addConversation('Private')} title="New private chat"><MessageCircle size={17} /></button>
              <button onClick={() => addConversation('Group')} title="New group"><Users size={17} /></button>
            </div>
          </div>
          {conversations.map((conversation) => (
            <button
              key={conversation.id}
              className={`conversation-item${conversation.id === activeId ? ' active' : ''}`}
              onClick={() => setActiveId(conversation.id)}
            >
              <span>{conversation.name.slice(0, 2).toUpperCase()}</span>
              <div><strong>{conversation.name}</strong><small>{conversation.type}</small></div>
              {conversation.unread && <b>{conversation.unread}</b>}
            </button>
          ))}
        </aside>
        <section className="conversation-panel">
          <header>
            <div><strong>{active.name}</strong><span>{active.type} conversation</span></div>
            <div className="conversation-actions">
              <button onClick={() => { setCallMode('voice'); setCalling(true) }} title="Voice call"><Phone size={18} /></button>
              <button onClick={() => { setCallMode('video'); setCalling(true) }} title="Video call"><Video size={18} /></button>
              {calling && <button className="end-call" onClick={() => setCalling(false)} title="End call"><PhoneOff size={18} /></button>}
            </div>
          </header>
          <div className="conversation-body">
            {calling && (
              <div className={`call-screen ${callMode}`}>
                {callMode === 'video' && <video ref={videoRef} muted playsInline />}
                <div><Phone size={32} /><strong>{callMode === 'video' ? 'Video call' : 'Voice call'} active</strong><span>{active.name}</span></div>
              </div>
            )}
            <div className="conversation-messages">
              {!messages[activeId]?.length && <small>Start a conversation with {active.name}.</small>}
              {messages[activeId]?.map((item, index) => <p key={`${item}-${index}`}>{item}</p>)}
            </div>
          </div>
          <div className="conversation-compose">
            <input value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => {
              if (event.key === 'Enter') sendMessage()
            }} placeholder={`Message ${active.name}`} />
            <button onClick={sendMessage} aria-label="Send message"><Send size={18} /></button>
          </div>
        </section>
      </section>
    </div>
  )
}
