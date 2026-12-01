/**
 * Единая точка правки ссылок и контактов.
 * Telegram-ссылка используется во всех CTA-кнопках сайта.
 */
export const SITE = {
  name: 'AIgent',
  telegramUrl: 'https://t.me/avito_agentix',
  email: 'skeepowski@gmail.com',
  // Google Apps Script Web App: принимает POST и пишет заявку в Google Таблицу.
  leadsWebhookUrl:
    'https://script.google.com/macros/s/AKfycbwQhNgQdGaEST9aqlZeA0V95SZo2jviJXOVFea2DFI_ZJWYpa5c7ygjJZqpmwR925LQrw/exec',
} as const

export function telegramLink(message?: string) {
  if (!message) return SITE.telegramUrl
  const separator = SITE.telegramUrl.includes('?') ? '&' : '?'
  return `${SITE.telegramUrl}${separator}text=${encodeURIComponent(message)}`
}
