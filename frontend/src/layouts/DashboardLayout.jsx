import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth'

export default function DashboardLayout() {
  const navigate = useNavigate()
  const { logout } = useAuthStore()

  const onLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-20 bg-white/95 border-b backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <nav className="flex items-center gap-6 text-sm">
              <Link to="/products" className="text-gray-700 hover:text-gray-900">Productos</Link>
              <Link to="/orders" className="text-gray-700 hover:text-gray-900">Pedidos</Link>
            </nav>
          </div>
          <button onClick={onLogout} className="pill-btn--secondary rounded-full px-3 py-1.5 text-sm">Cerrar sesión</button>
        </div>
      </header>
      <main className="flex-1">
        <div className="max-w-6xl mx-auto p-6">
          <div className="glass-panel rounded-2xl p-6">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  )
}


