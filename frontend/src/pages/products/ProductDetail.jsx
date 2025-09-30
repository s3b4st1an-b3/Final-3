import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../../lib/api'

export default function ProductDetail() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      setError(null)
      try {
        const { data } = await api.get(`/api/products/${id}`)
        setItem(data)
      } catch (e) {
        setError('No se pudo cargar el producto')
      } finally {
        setLoading(false)
      }
    })()
  }, [id])

  if (loading) return <div>Cargando...</div>
  if (error) return <div className="text-red-600">{error}</div>
  if (!item) return <div>No encontrado</div>

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold tracking-tight">{item.name}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel rounded-xl p-4">
          <div className="text-sm text-gray-600">Precio</div>
          <div className="text-lg font-semibold">${item.price}</div>
        </div>
        <div className="glass-panel rounded-xl p-4">
          <div className="text-sm text-gray-600">Stock</div>
          <div className="text-lg font-semibold">{item.stock}</div>
        </div>
      </div>
      <div className="mt-3">
        <Link to={`/products/${id}/edit`} className="text-amber-600">Editar</Link>
      </div>
    </div>
  )
}


