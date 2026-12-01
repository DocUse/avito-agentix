import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import LeadSuccess from './LeadSuccess'

type Props = {
  open: boolean
  onClose: () => void
  telegramMessage: string
}

export default function LeadSuccessModal({ open, onClose, telegramMessage }: Props) {
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="modal-overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div className="ready-modal lead-success-modal" role="dialog" aria-modal="true" aria-labelledby="lead-success-title">
        <button className="modal-close" type="button" aria-label="Закрыть" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <LeadSuccess telegramMessage={telegramMessage} titleId="lead-success-title" />
      </div>
    </div>,
    document.body,
  )
}
