import { SITE } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">
            Agentix <span aria-hidden="true">•</span> ИИ-помощник для Avito
          </p>
          <p className="footer-note">Agentix — независимый проект, не является официальным сервисом Авито.</p>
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
        <span>© {new Date().getFullYear()} Agentix</span>
      </div>
    </footer>
  )
}
