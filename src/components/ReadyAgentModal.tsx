import { useEffect, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { reachGoal } from '../lib/metrica'
import { sendLead } from '../lib/leads'
import LeadSuccess from './LeadSuccess'

type Props = {
  open: boolean
  onClose: () => void
}

export default function ReadyAgentModal({ open, onClose }: Props) {
  const [telegram, setTelegram] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setError('')
    setSubmitted(false)
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 80)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const handle = telegram.trim()
    if (!handle) {
      setError('Укажите Telegram, чтобы мы могли ответить.')
      inputRef.current?.focus()
      return
    }

    const normalized = handle.startsWith('@') ? handle : `@${handle}`
    reachGoal('ready_agent_submit')
    sendLead({
      type: 'ready',
      telegram: normalized,
    })
    setSuccessMessage(`Здравствуйте! Оставил заявку на готового агента AIgent.\nМой Telegram: ${normalized}`)
    setError('')
    setSubmitted(true)
  }

  return createPortal(
    <div className="modal-overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div className="ready-modal" role="dialog" aria-modal="true" aria-labelledby="ready-modal-title">
        <button className="modal-close" type="button" aria-label="Закрыть" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        {submitted ? (
          <LeadSuccess telegramMessage={successMessage} titleId="ready-modal-title" />
        ) : (
          <>
            <h2 id="ready-modal-title">Готовый ИИ-агент</h2>
            <p className="ready-modal-desc">
              Помощник авитолога в Telegram. Планируемые возможности: публикация и редактирование объявлений, сбор
              аналитики и отчёты.
            </p>

            <form onSubmit={submit} noValidate>
              <label className="ready-modal-label" htmlFor="ready-telegram">Ваш Telegram для связи</label>
              <input
                ref={inputRef}
                id="ready-telegram"
                className={`ready-modal-input${error ? ' is-invalid' : ''}`}
                type="text"
                placeholder="@username"
                value={telegram}
                onChange={(event) => {
                  setTelegram(event.target.value)
                  if (error) setError('')
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'ready-telegram-error' : undefined}
              />
              {error && <p className="ready-modal-error" id="ready-telegram-error">{error}</p>}

              <button className="btn btn-primary ready-modal-submit" type="submit">Оставить заявку</button>
            </form>

            <p className="ready-modal-note">
              Агент на этапе подготовки к запуску. Свяжемся с вами в Telegram.
            </p>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
