import { Outlet } from 'react-router-dom'
import TopNavigationBar from '../ui/TopNavigationBar.jsx'

export default function MainLayout() {
  return (
    <div className="app-shell">
      <TopNavigationBar />
      <main id="center">
        <Outlet />
      </main>
    </div>
  )
}