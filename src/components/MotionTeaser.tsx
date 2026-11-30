import { useState } from 'react'
import MotionModal from './MotionModal'

export default function MotionTeaser() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="motion-teaser" data-reveal>
        <div className="motion-teaser-copy">
          <span className="motion-kicker">Моушен-демонстрация</span>
          <h3>Публикация объявления за 37 секунд</h3>
          <p>Telegram → Авито → отчёт. Полный путь агента на реальных экранах, без ускоренной нарезки.</p>
        </div>

        <button
          className="motion-teaser-preview"
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Смотреть моушен-демонстрацию"
        >
          <img src="/motion/publication/poster.png" alt="" />
          <span className="motion-teaser-play" aria-hidden="true">
            <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
              <path d="M21 12 1.5 23V1L21 12Z" fill="currentColor" />
            </svg>
          </span>
          <span className="motion-teaser-duration">37 сек</span>
        </button>
      </div>

      <MotionModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}
