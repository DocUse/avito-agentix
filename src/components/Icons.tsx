import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

export function TelegramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M21 3 3 10.6l6.2 2.1L11 19l4.1-4.5L21 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="m9.2 12.7 8-6.4-6.2 8.3" fill="currentColor" opacity=".35" />
    </svg>
  )
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconErrors(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      <circle cx="31" cy="27" r="20" fill="#0C6C8C" />
      <circle cx="50" cy="50" r="20" fill="#0FAEFF" />
      <circle cx="69" cy="73" r="20" fill="#A56CFF" />
      <path d="M30 30 43 43" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
      <path d="M36 47 50 50 47 36Z" fill="#fff" />
      <path d="M48 48 61 61" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
      <path d="M54 65 68 68 65 54Z" fill="#fff" />
    </svg>
  )
}

export function IconSupport(props: IconProps) {
  return (
    <svg viewBox="0 0 110 100" fill="none" aria-hidden="true" {...props}>
      <rect x="8" y="33" width="72" height="56" rx="8" fill="#0FAEFF" />
      <rect x="16" y="41" width="43" height="28" rx="3" fill="#fff" />
      <rect x="16" y="77" width="34" height="4" rx="2" fill="#0A6C8C" />
      <rect x="16" y="84" width="22" height="4" rx="2" fill="#0A6C8C" />
      <circle cx="66" cy="33" r="5" fill="#0A8FD6" />
      <path d="M63 78c1.6 3 4.6 5 8 5s6.4-2 8-5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="65" cy="76" r="2.2" fill="#fff" />
      <circle cx="77" cy="76" r="2.2" fill="#fff" />
      <circle cx="84" cy="27" r="23" fill="#6CD800" />
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M75 19a13 13 0 0 1 17 7" />
        <path d="m92 18 .6 8-8 .6" />
        <path d="M93 35a13 13 0 0 1-17 5" />
        <path d="m76 44-.6-8 8-.6" />
      </g>
    </svg>
  )
}

export function IconList(props: IconProps) {
  return (
    <svg viewBox="0 0 84 70" fill="none" aria-hidden="true" {...props}>
      <rect x="0" y="2" width="28" height="26" rx="5" fill="currentColor" />
      <rect x="37" y="7" width="42" height="8" rx="4" fill="currentColor" />
      <rect x="37" y="21" width="23" height="6" rx="3" fill="currentColor" />
      <rect x="0" y="42" width="28" height="26" rx="5" fill="currentColor" />
      <rect x="37" y="47" width="42" height="8" rx="4" fill="currentColor" />
      <rect x="37" y="61" width="23" height="6" rx="3" fill="currentColor" />
    </svg>
  )
}

export function IconRuble(props: IconProps) {
  return (
    <svg viewBox="0 0 48 56" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 50V6h11a12 12 0 0 1 0 24H12M5 22h24M5 32h20"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function IconGear(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <g fill="currentColor">
        <rect x="20" y="2" width="8" height="12" rx="2" />
        <rect x="20" y="2" width="8" height="12" rx="2" transform="rotate(45 24 24)" />
        <rect x="20" y="2" width="8" height="12" rx="2" transform="rotate(90 24 24)" />
        <rect x="20" y="2" width="8" height="12" rx="2" transform="rotate(135 24 24)" />
        <rect x="20" y="2" width="8" height="12" rx="2" transform="rotate(180 24 24)" />
        <rect x="20" y="2" width="8" height="12" rx="2" transform="rotate(225 24 24)" />
        <rect x="20" y="2" width="8" height="12" rx="2" transform="rotate(270 24 24)" />
        <rect x="20" y="2" width="8" height="12" rx="2" transform="rotate(315 24 24)" />
        <circle cx="24" cy="24" r="14" />
      </g>
      <circle cx="24" cy="24" r="5.5" fill="#fff" />
    </svg>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="m5 12.5 4.3 4.3L19 6.6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
