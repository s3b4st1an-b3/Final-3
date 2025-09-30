import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'

export default function OrdersList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await api.get('/api/orders')
      setItems(Array.isArray(data) ? data : data?.orders || [])
    } catch (e) {
      setError(e?.response?.data?.message || 'Error al cargar pedidos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  if (loading) return <div>Cargando...</div>
  if (error) return <div className="text-red-600">{error}</div>

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Pedidos</h1>
        <Link to="/orders/new" className="pill-btn">Nuevo</Link>
      </div>
      <div className="overflow-x-auto bg-white border rounded-xl shadow-sm">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="p-2">ID</th>
              <th className="p-2">Estado</th>
              <th className="p-2">Total</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((o) => (
              <tr key={o.id || o._id} className="border-t">
                <td className="p-2">{o.id || o._id}</td>
                <td className="p-2">{o.status}</td>
                <td className="p-2">${o.total}</td>
                <td className="p-2">
                  <Link to={`/orders/${o.id || o._id}`} className="text-blue-700">Ver</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


