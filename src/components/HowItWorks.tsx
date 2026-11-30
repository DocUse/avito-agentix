import Demo from './Demo'
import MotionTeaser from './MotionTeaser'

export default function HowItWorks() {
  return (
    <section className="section how" id="how" aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className="section-title section-title--center" data-reveal>
          Как работает ИИ-агент
        </h2>

        <Demo />
        <MotionTeaser />

        <p className="how-caption" data-reveal>
          Поставьте задачу в Telegram: например, разместить объявление, изучить статистику или разобраться в причине
          отклонения. Агент выполняет доступные действия и возвращает результат.
        </p>
      </div>
    </section>
  )
}
