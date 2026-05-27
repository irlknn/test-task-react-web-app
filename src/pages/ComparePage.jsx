import { useMemo } from 'react'
import { useCompare } from '../hooks/useCompare.jsx'
import { useProducts } from '../hooks/useProducts.jsx'

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

export default function ComparePage() {
  const { products, loading, error } = useProducts()
  const { compareIds, compareMessage } = useCompare()

  const compareProducts = useMemo(
    () =>
      compareIds
        .map((productId) => products.find((product) => product.id === productId))
        .filter(Boolean),
    [products, compareIds],
  )

  const rows = [
    {
      label: 'Title',
      render: (product) => product.title,
    },
    {
      label: 'Price',
      render: (product) => formatCurrency(product.price),
    },
    {
      label: 'Rating',
      render: (product) => product.rating,
    },
    {
      label: 'Stock',
      render: (product) => (product.stock > 0 ? 'In stock' : 'Out of stock'),
    },
    {
      label: 'Category',
      render: (product) => product.category ?? '-',
    },
    {
      label: 'Discount percentage',
      render: (product) =>
        typeof product.discountPercentage === 'number'
          ? `${product.discountPercentage}%`
          : '-',
    },
  ]

  return (
    <div className="compare-page">
      <div className="compare-page__header">
        <p>Select up to 3 products to compare</p>
      </div>

      {compareMessage ? (
        <p className="compare-page__notice" role="alert">
          {compareMessage}
        </p>
      ) : null}

      {loading ? (
        <p className="compare-page__state" role="status" aria-live="polite">
          Loading comparison data...
        </p>
      ) : null}
      {error ? (
        <p className="compare-page__error" role="alert">
          {error}
        </p>
      ) : null}

      {!loading && !error ? (
        compareProducts.length ? (
          <div className="compare-page__table-wrap">
            <table className="compare-table">
              <caption className="compare-table__caption">
                Comparison of {compareProducts.length} selected products
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="compare-table__row-label">
                    Attribute
                  </th>
                  {compareProducts.map((product) => (
                    <th key={product.id} scope="col" className="compare-table__product-cell">
                      {product.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="compare-table__row-label">
                      {row.label}
                    </th>
                    {compareProducts.map((product) => (
                      <td key={product.id}>{row.render(product)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="compare-page__empty" aria-live="polite">
            No products selected for comparison yet
          </p>
        )
      ) : null}
    </div>
  )
}