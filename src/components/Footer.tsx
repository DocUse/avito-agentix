import { SITE } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">
            Aigent <span aria-hidden="true">•</span> AI-агент Agentix для Avito
          </p>
          <p className="footer-note">
            Aigent — независимый сервис автоматизации работы на Авито.
            <br />
            Сервис не является официальным продуктом Авито и не аффилирован с компанией.
          </p>
        </div>
        <div className="footer-links">
          <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
          <a href={`mailto:${SITE.email}`}>Почта</a>
          <a href="#top">Наверх ↑</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Aigent</span>
      </div>
    </footer>
  )
}
