import { SORT_OPTIONS } from '../utils/catalogProducts.js'

function CatalogControls({
  searchQuery,
  onSearchQueryChange,
  category,
  onCategoryChange,
  categories,
  inStockOnly,
  onInStockOnlyChange,
  discountedOnly,
  onDiscountedOnlyChange,
  sortBy,
  onSortByChange,
  onReset,
  hasActiveFilters,
}) {
  return (
    <section className="catalog-controls" aria-label="Catalog filters and sorting">
      <div className="catalog-controls__field catalog-controls__field--search">
        <label className="catalog-controls__label" htmlFor="catalog-search">
          Search products
        </label>
        <input
          id="catalog-search"
          className="catalog-controls__input"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          placeholder="Search by title, brand, or category"
          aria-label="Search products by title, brand, or category"
        />
      </div>

      <div className="catalog-controls__group">
        <div className="catalog-controls__field">
          <label className="catalog-controls__label" htmlFor="catalog-category">
            Category
          </label>
          <select
            id="catalog-category"
            className="catalog-controls__select"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((categoryName) => (
              <option key={categoryName} value={categoryName}>
                {categoryName}
              </option>
            ))}
          </select>
        </div>

        <div className="catalog-controls__field">
          <label className="catalog-controls__label" htmlFor="catalog-sort">
            Sort by
          </label>
          <select
            id="catalog-sort"
            className="catalog-controls__select"
            value={sortBy}
            onChange={(event) => onSortByChange(event.target.value)}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="catalog-controls__toggles" role="group" aria-label="Catalog filters">
        <label className="catalog-controls__checkbox">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => onInStockOnlyChange(event.target.checked)}
          />
          <span>Only in-stock products</span>
        </label>

        <label className="catalog-controls__checkbox">
          <input
            type="checkbox"
            checked={discountedOnly}
            onChange={(event) => onDiscountedOnlyChange(event.target.checked)}
          />
          <span>Only discounted products</span>
        </label>
      </div>

      <div className="catalog-controls__actions">
        <button
          type="button"
          className="catalog-controls__reset-button"
          onClick={onReset}
          disabled={!hasActiveFilters}
        >
          Reset filters
        </button>
      </div>
    </section>
  )
}

export default CatalogControls