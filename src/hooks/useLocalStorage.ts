import { useCallback, useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../services/storage/localStorageService'

export function useLocalStorage<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readStorage(key, fallback))

  useEffect(() => {
    writeStorage(key, value)
  }, [key, value])

  const reset = useCallback(() => setValue(fallback), [fallback])

  return [value, setValue, reset] as const
}
