import ProductCard from './ProductCard.jsx'

function ProductGrid({ products, emptyMessage = 'No products available.' }) {
	if (!products?.length) {
		return <p className="product-grid__empty">{emptyMessage}</p>
	}

	return (
		<section className="product-grid" aria-label="Products">
			{products.map((product) => (
				<ProductCard key={product.id} product={product} />
			))}
		</section>
	)
}

export default ProductGrid
