import { useMemo, useState } from 'react'
import {
  filterCatalogProducts,
  getCatalogCategories,
  sortCatalogProducts,
} from '../utils/catalogProducts.js'

const defaultFilters = {
  searchQuery: '',
  category: 'all',
  inStockOnly: false,
  discountedOnly: false,
  sortBy: 'featured',
}

export function useCatalogProductsView(products) {
  const [searchQuery, setSearchQuery] = useState(defaultFilters.searchQuery)
  const [category, setCategory] = useState(defaultFilters.category)
  const [inStockOnly, setInStockOnly] = useState(defaultFilters.inStockOnly)
  const [discountedOnly, setDiscountedOnly] = useState(defaultFilters.discountedOnly)
  const [sortBy, setSortBy] = useState(defaultFilters.sortBy)

  const categories = useMemo(() => getCatalogCategories(products), [products])

  const visibleProducts = useMemo(() => {
    const filteredProducts = filterCatalogProducts(products, {
      searchQuery,
      category,
      inStockOnly,
      discountedOnly,
    })

    return sortCatalogProducts(filteredProducts, sortBy)
  }, [products, searchQuery, category, inStockOnly, discountedOnly, sortBy])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    category !== defaultFilters.category ||
    inStockOnly ||
    discountedOnly ||
    sortBy !== defaultFilters.sortBy

  function resetFilters() {
    setSearchQuery(defaultFilters.searchQuery)
    setCategory(defaultFilters.category)
    setInStockOnly(defaultFilters.inStockOnly)
    setDiscountedOnly(defaultFilters.discountedOnly)
    setSortBy(defaultFilters.sortBy)
  }

  return {
    searchQuery,
    setSearchQuery,
    category,
    setCategory,
    inStockOnly,
    setInStockOnly,
    discountedOnly,
    setDiscountedOnly,
    sortBy,
    setSortBy,
    categories,
    visibleProducts,
    hasActiveFilters,
    resetFilters,
  }
}