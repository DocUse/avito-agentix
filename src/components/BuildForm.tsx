import { useEffect, useRef, useState, type FormEvent } from 'react'
import aigentMark from '../assets/images/aigent-mark.webp'
import { buildHash } from '../lib/router'
import { reachGoal } from '../lib/metrica'
import { sendLead } from '../lib/leads'
import LeadSuccessModal from './LeadSuccessModal'

type Props = {
  category: string
  sub: string
}

export default function BuildForm({ category, sub }: Props) {
  const [task, setTask] = useState('')
  const [telegram, setTelegram] = useState('')
  const [errors, setErrors] = useState<{ task?: string; telegram?: string }>({})
  const [submitted, setSubmitted] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const taskRef = useRef<HTMLTextAreaElement>(null)
  const telegramRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Соберите агента под себя – AIgent'
    return () => {
      document.title = previousTitle
    }
  }, [])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: { task?: string; telegram?: string } = {}

    if (!task.trim()) {
      nextErrors.task = 'Опишите, какую работу хотите поручить агенту.'
    }
    if (!telegram.trim()) {
      nextErrors.telegram = 'Укажите Telegram, чтобы мы могли ответить.'
    }

    setErrors(nextErrors)
    if (nextErrors.task) {
      taskRef.current?.focus()
      return
    }
    if (nextErrors.telegram) {
      telegramRef.current?.focus()
      return
    }

    const handle = telegram.trim().startsWith('@') ? telegram.trim() : `@${telegram.trim()}`
    const message = [
      'Здравствуйте! Хочу собрать агента под себя.',
      `Категория: ${category} → ${sub}.`,
      `Задачи: ${task.trim()}`,
      `Мой Telegram: ${handle}`,
    ].join('\n')

    reachGoal('custom_agent_submit')
    sendLead({
      type: 'custom',
      category,
      subcategory: sub,
      task: task.trim(),
      telegram: handle,
    })
    setSuccessMessage(message)
    setSubmitted(true)
  }

  return (
    <div className="flow-form-page">
      <header className="flow-form-header">
        <a className="flow-logo" href="/" aria-label="AIgent – на главную">
          <img src={aigentMark} alt="" width={37} height={32} />
          <span>AIgent</span>
        </a>
      </header>

      <main className="flow-form-shell">
        <h1>Соберите агента под себя</h1>

        <a className="flow-breadcrumb" href={buildHash(category)}>
          Выбрано: {category} → {sub}
        </a>

        <p className="flow-form-desc">
          Расскажите, какую работу хотите делегировать. Мы обсудим вашу задачу и возможности агента.
        </p>

        <form className="flow-form" onSubmit={submit} noValidate>
          <div className="flow-field">
            <label className="flow-label" htmlFor="build-task">Какую работу вы хотите поручить агенту?</label>
            <textarea
              ref={taskRef}
              id="build-task"
              className={`flow-textarea${errors.task ? ' is-invalid' : ''}`}
              placeholder="Например, ежедневно обновлять цены объявлений, собирать статистику или присылать отчёты в Telegram."
              value={task}
              onChange={(event) => {
                setTask(event.target.value)
                if (errors.task) setErrors((current) => ({ ...current, task: undefined }))
                if (submitted) setSubmitted(false)
              }}
              aria-invalid={Boolean(errors.task)}
              aria-describedby={errors.task ? 'build-task-error' : undefined}
            />
            {errors.task && <p className="flow-error" id="build-task-error">{errors.task}</p>}
          </div>

          <div className="flow-field">
            <label className="flow-label" htmlFor="build-telegram">Ваш Telegram для связи</label>
            <input
              ref={telegramRef}
              id="build-telegram"
              className={`flow-input${errors.telegram ? ' is-invalid' : ''}`}
              type="text"
              placeholder="@username"
              value={telegram}
              onChange={(event) => {
                setTelegram(event.target.value)
                if (errors.telegram) setErrors((current) => ({ ...current, telegram: undefined }))
                if (submitted) setSubmitted(false)
              }}
              aria-invalid={Boolean(errors.telegram)}
              aria-describedby={errors.telegram ? 'build-telegram-error' : undefined}
            />
            {errors.telegram && <p className="flow-error" id="build-telegram-error">{errors.telegram}</p>}
          </div>

          <button className="flow-submit" type="submit">Оставить заявку</button>

          <p className="flow-form-note">Агент на этапе подготовки к запуску. Заявка не обязывает к покупке.</p>
        </form>
      </main>

      <LeadSuccessModal
        open={submitted}
        onClose={() => setSubmitted(false)}
        telegramMessage={successMessage}
      />
    </div>
  )
}
