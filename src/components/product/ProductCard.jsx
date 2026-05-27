import HeartIcon from '../ui/icons/HeartIcon.jsx'
import CompareButton from '../ui/icons/CompareButton.jsx'

function ProductCard({ product }) {
  const image = product.image ?? product.thumbnail ?? product.images?.[0] ?? ''
  const brand = product.brand?.trim()
  const category = product.category?.trim()
  const discount = product.discountPercentage
  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price)
  const stockStatus = product.stock > 0 ? 'In stock' : 'Out of stock'

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img
          src={image}
          alt={product.title}
          className="product-card__image"
          loading="lazy"
        />
      </div>

      <div className="product-card__content">
        <p className="product-card__category">{category}</p>
        <h3 className="product-card__title">{product.title}</h3>

        {brand ? <p className="product-card__brand">{brand}</p> : null}

        <div className="product-card__meta">
          <p className="product-card__price">{price}</p>
          {typeof discount === 'number' ? (
            <p className="product-card__discount">{discount}% off</p>
          ) : null}
        </div>

        <p className="product-card__rating">Rating: {product.rating}</p>
        <p className="product-card__stock">{stockStatus}</p>
      </div>

      <div className="product-card__actions">
        <HeartIcon product={product} />
        <CompareButton product={product} />
      </div>
    </article>
  )
}

export default ProductCard