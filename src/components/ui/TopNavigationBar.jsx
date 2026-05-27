import { NavLink } from 'react-router-dom'
import HeartIcon from './icons/HeartIcon.jsx'
const linkClassName = ({ isActive }) =>
  `top-navigation__link${isActive ? ' top-navigation__link--active' : ''}`

function TopNavigationBar() {
  return (
    <header className="top-navigation">
      <div className="top-navigation__brand">
        <NavLink className={linkClassName} to="/catalog">
          Catalog
        </NavLink>
      </div>

      <nav className="top-navigation__links" aria-label="Primary">
        <NavLink className={linkClassName} to="/favorites">
          <HeartIcon aria-hidden="true" product={null} />
        </NavLink>
        <NavLink className={linkClassName} to="/compare">
          Compare
        </NavLink>
      </nav>
    </header>
  )
}

export default TopNavigationBar