import { SITE } from '../config'

export type LeadType = 'ready' | 'custom'

export type LeadPayload = {
  type: LeadType
  category?: string
  subcategory?: string
  task?: string
  telegram: string
  page?: string
  utm?: string
}

/** Собирает UTM-метки из адресной строки и hash-роутинга. */
export function currentUtm(): string {
  const params = new URLSearchParams(window.location.search)
  const hashQuery = window.location.hash.split('?')[1]
  if (hashQuery) {
    new URLSearchParams(hashQuery).forEach((value, key) => {
      if (!params.has(key)) params.set(key, value)
    })
  }

  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
  return keys
    .filter((key) => params.get(key))
    .map((key) => `${key}=${encodeURIComponent(params.get(key) ?? '')}`)
    .join('&')
}

/**
 * Отправляет заявку в Google Таблицу через Apps Script.
 * Режим no-cors: Apps Script не отдаёт CORS-заголовки, но запрос доходит.
 */
export function sendLead(payload: LeadPayload) {
  const url = SITE.leadsWebhookUrl
  if (!url) return

  const body = JSON.stringify({
    ...payload,
    page: payload.page ?? window.location.href,
    utm: payload.utm ?? currentUtm(),
  })

  try {
    void fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body,
    }).catch(() => {
      /* заявка всё равно уходит в Telegram */
    })
  } catch {
    /* заявка всё равно уходит в Telegram */
  }
}
