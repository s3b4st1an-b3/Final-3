import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'
import { useAuthStore } from '../../store/auth'

export default function ProductsList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const user = useAuthStore((s) => s.user)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await api.get('/api/products')
      setItems(Array.isArray(data) ? data : data?.products || [])
    } catch (e) {
      setError(e?.response?.data?.message || 'Error al cargar productos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const onDelete = async (id) => {
    if (!confirm('¿Eliminar producto?')) return
    try {
      await api.delete(`/api/products/${id}`)
      setItems((prev) => prev.filter((p) => p.id !== id && p._id !== id))
    } catch (e) {
      alert(e?.response?.data?.message || 'No se pudo eliminar')
    }
  }

  if (loading) return <div>Cargando...</div>
  if (error) return <div className="text-red-600">{error}</div>

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Productos</h1>
        <Link to="/products/new" className="pill-btn">Nuevo</Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((p) => (
          <div key={p.id || p._id} className="card p-4">
            <h3 className="font-semibold text-lg">{p.name}</h3>
            <p className="text-sm text-gray-600">Precio: ${p.price}</p>
            <p className="text-sm text-gray-600">Stock: {p.stock}</p>
            <div className="mt-3 flex gap-3 text-sm">
              <Link to={`/products/${p.id || p._id}`} className="text-blue-600">Ver</Link>
              <Link to={`/products/${p.id || p._id}/edit`} className="text-amber-600">Editar</Link>
              {user?.role === 'admin' && (
                <button onClick={() => onDelete(p.id || p._id)} className="text-red-600">Eliminar</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


