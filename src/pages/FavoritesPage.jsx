import ProductGrid from '../components/product/ProductGrid.jsx'
import { useFavorites } from '../hooks/useFavorites.jsx'
import { useProducts } from '../hooks/useProducts.jsx'
import { useMemo } from 'react'

export default function FavoritesPage() {
  const { products, loading, error } = useProducts()
  const { favoriteIds } = useFavorites()

  const favoriteProducts = useMemo(
    () => products.filter((product) => favoriteIds.includes(product.id)),
    [products, favoriteIds],
  )

  return (
    <div className="favorites-page">
      <section className="favorites-page__section" aria-label="Saved favorites">
        {loading ? (
          <p className="favorites-page__state" role="status" aria-live="polite">
            Loading favorites...
          </p>
        ) : null}

        {error ? (
          <p className="favorites-page__error" role="alert">
            {error}
          </p>
        ) : null}

        {!loading && !error ? (
          <p className="favorites-page__results-count" aria-live="polite">
            Showing {favoriteProducts.length} saved products
          </p>
        ) : null}

        {!loading && !error ? (
          <ProductGrid
            products={favoriteProducts}
            emptyMessage="No favorites yet. Add products from the catalog to save them here."
          />
        ) : null}
      </section>
    </div>
  )
}