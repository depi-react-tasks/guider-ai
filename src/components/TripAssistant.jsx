import { useEffect, useRef, useState } from 'react'
import { getReply } from '../lib/chatBrain.js'

// The Guider assistant service that already runs as the standalone chatbot.
// It answers POST /api/chat with { history: [{who, text}], lang } -> { text }.
const SERVICE = 'https://guider-chatbot.onrender.com/api/chat'
const STANDALONE = 'https://guider-chatbot.onrender.com'
const CHIPS = ['Make more budget-friendly', 'Add hidden gems', 'Change Day 2']

export default function TripAssistant({ trip }) {
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Your trip is ready! What would you like to change?' },
  ])
  const [draft, setDraft] = useState('')
  const [waiting, setWaiting] = useState(false)
  const [online, setOnline] = useState(null) // null = untested, true/false after the first reply
  const listRef = useRef(null)

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, waiting])

  const history = messages.map((m) => ({ who: m.from === 'ai' ? 'bot' : 'user', text: m.text }))

  const askService = async (nextHistory) => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 9000)
    try {
      const res = await fetch(SERVICE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: nextHistory, lang: 'en' }),
        signal: controller.signal,
      })
      if (!res.ok) return null
      const data = await res.json()
      return data && data.text ? data.text : null
    } catch {
      return null
    } finally {
      clearTimeout(timer)
    }
  }

  const send = async (text) => {
    const body = (text || draft).trim()
    if (!body || waiting) return
    const nextHistory = [...history, { who: 'user', text: body }]
    setMessages((list) => [...list, { from: 'me', text: body }])
    setDraft('')
    setWaiting(true)
    const answer = await askService(nextHistory)
    setWaiting(false)
    if (answer) {
      setOnline(true)
      setMessages((list) => [...list, { from: 'ai', text: answer }])
    } else {
      setOnline(false)
      setMessages((list) => [...list, { from: 'ai', text: getReply(body, 'en'), offline: true }])
    }
  }

  return (
    <div id="trip-assistant" className="sticky top-24 flex flex-col overflow-hidden rounded-xl border border-teal/40 bg-card shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between gap-2 bg-primary px-4 py-3 text-primary-foreground">
        <div className="flex items-center gap-2">
          <span className="msym text-[18px] text-gold">auto_awesome</span>
          <h2 className="font-headline text-sm font-bold">AI Trip Assistant</h2>
        </div>
        <span className="rounded-full bg-teal px-2 py-0.5 text-[11px] font-semibold text-white">Context Active</span>
      </div>

      <div ref={listRef} className="flex max-h-80 flex-col gap-2 overflow-y-auto bg-surface px-4 py-4">
        {messages.map((m, i) => (
          <div key={i} className={m.from === 'ai' ? '' : 'flex justify-end'}>
            <p
              className={
                m.from === 'ai'
                  ? 'rounded-lg border border-outline bg-card px-3 py-2 text-sm text-ink'
                  : 'max-w-[85%] rounded-lg bg-teal px-3 py-2 text-sm text-white'
              }
            >
              {m.text}
            </p>
            {m.offline && (
              <p className="mt-1 w-full text-[11px] leading-relaxed text-ink-muted">
                Short answer from the offline version: the AI is not reachable right now.
              </p>
            )}
          </div>
        ))}
        {waiting && <p className="w-fit rounded-lg bg-card px-3 py-2 text-sm text-ink-soft">Typing...</p>}
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-outline bg-surface-low px-4 py-2">
        {CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => send(chip)}
            className="rounded-full border border-outline bg-card px-2.5 py-1 text-[11px] font-semibold text-ink hover:border-teal"
          >
            {chip}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
        className="flex items-center gap-2 border-t border-outline bg-card p-3"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask for a change..."
          className="flex-1 rounded border border-outline bg-surface px-3 py-2 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-teal"
        />
        <button type="submit" aria-label="Send" className="grid h-9 w-9 place-items-center rounded bg-primary text-primary-foreground">
          <span className="msym text-[18px]">send</span>
        </button>
      </form>

      <div className="border-t border-outline bg-card px-4 py-3 text-[11px] leading-relaxed text-ink-muted">
        <p>
          {online === true
            ? 'Interim assistant: answers come from the existing Guider chatbot service. They are informational and do not change this itinerary.'
            : online === false
              ? 'Interim assistant: offline Guider bot answers. They are informational and do not change this itinerary.'
              : 'Interim assistant for this trip. Answers are informational and do not change this itinerary.'}
          {' '}The AI planner is not live yet.
          {trip && trip.cities ? ' Trip context: ' + trip.cities + '.' : ''}
        </p>
        <a
          href={STANDALONE}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-1 font-semibold text-teal hover:underline"
        >
          <span className="msym text-[14px]">open_in_new</span> Open the standalone Guider chat (live AI)
        </a>
      </div>
    </div>
  )
}
