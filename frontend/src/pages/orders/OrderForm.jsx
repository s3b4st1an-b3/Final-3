import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'

export default function OrderForm() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [items, setItems] = useState([]) // {productId, quantity, price}
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    ;(async () => {
      try {
        const { data } = await api.get('/api/products')
        setProducts(Array.isArray(data) ? data : data?.products || [])
      } catch (e) {}
    })()
  }, [])

  const addItem = (productId) => {
    const prod = products.find((p) => (p.id || p._id) === productId)
    if (!prod) return
    setItems((prev) => [...prev, { productId, quantity: 1, price: prod.price }])
  }

  const updateQty = (idx, qty) => {
    setItems((prev) => prev.map((it, i) => i === idx ? { ...it, quantity: Number(qty) } : it))
  }

  const removeItem = (idx) => {
    setItems((prev) => prev.filter((_, i) => i !== idx))
  }

  const total = useMemo(() => items.reduce((acc, it) => acc + (Number(it.price) * Number(it.quantity)), 0), [items])

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = {
        items: items.map((it) => ({ productId: it.productId, quantity: it.quantity })),
      }
      const { data } = await api.post('/api/orders', payload)
      navigate(`/orders/${data.id || data._id}`)
    } catch (e) {
      setError(e?.response?.data?.message || 'Error al crear pedido')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold mb-4 tracking-tight">Nuevo pedido</h1>
      {error && <div className="mb-3 text-sm text-red-600">{error}</div>}
      <div className="mb-3">
        <label className="block text-sm mb-1 text-gray-700">Agregar producto</label>
        <div className="flex gap-2">
          <select className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" id="productSelect">
            {products.map((p) => (
              <option key={p.id || p._id} value={p.id || p._id}>{p.name}</option>
            ))}
          </select>
          <button type="button" onClick={() => {
            const select = document.getElementById('productSelect')
            addItem(select.value)
          }} className="pill-btn">Añadir</button>
        </div>
      </div>
      <form onSubmit={onSubmit} className="space-y-3">
        <div className="space-y-2">
          {items.map((it, idx) => {
            const prod = products.find((p) => (p.id || p._id) === it.productId)
            return (
              <div key={idx} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{prod?.name}</div>
                  <div className="text-sm text-gray-600">$ {prod?.price}</div>
                </div>
                <input type="number" min="1" value={it.quantity} onChange={(e)=>updateQty(idx, e.target.value)} className="w-24 border rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-200" />
                <button type="button" onClick={()=>removeItem(idx)} className="text-red-600">Quitar</button>
              </div>
            )
          })}
        </div>
        <div className="text-right font-semibold">Total: ${total.toFixed(2)}</div>
        <button disabled={loading} className="pill-btn">
          {loading ? 'Creando...' : 'Crear pedido'}
        </button>
      </form>
    </div>
  )
}


