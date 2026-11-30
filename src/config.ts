/**
 * Единая точка правки ссылок и контактов.
 * Telegram-ссылка используется во всех CTA-кнопках сайта.
 */
export const SITE = {
  name: 'Avito Aigent',
  telegramUrl: 'https://t.me/avito_agentix',
  email: 'skeepowski@gmail.com',
} as const

export function telegramLink(message?: string) {
  if (!message) return SITE.telegramUrl
  const separator = SITE.telegramUrl.includes('?') ? '&' : '?'
  return `${SITE.telegramUrl}${separator}text=${encodeURIComponent(message)}`
}
