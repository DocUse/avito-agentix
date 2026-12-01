import { useEffect, useState } from 'react'
import Header from './Header'
import FlowLegal from './FlowLegal'
import { categories } from '../data/categories'
import { buildFormHash } from '../lib/router'
import { reachGoal } from '../lib/metrica'

type Props = {
  initialCategory?: string
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m7.5 4.5 5 5.5-5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function BuildCategory({ initialCategory }: Props) {
  const [selected, setSelected] = useState<string | undefined>(initialCategory)

  useEffect(() => {
    reachGoal('custom_agent_start')
    const previousTitle = document.title
    document.title = 'Собрать агента под себя – AIgent'
    return () => {
      document.title = previousTitle
    }
  }, [])

  const active = categories.find((category) => category.name === selected)

  return (
    <>
      <Header homeHref="/" pricingHref="/#pricing" />

      <main className="flow-category-page">
        <div className="flow-container">
          <header className="flow-head">
            <h1>Собрать агента под себя</h1>
            <p>
              Выберите категорию, в которой вы работаете на Авито. Затем расскажите, какие задачи хотите делегировать
              агенту.
            </p>
          </header>

          <h2 className="flow-category-subtitle">Новый агент</h2>

          <div className={`flow-categories${active ? ' is-open' : ''}`}>
            <div className="flow-category-list">
              {categories.map((category) => (
                <button
                  key={category.name}
                  className={`flow-category-row${selected === category.name ? ' is-active' : ''}`}
                  type="button"
                  aria-expanded={selected === category.name}
                  onClick={() => setSelected(selected === category.name ? undefined : category.name)}
                >
                  <span>{category.name}</span>
                  <ChevronRight />
                </button>
              ))}
            </div>

            {active && (
              <div className="flow-subcategories" aria-label={`Подкатегории: ${active.name}`}>
                {active.subs.map((sub) => (
                  <a className="flow-subcategory" href={buildFormHash(active.name, sub)} key={sub}>
                    <span>{sub}</span>
                    <ChevronRight />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <FlowLegal />
    </>
  )
}
