import { createContext, useContext } from 'react'

export const COMPARE_STORAGE_KEY = 'test-task-react-web-app:compare'
export const MAX_COMPARE_ITEMS = 3

export const CompareContext = createContext(null)

export function readCompareIds() {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedValue = window.localStorage.getItem(COMPARE_STORAGE_KEY)

    if (!storedValue) {
      return []
    }

    const parsedValue = JSON.parse(storedValue)

    if (!Array.isArray(parsedValue)) {
      return []
    }

    return parsedValue
      .map((value) => Number(value))
      .filter((value) => Number.isFinite(value))
      .slice(0, MAX_COMPARE_ITEMS)
  } catch {
    return []
  }
}

export function useCompare() {
  const context = useContext(CompareContext)

  if (!context) {
    throw new Error('useCompare must be used within CompareProvider')
  }

  return context
}