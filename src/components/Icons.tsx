import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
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
