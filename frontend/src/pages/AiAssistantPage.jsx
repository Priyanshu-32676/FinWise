import { useRef, useState } from 'react'
import { Bot, CircleAlert, LoaderCircle, MessageCircle, RotateCcw, Send, Sparkles, Trash2, UserRound } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { aiService } from '../services/api/aiService'
import { getApiErrorMessage } from '../services/api/client'

const suggestedPrompts = [
  'Explain compound interest.',
  'How can I build an emergency fund?',
  'What is the 50/30/20 budgeting rule?',
  'How can I reduce unnecessary expenses?',
]

const welcomeText = 'Hi! I’m your FinWise AI assistant. Ask me a question about budgeting, saving, or personal finance. I can offer general guidance, but I don’t have access to your personal financial data.'

export function AiAssistantPage() {
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState('')
  const [failedQuestion, setFailedQuestion] = useState('')
  const requestInProgress = useRef(false)
  const successfulHistory = useRef([])
  const conversationEnd = useRef(null)

  const sendMessage = async (value = draft) => {
    const question = value.trim()
    if (!question || requestInProgress.current) return

    requestInProgress.current = true
    setIsSending(true)
    setError('')
    setFailedQuestion('')
    setDraft('')
    setMessages((current) => [...current, { role: 'user', content: question }])

    try {
      const result = await aiService.chat(question, successfulHistory.current)
      const answer = typeof result?.answer === 'string' ? result.answer.trim() : ''
      if (!answer) {
        setError('The assistant returned an empty response. Please try again.')
        setFailedQuestion(question)
        return
      }

      successfulHistory.current = [
        ...successfulHistory.current,
        { role: 'user', content: question },
        { role: 'model', content: answer },
      ]
      setMessages((current) => [...current, { role: 'model', content: answer }])
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
      setFailedQuestion(question)
    } finally {
      requestInProgress.current = false
      setIsSending(false)
      window.requestAnimationFrame(() => conversationEnd.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }))
    }
  }

  const retryMessage = () => {
    if (!failedQuestion || isSending) return
    setMessages((current) => {
      const lastMessage = current[current.length - 1]
      return lastMessage?.role === 'user' && lastMessage.content === failedQuestion
        ? current.slice(0, -1)
        : current
    })
    sendMessage(failedQuestion)
  }

  const clearChat = () => {
    if (isSending) return
    successfulHistory.current = []
    setMessages([])
    setDraft('')
    setError('')
    setFailedQuestion('')
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage()
    }
  }

  const hasConversation = messages.length > 0

  return (
    <>
      <PageHeader
        eyebrow="Your money, made clearer"
        title="AI Assistant"
        description="Get practical answers to personal finance questions, powered by Gemini."
        actions={
          <Button variant="secondary" onClick={clearChat} disabled={!hasConversation || isSending}>
            <Trash2 size={16} />
            Clear chat
          </Button>
        }
      />

      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/10" aria-label="AI chat">
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-4 sm:px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
            <Sparkles size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-white">FinWise Assistant</p>
            <p className="mt-0.5 text-xs text-slate-500">General financial guidance · Gemini</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-2.5 py-1 text-xs text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Online
          </span>
        </div>

        <div className="max-h-[55vh] min-h-[340px] space-y-5 overflow-y-auto px-4 py-5 sm:min-h-[400px] sm:px-6 sm:py-7" aria-live="polite">
          {!hasConversation && (
            <div className="mx-auto max-w-2xl py-3 text-center sm:py-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/15 bg-emerald-400/10 text-emerald-300">
                <MessageCircle size={25} />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-white">How can I help you today?</h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-400">{welcomeText}</p>
              <div className="mt-6 grid gap-2 text-left sm:grid-cols-2">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    disabled={isSending}
                    className="group flex min-h-12 items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0a1117] px-4 py-3 text-left text-sm text-slate-300 transition hover:border-emerald-400/30 hover:bg-emerald-400/5 hover:text-white disabled:opacity-50"
                  >
                    {prompt}
                    <Send size={14} className="shrink-0 text-slate-600 transition group-hover:text-emerald-300" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, index) => {
            const isUser = message.role === 'user'
            return (
              <div key={`${message.role}-${index}`} className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isUser ? 'bg-slate-700 text-slate-200' : 'bg-emerald-400/10 text-emerald-300'}`}>
                  {isUser ? <UserRound size={16} /> : <Bot size={17} />}
                </div>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[75%] ${isUser ? 'rounded-tr-md bg-emerald-400 text-slate-950' : 'rounded-tl-md border border-slate-800 bg-[#0a1117] text-slate-200'}`}>
                  <p className="whitespace-pre-wrap break-words">{message.content}</p>
                </div>
              </div>
            )
          })}

          {isSending && (
            <div className="flex items-start gap-3" role="status" aria-label="Assistant is responding">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
                <Bot size={17} />
              </div>
              <div className="flex items-center gap-2 rounded-2xl rounded-tl-md border border-slate-800 bg-[#0a1117] px-4 py-3 text-sm text-slate-400">
                <LoaderCircle size={16} className="animate-spin text-emerald-300" />
                Thinking…
              </div>
            </div>
          )}

          <div ref={conversationEnd} />
        </div>

        {error && (
          <div className="mx-4 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-400/20 bg-rose-400/5 px-4 py-3 sm:mx-6" role="alert">
            <p className="flex min-w-0 items-start gap-2 text-sm text-rose-200">
              <CircleAlert size={17} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </p>
            {failedQuestion && (
              <Button variant="ghost" className="min-h-9 shrink-0 px-2.5 py-1.5 text-rose-200 hover:text-white" onClick={retryMessage} disabled={isSending}>
                <RotateCcw size={14} />
                Retry
              </Button>
            )}
          </div>
        )}

        <form
          className="border-t border-slate-800 bg-[#0b1117]/70 p-3 sm:p-5"
          onSubmit={(event) => {
            event.preventDefault()
            sendMessage()
          }}
        >
          <label htmlFor="assistant-question" className="sr-only">Your message</label>
          <div className="flex items-end gap-2 rounded-2xl border border-slate-700 bg-[#080d12] p-2 transition focus-within:border-emerald-400/50">
            <textarea
              id="assistant-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a personal finance question…"
              rows={1}
              disabled={isSending}
              className="max-h-36 min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-sm leading-6 text-white outline-none placeholder:text-slate-600 disabled:opacity-60"
            />
            <Button type="submit" className="!h-10 !min-h-10 shrink-0 !px-3" disabled={!draft.trim() || isSending} aria-label="Send message">
              {isSending ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={17} />}
              <span className="hidden sm:inline">Send</span>
            </Button>
          </div>
          <p className="mt-2 px-1 text-[11px] leading-5 text-slate-600">Enter to send · Shift+Enter for a new line. AI guidance can be inaccurate; verify important financial decisions.</p>
        </form>
      </section>
    </>
  )
}
