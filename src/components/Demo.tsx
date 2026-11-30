import { useEffect, useState } from 'react'
import playIcon from '../assets/icons/play.svg'
import arrowPrev from '../assets/icons/arrow-prev.svg'
import arrowNext from '../assets/icons/arrow-next.svg'
import logoMark from '../assets/icons/logo-mark.svg'

const steps = [
  { label: 'Поручение в Telegram', short: 'Поручение' },
  { label: 'Действия на Авито', short: 'Действия' },
  { label: 'Результат', short: 'Результат' },
]

export default function Demo() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!playing) return

    const timer = window.setTimeout(() => {
      setStep((current) => {
        if (current >= steps.length - 1) {
          setPlaying(false)
          return current
        }
        return current + 1
      })
    }, 3800)

    return () => window.clearTimeout(timer)
  }, [playing, step])

  const start = () => {
    setStarted(true)
    setStep(0)
    setPlaying(true)
  }

  const goTo = (next: number) => {
    setStarted(true)
    setPlaying(false)
    setStep((next + steps.length) % steps.length)
  }

  return (
    <div className="demo-layout">
      <button className="demo-arrow" type="button" onClick={() => goTo(step - 1)} aria-label="Предыдущий шаг демонстрации">
        <img src={arrowPrev} alt="" width={44} height={44} />
      </button>

      <div className="demo-card" data-reveal>
        <div className="demo-card-head">
          <p className="demo-card-title">Демонстрация будущего продукта</p>
          <span className="demo-pill">Интерактивный прототип</span>
        </div>

        <div className="demo-stage">
          <p className="sr-only" aria-live="polite">
            Шаг {step + 1} из {steps.length}: {steps[step].label}
          </p>

          <div className="demo-screen" key={step}>
            {step === 0 && (
              <div className="chat">
                <div className="chat-head">
                  <span className="chat-avatar" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                      <path d="M21 3 3 10.6l6.2 2.1L11 19l4.1-4.5L21 3Z" fill="currentColor" />
                      <path d="m9.2 12.7 8-6.4-6.2 8.3" fill="#05aaff" opacity=".35" />
                    </svg>
                  </span>
                  <span className="chat-title">
                    <strong>Agentix</strong>
                    <span>бот · онлайн</span>
                  </span>
                  <svg className="chat-send" width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M21 3 3 10.6l6.2 2.1L11 19l4.1-4.5L21 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="chat-body">
                  <div className="bubble bubble--user">
                    Размести объявление: диван Bergamo, 35 000 ₽, Москва
                    <span className="bubble-time">10:24 ✓✓</span>
                  </div>
                  <div className="bubble bubble--bot">
                    Принял задачу. Подготовлю объявление и выполню действия на Авито.
                    <span className="bubble-time">10:24</span>
                  </div>
                  <div className="chat-input" aria-hidden="true">
                    <span>Написать сообщение…</span>
                    <span className="chat-input-send">→</span>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="browser">
                <div className="browser-bar">
                  <span className="browser-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="browser-url">avito.ru/new</span>
                  <span className="browser-secure" aria-hidden="true">
                    ●
                  </span>
                </div>
                <div className="browser-body">
                  <div className="browser-head">
                    <img src={logoMark} alt="" width={18} height={17} />
                    <span>Новое объявление</span>
                  </div>
                  <div className="browser-fields">
                    <div className="browser-field browser-field--wide">
                      <span>Название</span>
                      <strong>Диван Bergamo</strong>
                    </div>
                    <div className="browser-field">
                      <span>Цена</span>
                      <strong>35 000 ₽</strong>
                    </div>
                    <div className="browser-field">
                      <span>Город</span>
                      <strong>Москва</strong>
                    </div>
                    <div className="browser-field">
                      <span>Категория</span>
                      <strong>Для дома</strong>
                    </div>
                    <div className="browser-field">
                      <span>Состояние</span>
                      <strong>Отличное</strong>
                    </div>
                  </div>
                  <div className="browser-progress">
                    <div className="browser-progress-top">
                      <span>Заполнено 4 из 5</span>
                      <span>80%</span>
                    </div>
                    <div className="browser-progress-bar">
                      <span />
                    </div>
                  </div>
                  <p className="browser-status">
                    <span className="spinner" aria-hidden="true" />
                    Проверяю объявление перед публикацией…
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="result">
                <span className="result-check" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    <path d="m5 12.5 4.3 4.3L19 6.6" stroke="#3a9c22" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>Объявление опубликовано</h3>
                <p>Диван Bergamo · 35 000 ₽ · Москва</p>
                <div className="result-stats">
                  <div>
                    <strong>1</strong>
                    <span>объявление</span>
                  </div>
                  <div>
                    <strong>3</strong>
                    <span>фото</span>
                  </div>
                  <div>
                    <strong>0</strong>
                    <span>ошибок</span>
                  </div>
                </div>
                <p className="result-note">Отчёт придёт в Telegram</p>
              </div>
            )}
          </div>

          {!started && (
            <button className="demo-play" type="button" onClick={start}>
              <img src={playIcon} alt="" width={64} height={64} />
              <span>Запустить демо</span>
            </button>
          )}
        </div>

        <div className="demo-steps" aria-label="Шаги сценария">
          {steps.map((item, index) => (
            <span className="demo-step-wrap" key={item.label}>
              {index > 0 && <span className="demo-step-arrow" aria-hidden="true">→</span>}
              <button
                type="button"
                className={`demo-step${index === step ? ' is-active' : ''}`}
                onClick={() => goTo(index)}
                aria-current={index === step ? 'step' : undefined}
              >
                <span className="demo-step-dot" aria-hidden="true" />
                <span className="demo-step-full">{item.label}</span>
                <span className="demo-step-short">{item.short}</span>
              </button>
            </span>
          ))}
        </div>
      </div>

      <button className="demo-arrow" type="button" onClick={() => goTo(step + 1)} aria-label="Следующий шаг демонстрации">
        <img src={arrowNext} alt="" width={44} height={44} />
      </button>
    </div>
  )
}
