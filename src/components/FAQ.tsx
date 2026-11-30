import { useState } from 'react'
import { ChevronDownIcon } from './Icons'

const faqs = [
  {
    question: 'Как агент будет подключаться к Авито?',
    answer:
      'На этапе пилота подключение проходит через аккаунт Авито Pro: агент работает в браузере по согласованным сценариям, а доступ можно ограничить и отозвать в любой момент. Точная схема подключения будет зафиксирована до запуска.',
  },
  {
    question: 'Как будет защищён доступ к аккаунту?',
    answer:
      'Доступ передаётся по защищённому каналу, используется минимальный набор прав и двухфакторная аутентификация. Действия агента фиксируются в журнале, а доступ можно отозвать в любой момент.',
  },
  {
    question: 'Можно ли работать с несколькими аккаунтами?',
    answer:
      'Да, в пилоте планируется поддержка нескольких аккаунтов и проектов с переключением между ними прямо в Telegram. Ограничения по количеству согласуем на этапе подключения.',
  },
  {
    question: 'Чем готовый агент отличается от индивидуального?',
    answer:
      'Готовый агент — это набор типовых сценариев с быстрым стартом. Индивидуальный собирается под вашу категорию и задачи: состав сценариев и стоимость определяются после оценки.',
  },
  {
    question: 'Как контролировать действия агента?',
    answer:
      'Ключевые действия выполняются по согласованным сценариям, отчёты приходят в Telegram. Можно поставить работу на паузу, посмотреть журнал действий и отозвать доступ.',
  },
  {
    question: 'Сколько будет стоить подключение?',
    answer:
      'Тестовая цена готового агента — 15 000 ₽. Стоимость индивидуальной сборки определяется после оценки задач. Расходы на нейросеть и инфраструктуру уточняются в рамках раннего доступа.',
  },
  {
    question: 'Когда можно начать пользоваться агентом?',
    answer:
      'Мы запускаем ранний доступ: оставьте заявку в Telegram, и мы свяжемся, когда появится место в пилоте и будет готов ваш сценарий.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-inner">
        <h2 id="faq-title" className="section-title" data-reveal>
          Ответы на вопросы
        </h2>

        <div className="faq-list" data-reveal>
          {faqs.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.question}>
                <h3>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    {item.question}
                    <ChevronDownIcon className="faq-chevron" width={20} height={20} />
                  </button>
                </h3>
                <div
                  className="faq-answer"
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
