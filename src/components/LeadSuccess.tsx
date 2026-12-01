import { telegramLink } from '../config'
import { reachGoal } from '../lib/metrica'
import { TelegramIcon } from './Icons'

type Props = {
  telegramMessage: string
  titleId?: string
}

export default function LeadSuccess({ telegramMessage, titleId }: Props) {
  return (
    <div className="lead-success">
      <span className="lead-success-badge" aria-hidden="true">
        <TelegramIcon width={46} height={46} />
      </span>
      <h2 className="lead-success-title" id={titleId}>Заявка отправлена</h2>
      <p className="lead-success-text">
        Мы получили её и свяжемся с вами в Telegram. Можно написать нам прямо сейчас – так ответ будет быстрее.
      </p>
      <a
        className="btn btn-primary lead-success-btn"
        href={telegramLink(telegramMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => reachGoal('telegram_click')}
      >
        Написать в Telegram
      </a>
    </div>
  )
}
