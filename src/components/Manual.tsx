import { IconGear, IconList, IconRuble } from './Icons'

const items = [
  {
    title: 'Проверять кабинет',
    text: 'Вручную отслеживать статусы объявлений и искать изменения по проектам.',
    icon: <IconList width={40} height={33} />,
  },
  {
    title: 'Собирать отчёты',
    text: 'Переносить показатели из кабинета и составлять сводки вручную.',
    icon: <IconRuble width={30} height={38} />,
  },
  {
    title: 'Искать ответы в справочнике',
    text: 'Самостоятельно разбирать причины ошибок и искать подходящие инструкции.',
    icon: <IconGear width={38} height={38} />,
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
              <div className="manual-head">
                <span className="manual-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
              </div>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
