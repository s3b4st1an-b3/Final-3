import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../../lib/api'

export default function ProductForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)
  const [values, setValues] = useState({ name: '', price: '', stock: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isEdit) return
    ;(async () => {
      try {
        const { data } = await api.get(`/api/products/${id}`)
        setValues({ name: data.name || '', price: data.price || '', stock: data.stock || '' })
      } catch (e) {
        setError('No se pudo cargar el producto')
      }
    })()
  }, [id, isEdit])

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = { ...values, price: Number(values.price), stock: Number(values.stock) }
      if (isEdit) await api.put(`/api/products/${id}`, payload)
      else await api.post('/api/products', payload)
      navigate('/products')
    } catch (e) {
      setError(e?.response?.data?.message || 'Error al guardar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-semibold mb-4 tracking-tight">{isEdit ? 'Editar' : 'Nuevo'} producto</h1>
      {error && <div className="mb-3 text-sm text-red-600">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1 text-gray-700">Nombre</label>
          <input className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" value={values.name} onChange={(e)=>setValues(v=>({...v, name:e.target.value}))} required />
        </div>
        <div>
          <label className="block text-sm mb-1 text-gray-700">Precio</label>
          <input type="number" step="0.01" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" value={values.price} onChange={(e)=>setValues(v=>({...v, price:e.target.value}))} required />
        </div>
        <div>
          <label className="block text-sm mb-1 text-gray-700">Stock</label>
          <input type="number" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" value={values.stock} onChange={(e)=>setValues(v=>({...v, stock:e.target.value}))} required />
        </div>
        <button disabled={loading} className="pill-btn">
          {loading ? 'Guardando...' : 'Guardar'}
        </button>
      </form>
    </div>
  )
}


