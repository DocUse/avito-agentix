export type Route =
  | { name: 'home' }
  | { name: 'build'; category?: string }
  | { name: 'build-form'; category: string; sub: string }

export function parseRoute(hash: string = window.location.hash): Route {
  const raw = hash.replace(/^#/, '') || '/'
  const [path, query = ''] = raw.split('?')
  const params = new URLSearchParams(query)

  if (path === '/build') {
    return { name: 'build', category: params.get('category') || undefined }
  }

  if (path === '/build/form') {
    return {
      name: 'build-form',
      category: params.get('category') || '',
      sub: params.get('sub') || '',
    }
  }

  return { name: 'home' }
}

export function buildHash(category?: string) {
  if (!category) return '#/build'
  return `#/build?${new URLSearchParams({ category }).toString()}`
}

export function buildFormHash(category: string, sub: string) {
  return `#/build/form?${new URLSearchParams({ category, sub }).toString()}`
}
