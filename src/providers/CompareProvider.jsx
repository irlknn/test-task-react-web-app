import { useEffect, useMemo, useState } from 'react'
import {
  COMPARE_STORAGE_KEY,
  CompareContext,
  MAX_COMPARE_ITEMS,
  readCompareIds,
} from '../hooks/useCompare.jsx'

export default function CompareProvider({ children }) {
  const [compareIds, setCompareIds] = useState(readCompareIds)
  const [compareMessage, setCompareMessage] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds))
    } catch {
      // Ignore storage failures so the UI still works.
    }
  }, [compareIds])

  useEffect(() => {
    if (!compareMessage) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      setCompareMessage('')
    }, 4000)

    return () => window.clearTimeout(timeoutId)
  }, [compareMessage])

  const value = useMemo(() => {
    function toggleCompare(productId) {
      setCompareIds((currentCompareIds) => {
        if (currentCompareIds.includes(productId)) {
          return currentCompareIds.filter((id) => id !== productId)
        }

        if (currentCompareIds.length >= MAX_COMPARE_ITEMS) {
          setCompareMessage('You can compare up to 3 products only.')
          return currentCompareIds
        }

        setCompareMessage('')
        return [...currentCompareIds, productId]
      })
    }

    function isCompared(productId) {
      return compareIds.includes(productId)
    }

    function clearCompareMessage() {
      setCompareMessage('')
    }

    return {
      compareIds,
      compareMessage,
      toggleCompare,
      isCompared,
      clearCompareMessage,
      maxCompareItems: MAX_COMPARE_ITEMS,
    }
  }, [compareIds, compareMessage])

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}
