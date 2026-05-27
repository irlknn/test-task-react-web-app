import { DATA_URL } from './source.js'

export async function getProducts() {
  if (!DATA_URL) {
    throw new Error('There is no data source, sorry! (Products API is not configured)')
  }

  const response = await fetch(DATA_URL)

  if (!response.ok) {
    throw new Error(`Failed to load products (${response.status})`)
  }

  const contentType = response.headers.get('content-type') ?? ''

  if (!contentType.includes('application/json')) {
    throw new Error('Data source returned invalid data. Wait until it is fixed or contact support.')
  }

  try {
    const data = await response.json()
    return data.products ?? []
  } catch {
    throw new Error('Data source returned invalid JSON. Wait until it is fixed or contact support.')
  }
}