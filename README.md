# Product Catalog App

A React product catalog with search, filtering, sorting, favorites, and product comparison.

## Install and Run

From the `test-task-react-web-app/` folder:

```bash
npm install
npm run dev
```

The app will start in the browser at the local Vite development URL shown in the terminal

## What Was Implemented

- Product loading from the API layer
- Product cards with info
- Search by title, brand, and category
- Filters
- Sorting
- Favorites with add/remove behavior, separate favorites page, and `localStorage`
- Compare functionality with up to 3 products, a comparison table
- Loading, empty, and error states for the catalog, favorites page, and compare page
- Responsive layout with plain CSS and accessible button-based controls

## What Was Skipped

- Persist compare list in localStorage

## Known Issues

- The app depends on the API data source being configured correctly and returning JSON with a `products` array
- There is no automated test coverage yet, so changes are currently validated with manual checks and build/lint runs
- Some UI styling is intentionally minimal and may need more finalization

## What I Would Improve With More Time

- Add automated component and integration tests for catalog, favorites, and compare flows
- Improve the compare button state styling
- Add retry actions for API errors
- Add empty-state illustrations or richer UX copy
- Improve accessibility checks with keyboard and screen-reader testing

*** - Of course, real backend and users account management ***
