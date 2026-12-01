import { SITE } from '../config'
import { reachGoal } from '../lib/metrica'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">
            AIgent <span aria-hidden="true">•</span> AI-агент для Avito
          </p>
          <p className="footer-note">
            AIgent – независимый сервис автоматизации работы на Авито.
            <br />
            Сервис не является официальным продуктом Авито и не аффилирован с компанией.
          </p>
        </div>
        <div className="footer-links">
          <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer" onClick={() => reachGoal('telegram_click')}>
            Telegram
          </a>
          <a href={`mailto:${SITE.email}`}>Почта</a>
          <a href="#top">Наверх ↑</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} AIgent</span>
      </div>
    </footer>
  )
}
