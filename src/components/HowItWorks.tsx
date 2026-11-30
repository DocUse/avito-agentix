import MotionCarousel from './MotionCarousel'

export default function HowItWorks() {
  return (
    <section className="section how" id="how" aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className="section-title section-title--center" data-reveal>
          Как работает ИИ-агент
        </h2>

        <MotionCarousel />
      </div>
    </section>
  )
}
