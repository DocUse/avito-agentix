import { IconBook, IconCabinet, IconReports } from './Icons'

const items = [
  {
    title: 'Проверять кабинет',
    text: 'Вручную отслеживать статусы объявлений и искать изменения по проектам.',
    icon: <IconCabinet width={32} height={32} />,
  },
  {
    title: 'Собирать отчёты',
    text: 'Переносить показатели из кабинета и составлять сводки вручную.',
    icon: <IconReports width={32} height={32} />,
  },
  {
    title: 'Искать ответы в справочнике',
    text: 'Самостоятельно разбирать причины ошибок и искать подходящие инструкции.',
    icon: <IconBook width={32} height={32} />,
  },
]

export default function Manual() {
  return (
    <section className="section manual" id="manual" aria-labelledby="manual-title">
      <div className="container">
        <h2 id="manual-title" className="section-title section-title--center" data-reveal>
          Что больше не придётся делать вручную
        </h2>

        <div className="manual-grid">
          {items.map((item) => (
            <article className="manual-card" key={item.title} data-reveal>
              <span className="manual-icon" aria-hidden="true">
                {item.icon}
              </span>
              <div className="manual-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
