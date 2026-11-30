import autoWarehouse from '../assets/images/auto-warehouse.webp'

export default function Tasks() {
  return (
    <section className="section tasks" id="tasks" aria-labelledby="tasks-title">
      <div className="container tasks-inner">
        <div className="tasks-copy" data-reveal>
          <h2 id="tasks-title" className="section-title">
            Не просто советует — выполняет задачи
          </h2>
          <p>
            Agentix задуман как помощник, который не просто даёт рекомендации, а выполняет действия в браузере по
            готовым или индивидуальным сценариям.
          </p>
        </div>
        <div className="tasks-art" data-reveal>
          <img
            src={autoWarehouse}
            alt="Иллюстрация: агент автоматизирует действия в кабинете Авито"
            width={900}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
