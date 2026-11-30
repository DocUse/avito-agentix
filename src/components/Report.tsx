import { telegramLink } from '../config'
import { TelegramIcon } from './Icons'

export default function Report() {
  return (
    <section className="section report" id="report" aria-labelledby="report-title">
      <div className="container report-inner">
        <div className="report-copy" data-reveal>
          <h2 id="report-title" className="section-title">
            Будьте в курсе происходящего на Авито
          </h2>
          <p className="report-lead">
            Получайте сводки по объявлениям, отслеживайте показатели и узнавайте об ошибках прямо в Telegram. Всё
            важное по проекту — в одном сообщении.
          </p>

          <div className="report-note">
            Это пример будущего отчёта. Состав сценариев зависит от выбранной сборки и будет уточнён по итогам
            пилота.
          </div>

          <a
            className="btn btn-primary report-btn"
            href={telegramLink('Здравствуйте! Хочу получать отчёты Agentix в Telegram.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Написать в Telegram
          </a>
        </div>

        <div className="report-visual" data-reveal>
          <div className="report-card">
            <div className="report-card-head">
              <div>
                <h3>Agentix</h3>
                <p>Пример отчёта • Telegram</p>
              </div>
              <span className="report-card-icon" aria-hidden="true">
                <TelegramIcon width={22} height={22} />
              </span>
            </div>

            <div className="report-message">
              <h4>Утренний отчёт</h4>
              <div className="report-metrics">
                <div className="report-metric">
                  <span>Активные объявления</span>
                  <i aria-hidden="true" />
                  <b>48</b>
                </div>
                <div className="report-metric">
                  <span>Новые контакты</span>
                  <i aria-hidden="true" />
                  <b>17</b>
                </div>
                <div className="report-metric">
                  <span>Объявления с ошибками</span>
                  <i aria-hidden="true" />
                  <b>3</b>
                </div>
              </div>

              <p>Подготовлены рекомендации по исправлению ошибок.</p>
              <span className="report-fake">Условные данные</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
