import './styles/index.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import ComparePage from './pages/ComparePage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import CompareProvider from './providers/CompareProvider.jsx'
import FavoritesProvider from './providers/FavoritesProvider.jsx'

function App() {
  return (
    <FavoritesProvider>
      <CompareProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Navigate to="catalog" replace />} />
              <Route path="catalog" element={<CatalogPage />} />
              <Route path="favorites" element={<FavoritesPage />} />
              <Route path="compare" element={<ComparePage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CompareProvider>
    </FavoritesProvider>
  )
}

export default App
