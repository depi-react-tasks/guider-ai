import { useEffect, useRef, useState } from 'react'
import { getReply } from '../lib/chatBrain.js'
import { loadPlan } from '../lib/planner/client.js'

// The Guider assistant, on every page. It is the same chatbot service the
// team already runs (POST /api/chat), opened as a side panel in the site's
// own design instead of a separate site.
const SERVICE = (import.meta.env.VITE_CHAT_URL || 'https://guider-chatbot.onrender.com').replace(/\/$/, '') + '/api/chat'

const COPY = {
  en: {
    title: 'Guider Assistant',
    intro: 'Hello. Ask me about the platform, a city, places near your plan, or tell me about a problem.',
    placeholder: 'Type your message',
    send: 'Send',
    waking: 'Waking the assistant, this can take up to a minute on the free server…',
    offline: 'The AI is asleep, so this answer comes from the offline helper.',
    pick: 'Choose your language',
    open: 'Open the assistant',
    close: 'Close',
  },
  ar: {
    title: 'مساعد جايدر',
    intro: 'أهلاً بك. اسألني عن المنصة أو عن مدينة أو عن أماكن قريبة من خطتك، أو اكتب لي أي مشكلة.',
    placeholder: 'اكتب رسالتك',
    send: 'إرسال',
    waking: 'بصحّي المساعد، ممكن ياخد دقيقة على السيرفر المجاني…',
    offline: 'المساعد نايم دلوقتي، فالرد ده من المساعد المحلي.',
    pick: 'اختار اللغة',
    open: 'افتح المساعد',
    close: 'إغلاق',
  },
}

// What the assistant is told about the plan on screen, so its answers agree
// with it instead of inventing a different trip.
function planContext() {
  const plan = loadPlan()
  if (!plan || !plan.days) return ''
  const stops = plan.days.flatMap((day) => day.items.map((item) => item.title)).slice(0, 12)
  return `My current Guider plan is: ${plan.title}. Governorates: ${(plan.govs || []).join(', ')}. ${plan.days.length} days. Estimated budget ${plan.budget && plan.budget.total}. Stops: ${stops.join('; ')}.`
}

export default function AssistantWidget() {
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState('')
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [waking, setWaking] = useState(false)
  const [offline, setOffline] = useState(false)
  const listRef = useRef(null)
  const copy = COPY[lang || 'en']

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, busy, open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const start = (chosen) => {
    setLang(chosen)
    setMessages([{ from: 'ai', text: COPY[chosen].intro }])
  }

  const send = async (text) => {
    const body = (text || draft).trim()
    if (!body || busy) return
    const history = [
      ...(planContext() ? [{ who: 'user', text: planContext() }, { who: 'bot', text: 'Understood.' }] : []),
      ...messages.map((message) => ({ who: message.from === 'ai' ? 'bot' : 'user', text: message.text })),
      { who: 'user', text: body },
    ]
    setMessages((list) => [...list, { from: 'me', text: body }])
    setDraft('')
    setBusy(true)
    setOffline(false)
    const wakingTimer = setTimeout(() => setWaking(true), 6000)
    const controller = new AbortController()
    const stop = setTimeout(() => controller.abort(), 60000)
    try {
      const response = await fetch(SERVICE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history, lang: lang || 'en' }),
        signal: controller.signal,
      })
      const data = response.ok ? await response.json() : null
      if (data && data.text) {
        setMessages((list) => [...list, { from: 'ai', text: data.text }])
      } else {
        setOffline(true)
        setMessages((list) => [...list, { from: 'ai', text: getReply(body, lang || 'en') }])
      }
    } catch {
      setOffline(true)
      setMessages((list) => [...list, { from: 'ai', text: getReply(body, lang || 'en') }])
    } finally {
      clearTimeout(wakingTimer)
      clearTimeout(stop)
      setWaking(false)
      setBusy(false)
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={copy.open}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-ink md:bottom-6 md:right-6"
        >
          <span className="msym text-[20px]">chat</span>
          <span className="hidden sm:inline">Guider Assistant</span>
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={() => setOpen(false)} role="presentation">
          <section
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            onClick={(event) => event.stopPropagation()}
            aria-label={copy.title}
            className="flex h-full w-full flex-col border-l border-outline bg-card shadow-xl sm:max-w-[400px]"
          >
            <header className="flex items-center justify-between gap-2 bg-primary px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <span className="msym text-[20px] text-gold">auto_awesome</span>
                <h2 className="font-headline text-sm font-bold">{copy.title}</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={copy.close} className="rounded-full p-1 hover:bg-white/10">
                <span className="msym text-[20px]">close</span>
              </button>
            </header>

            {!lang ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
                <p className="text-sm font-semibold text-ink">{COPY.en.pick}</p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => start('ar')} className="btn-primary px-6">العربية</button>
                  <button type="button" onClick={() => start('en')} className="btn-outline px-6">English</button>
                </div>
              </div>
            ) : (
              <>
                <div ref={listRef} className="flex flex-1 flex-col gap-2 overflow-y-auto bg-surface px-4 py-4">
                  {messages.map((message, index) => (
                    <div key={index} className={message.from === 'ai' ? '' : 'flex justify-end'}>
                      <p
                        className={
                          message.from === 'ai'
                            ? 'max-w-[92%] rounded-lg border border-outline bg-card px-3 py-2 text-sm leading-6 text-ink'
                            : 'max-w-[85%] rounded-lg bg-teal px-3 py-2 text-sm leading-6 text-white'
                        }
                      >
                        {message.text}
                      </p>
                    </div>
                  ))}
                  {busy && <p className="text-xs text-ink-muted">{waking ? copy.waking : '…'}</p>}
                  {offline && !busy && <p className="text-xs text-ink-muted">{copy.offline}</p>}
                </div>

                <div className="flex items-end gap-2 border-t border-outline bg-card p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                  <textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && !event.shiftKey) {
                        event.preventDefault()
                        send()
                      }
                    }}
                    rows={1}
                    placeholder={copy.placeholder}
                    className="input max-h-28 flex-1 resize-none py-2 text-sm"
                  />
                  <button type="button" onClick={() => send()} disabled={busy} className="btn-primary shrink-0 px-4 py-2 text-sm">
                    {copy.send}
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </>
  )
}
