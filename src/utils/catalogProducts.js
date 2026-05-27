const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating-desc', label: 'Rating: high to low' },
  { value: 'rating-asc', label: 'Rating: low to high' },
  { value: 'title-asc', label: 'Title: A-Z' },
]

function normalizeText(value) {
  return value.trim().toLowerCase()
}

function toSafeNumber(value) {
  const numericValue = Number(value)

  return Number.isFinite(numericValue) ? numericValue : 0
}

function getCatalogCategories(products) {
  return [...new Set(products.map((product) => product.category?.trim()).filter(Boolean))].sort(
    (leftCategory, rightCategory) => leftCategory.localeCompare(rightCategory),
  )
}

function filterCatalogProducts(products, filters) {
  const normalizedQuery = normalizeText(filters.searchQuery)
  const selectedCategory = filters.category

  return products.filter((product) => {
    const title = product.title ?? ''
    const brand = product.brand ?? ''
    const category = product.category ?? ''
    const matchesQuery =
      !normalizedQuery ||
      [title, brand, category].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      )
    const matchesCategory =
      selectedCategory === 'all' || category.toLowerCase() === selectedCategory.toLowerCase()
    const matchesStock = !filters.inStockOnly || toSafeNumber(product.stock) > 0
    const matchesDiscount =
      !filters.discountedOnly || toSafeNumber(product.discountPercentage) > 0

    return matchesQuery && matchesCategory && matchesStock && matchesDiscount
  })
}

function sortCatalogProducts(products, sortBy) {
  const items = [...products]

  switch (sortBy) {
    case 'price-asc':
      return items.sort(
        (leftProduct, rightProduct) => toSafeNumber(leftProduct.price) - toSafeNumber(rightProduct.price),
      )
    case 'price-desc':
      return items.sort(
        (leftProduct, rightProduct) => toSafeNumber(rightProduct.price) - toSafeNumber(leftProduct.price),
      )
    case 'rating-desc':
      return items.sort(
        (leftProduct, rightProduct) =>
          toSafeNumber(rightProduct.rating) - toSafeNumber(leftProduct.rating),
      )
    case 'rating-asc':
      return items.sort(
        (leftProduct, rightProduct) =>
          toSafeNumber(leftProduct.rating) - toSafeNumber(rightProduct.rating),
      )
    case 'title-asc':
      return items.sort((leftProduct, rightProduct) =>
        (leftProduct.title ?? '').localeCompare(rightProduct.title ?? ''),
      )
    default:
      return items
  }
}

export { SORT_OPTIONS, filterCatalogProducts, getCatalogCategories, sortCatalogProducts }