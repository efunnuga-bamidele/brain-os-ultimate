const PREFIX = 'brainos:'

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback

  try {
    const raw = window.localStorage.getItem(`${PREFIX}${key}`)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value))
}

export function exportBrainOsData() {
  const data: Record<string, unknown> = {}
  Object.keys(window.localStorage)
    .filter((key) => key.startsWith(PREFIX))
    .forEach((key) => {
      data[key.replace(PREFIX, '')] = JSON.parse(window.localStorage.getItem(key) ?? 'null')
    })
  return data
}
