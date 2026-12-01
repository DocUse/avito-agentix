import { useState } from 'react'
import ReadyAgentModal from './ReadyAgentModal'
import { reachGoal } from '../lib/metrica'

export default function Agents() {
  const [readyOpen, setReadyOpen] = useState(false)

  return (
    <section className="section agents" id="pricing" aria-labelledby="agents-title">
      <div className="container">
        <h2 id="agents-title" className="section-title section-title--center" data-reveal>
          Делегируйте рутину.
          <br />
          Развивайте свои проекты.
        </h2>
        <p className="agents-sub" data-reveal>
          Два способа начать работу – один принцип: вы ставите задачу, агент выполняет.
        </p>

        <div className="agents-grid">
          <article className="agent-card" id="ready-agent" data-reveal>
            <h3>Готовый агент</h3>
            <p>
              Набор типовых сценариев для повседневных задач. Подойдёт, если нужные действия уже входят в сборку.
            </p>
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => { reachGoal('ready_agent_open'); setReadyOpen(true) }}
            >
              Выбрать готового агента
            </button>
          </article>

          <article className="agent-card" id="custom-agent" data-reveal>
            <h3>Агент под себя</h3>
            <p>
              Выберите категорию Авито и расскажите, что хотите делегировать. Соберём решение после оценки ваших
              задач.
            </p>
            <a className="btn btn-secondary" href="#/build">
              Собрать агента под себя
            </a>
          </article>
        </div>

        <p className="agents-note" data-reveal>
          Ранний доступ. Условия и расходы на нейросеть и инфраструктуру уточняются.
        </p>
      </div>

      <ReadyAgentModal open={readyOpen} onClose={() => setReadyOpen(false)} />
    </section>
  )
}
