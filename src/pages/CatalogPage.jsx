import CatalogControls from '../components/CatalogControls.jsx'
import ProductGrid from '../components/product/ProductGrid.jsx'
import { useCompare } from '../hooks/useCompare.jsx'
import { useCatalogProductsView } from '../hooks/useCatalogProductsView.jsx'
import { useProducts } from '../hooks/useProducts.jsx'

function CatalogPage() {
  const { products, loading, error } = useProducts()
  const { compareMessage } = useCompare()
  const {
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
  } = useCatalogProductsView(products)

  return (
    <div className="catalog-page">
      <CatalogControls
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        category={category}
        onCategoryChange={setCategory}
        categories={categories}
        inStockOnly={inStockOnly}
        onInStockOnlyChange={setInStockOnly}
        discountedOnly={discountedOnly}
        onDiscountedOnlyChange={setDiscountedOnly}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {loading ? (
        <p className="catalog-page__state" role="status" aria-live="polite">
          Loading products...
        </p>
      ) : null}

      {error ? (
        <p className="catalog-page__error" role="alert">
          {error}
        </p>
      ) : null}

      {!loading && !error ? (
        <p className="catalog-page__results-count" aria-live="polite">
          Showing {visibleProducts.length} of {products.length} products
        </p>
      ) : null}

      {compareMessage ? (
        <p className="catalog-page__notice" role="alert">
          {compareMessage}
        </p>
      ) : null}

      {!loading && !error ? (
        <ProductGrid
          products={visibleProducts}
          emptyMessage={hasActiveFilters ? 'No products match the selected criteria.' : 'No products available.'}
        />
      ) : null}
    </div>
  )
}

export default CatalogPage