import { useCompare } from '../../../hooks/useCompare.jsx'

function CompareButton({ product }) {
    const { isCompared, toggleCompare } = useCompare()
    const compared = isCompared(product.id)

    return (
        <button
            type="button"
            className="product-card__action-button product-card__action-button--compare"
            onClick={() => toggleCompare(product.id)}
            aria-pressed={compared}
            aria-label={
                compared
                    ? `Remove ${product.title} from comparison`
                    : `Add ${product.title} to comparison`
            }
        >
            {compared ? 'Remove from compare' : 'Add to compare'}
        </button>
    )
}

export default CompareButton;