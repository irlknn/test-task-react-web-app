import { useFavorites } from '../../../hooks/useFavorites.jsx'

function HeartIcon({ product }) {
    const { isFavorite, toggleFavorite } = useFavorites()
    const heartShape = (<svg
        className="product-card__favorite-icon"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        aria-hidden="true"
        focusable="false"
    >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
    );
    if (!product) {
        return (
            heartShape
        )
    }
    const favorite = isFavorite(product.id)

    return (
        <button
            type="button"
            className={`product-card__action-button product-card__favorite ${favorite ? 'product-card__favorite--active' : ''}`}
            onClick={() => toggleFavorite(product.id)}
            aria-pressed={favorite}
            aria-label={
                favorite ? `Remove ${product.title} from favorites` : `Add ${product.title} to favorites`
            }
        >
            {heartShape}
            <span className="visually-hidden">
                {favorite ? `Remove ${product.title} from favorites` : `Add ${product.title} to favorites`}
            </span>
        </button>
    )
}

export default HeartIcon