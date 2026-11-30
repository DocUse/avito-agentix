import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Tasks from './components/Tasks'
import Report from './components/Report'
import Delegate from './components/Delegate'
import Manual from './components/Manual'
import Agents from './components/Agents'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import BuildCategory from './components/BuildCategory'
import BuildForm from './components/BuildForm'
import { parseRoute, type Route } from './lib/router'

function Landing() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Tasks />
        <Report />
        <Delegate />
        <Manual />
        <Agents />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute())

  useEffect(() => {
    const onHashChange = () => {
      if (!window.location.hash.startsWith('#/')) return
      setRoute(parseRoute())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })

    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [route.name])

  if (route.name === 'build') {
    return <BuildCategory initialCategory={route.category} />
  }

  if (route.name === 'build-form') {
    if (!route.category || !route.sub) return <BuildCategory />
    return <BuildForm category={route.category} sub={route.sub} />
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержанию
      </a>
      <Landing />
    </>
  )
}
