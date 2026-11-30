import { useEffect, useState } from 'react'
import aigentMark from '../assets/images/aigent-mark.webp'
import navProfile from '../assets/icons/nav-profile.svg'
import navHeart from '../assets/icons/nav-heart.svg'
import navBell from '../assets/icons/nav-bell.svg'
import navChat from '../assets/icons/nav-chat.svg'
import navCart from '../assets/icons/nav-cart.svg'
import navCartDot from '../assets/icons/nav-cart-dot.svg'

const mainLinks = [
  { label: 'Все решения', href: 'https://www.avito.ru/' },
  { label: 'Товары', href: 'https://www.avito.ru/rossiya/tovary' },
  { label: 'Услуги', href: 'https://www.avito.ru/rossiya/uslugi' },
  { label: 'Недвижимость', href: 'https://www.avito.ru/rossiya/nedvizhimost' },
  { label: 'Транспорт', href: 'https://www.avito.ru/rossiya/transport' },
  { label: 'Работодателям', href: 'https://www.avito.ru/rossiya/vakansii' },
  { label: 'Продажи бизнесу', href: 'https://www.avito.ru/business' },
  { label: 'Реклама на Авито', href: 'https://www.avito.ru/business/reklama' },
  { label: 'Блог', href: 'https://www.avito.ru/blog' },
]

const utilityLinks = [
  { label: 'Для бизнеса', href: 'https://www.avito.ru/business', icon: true },
  { label: 'Карьера в Авито', href: 'https://career.avito.com/' },
  { label: 'Помощь', href: 'https://support.avito.ru/' },
  { label: 'Каталоги', href: 'https://www.avito.ru/catalog', chevron: true },
  { label: '#яПомогаю', href: 'https://www.avito.ru/' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header id="top" className="site-header">
      <div className="utility-bar">
        <div className="header-container utility-inner">
          <nav className="utility-links" aria-label="Сервисы Авито">
            {utilityLinks.map((link) => (
              <a key={link.label} className="utility-link" href={link.href}>
                {link.icon && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.7" />
                    <path
                      d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12h18"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
                {link.label}
                {link.chevron && <span className="chevron chevron--down" aria-hidden="true" />}
              </a>
            ))}
          </nav>

          <div className="utility-actions">
            <a className="utility-action" href="https://www.avito.ru/additem">
              + Разместить объявление
            </a>
            <a className="utility-action utility-action--with-icon" href="https://www.avito.ru/profile">
              <svg width="13" height="18" viewBox="0 0 14 16" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="9" height="14" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
                <path d="M3.5 4.5h4M3.5 7h4M3.5 9.5h2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Мои объявления
            </a>
            <div className="utility-icons">
              <a className="utility-icon" href="https://www.avito.ru/favorites" aria-label="Избранное">
                <img src={navHeart} alt="" width={24} height={22} />
              </a>
              <a
                className="utility-icon utility-icon--badge"
                href="https://www.avito.ru/notifications"
                aria-label="Уведомления: 4 новых"
              >
                <img src={navBell} alt="" width={26} height={23} />
                <span className="badge badge--dot">4</span>
              </a>
              <a
                className="utility-icon utility-icon--badge"
                href="https://www.avito.ru/messages"
                aria-label="Сообщения: 99+ новых"
              >
                <img src={navChat} alt="" width={34} height={24} />
                <span className="badge badge--wide">99+</span>
              </a>
              <a className="utility-icon utility-icon--badge" href="https://www.avito.ru/cart" aria-label="Корзина">
                <img src={navCart} alt="" width={28} height={29} />
                <img className="cart-dot" src={navCartDot} alt="" width={7} height={7} />
              </a>
              <a className="utility-icon utility-icon--profile" href="https://www.avito.ru/profile" aria-label="Профиль">
                <img src={navProfile} alt="" width={38} height={34} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={`main-bar${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-container main-inner">
          <a className="logo" href="#top" aria-label="Aigent — на главную">
            <img src={aigentMark} alt="" width={34} height={29} />
            <span>Aigent</span>
          </a>

          <nav className="main-nav" aria-label="Основная навигация">
            {mainLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="Мобильная навигация">
            {mainLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#pricing" onClick={() => setMenuOpen(false)}>
              Ранний доступ
            </a>
          </nav>
          <a className="btn btn-primary mobile-menu-cta" href="#pricing" onClick={() => setMenuOpen(false)}>
            Выбрать готового агента
          </a>
          <a className="mobile-menu-secondary" href="https://www.avito.ru/additem" onClick={() => setMenuOpen(false)}>
            + Разместить объявление
          </a>
        </div>
      )}
    </header>
  )
}
