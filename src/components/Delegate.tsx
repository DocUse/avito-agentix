import analytics from '../assets/images/analytics-robot.webp'
import errors from '../assets/images/errors-robot.webp'
import publishing from '../assets/images/publishing.webp'
import support from '../assets/images/support-robot.webp'

const items = [
  {
    key: 'publish',
    title: (
      <>
        Публиковать
        <br />
        объявления
      </>
    ),
    text: 'Делегировать размещение и редактирование.',
    art: <img src={publishing} alt="" width={700} height={467} loading="lazy" decoding="async" />,
    artClass: 'delegate-art--publish',
  },
  {
    key: 'analytics',
    title: (
      <>
        Анализировать
        <br />
        показатели
      </>
    ),
    text: 'Собирать статистику и получать отчёты.',
    art: <img src={analytics} alt="" width={700} height={467} loading="lazy" decoding="async" />,
    artClass: 'delegate-art--analytics',
  },
  {
    key: 'errors',
    title: (
      <>
        Разбираться
        <br />
        с ошибками
      </>
    ),
    text: 'Находить причины и варианты решения.',
    art: <img src={errors} alt="" width={700} height={467} loading="lazy" decoding="async" />,
    artClass: 'delegate-art--errors',
  },
  {
    key: 'support',
    title: (
      <>
        Работать
        <br />
        с поддержкой
      </>
    ),
    text: 'Готовить обращения и разбирать ответы.',
    art: <img src={support} alt="" width={700} height={467} loading="lazy" decoding="async" />,
    artClass: 'delegate-art--support',
  },
]

export default function Delegate() {
  return (
    <section className="section delegate" id="delegate" aria-labelledby="delegate-title">
      <div className="container">
        <h2 id="delegate-title" className="section-title section-title--center" data-reveal>
          Что можно делегировать агенту
        </h2>

        <div className="delegate-grid">
          {items.map((item) => (
            <article className="delegate-item" key={item.key} data-reveal>
              <div className={`delegate-art ${item.artClass}`} aria-hidden="true">
                {item.art}
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
