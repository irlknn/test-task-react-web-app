import { useEffect, useState } from 'react'
import { getProducts } from '../api/products.api'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadProducts() {
      try {
        setError(null)
        setProducts([])
        setLoading(true)
        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        setProducts([])
        setError(err instanceof Error ? err.message : 'Failed to load products.')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return { products, loading, error }
}