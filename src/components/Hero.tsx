import heroImage from '../assets/images/hero.webp'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy" data-reveal>
          <h1 id="hero-title">
            Поручайте работу на Авито своему <span className="nowrap">AI-агенту</span>
          </h1>
          <p className="hero-lead">
            Делегируйте объявления, аналитику и рутину прямо через Telegram. Выберите готового агента или соберите
            его под свои задачи.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#ready-agent">
              Выбрать готового агента
            </a>
            <a className="btn btn-secondary" href="#custom-agent">
              Собрать агента под себя
            </a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <img
            src={heroImage}
            alt=""
            width={1254}
            height={1254}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
