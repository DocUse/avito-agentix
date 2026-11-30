import { telegramLink } from '../config'

export default function Agents() {
  return (
    <section className="section agents" id="pricing" aria-labelledby="agents-title">
      <div className="container">
        <h2 id="agents-title" className="section-title section-title--center" data-reveal>
          Выберите своего агента
        </h2>
        <p className="agents-sub" data-reveal>
          Два способа начать работу — один принцип: вы ставите задачу, агент выполняет.
        </p>

        <div className="agents-grid">
          <article className="agent-card" id="ready-agent" data-reveal>
            <h3>Готовый агент</h3>
            <p>
              Набор типовых сценариев для повседневных задач авитолога. Подойдёт, если нужные действия уже входят в
              сборку.
            </p>
            <p className="agent-price">15 000 ₽ · тестовая цена</p>
            <a
              className="btn btn-primary"
              href={telegramLink('Здравствуйте! Хочу обсудить готового агента Agentix.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Обсудить готового агента
            </a>
          </article>

          <article className="agent-card" id="custom-agent" data-reveal>
            <h3>Агент под себя</h3>
            <p>
              Выберите категорию Авито и расскажите, что хотите делегировать. Соберём решение после оценки ваших
              задач.
            </p>
            <p className="agent-price">Стоимость после оценки задач</p>
            <a
              className="btn btn-secondary"
              href={telegramLink('Здравствуйте! Хочу собрать агента Agentix под свои задачи.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Собрать агента под себя
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
