import { useEffect, useMemo, useState } from 'react'
import { FavoritesContext, FAVORITES_STORAGE_KEY, readFavoriteIds } from '../hooks/useFavorites.jsx'

export default function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(readFavoriteIds)

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds))
    } catch {
      // Ignore storage failures so the UI still works.
    }
  }, [favoriteIds])

  const value = useMemo(() => {
    function toggleFavorite(productId) {
      setFavoriteIds((currentFavoriteIds) =>
        currentFavoriteIds.includes(productId)
          ? currentFavoriteIds.filter((id) => id !== productId)
          : [...currentFavoriteIds, productId],
      )
    }

    function isFavorite(productId) {
      return favoriteIds.includes(productId)
    }

    return {
      favoriteIds,
      toggleFavorite,
      isFavorite,
    }
  }, [favoriteIds])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
