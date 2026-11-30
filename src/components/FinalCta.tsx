import { telegramLink } from '../config'

export default function FinalCta() {
  return (
    <section className="section cta" aria-labelledby="cta-title">
      <div className="container" data-reveal>
        <h2 id="cta-title">
          Делегируйте рутину.
          <br />
          Развивайте свои проекты.
        </h2>
        <p>Выберите готовую сборку или опишите свои задачи.</p>
        <div className="cta-actions">
          <a
            className="btn btn-primary"
            href={telegramLink('Здравствуйте! Хочу подключить готового агента Agentix.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Выбрать готового агента
          </a>
          <a
            className="btn btn-secondary"
            href={telegramLink('Здравствуйте! Хочу собрать агента Agentix под свои задачи.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Собрать агента под себя
          </a>
        </div>
        <p className="cta-note">Ранний доступ. Условия и расходы на нейросеть и инфраструктуру уточняются.</p>
      </div>
    </section>
  )
}
