import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import './styles/topNavigation.css'
import './styles/catalogPage.css'
import './styles/product.css'
import './styles/favoritePage.css'
import './styles/comparePage.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
