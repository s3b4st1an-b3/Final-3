import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../../lib/api'

export default function OrderDetail() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await api.get(`/api/orders/${id}`)
      setOrder(data)
    } catch (e) {
      setError('No se pudo cargar el pedido')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [id])

  const onCancel = async () => {
    if (!confirm('¿Cancelar pedido?')) return
    try {
      await api.put(`/api/orders/${id}/cancel`)
      await load()
      alert('Pedido cancelado')
    } catch (e) {
      alert('No se pudo cancelar')
    }
  }

  if (loading) return <div>Cargando...</div>
  if (error) return <div className="text-red-600">{error}</div>
  if (!order) return <div>No encontrado</div>

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Pedido {order.id || order._id}</h1>
        {order.status !== 'cancelled' && (
          <button onClick={onCancel} className="text-red-600">Cancelar</button>
        )}
      </div>
      <div>Estado: {order.status}</div>
      <div className="bg-white border rounded">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="p-2">Producto</th>
              <th className="p-2">Cantidad</th>
              <th className="p-2">Precio</th>
            </tr>
          </thead>
          <tbody>
            {(order.items || []).map((it, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-2">{it.product?.name || it.productName}</td>
                <td className="p-2">{it.quantity}</td>
                <td className="p-2">${it.price || it.product?.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


