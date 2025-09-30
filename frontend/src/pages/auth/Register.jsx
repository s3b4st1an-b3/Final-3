import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/auth'

export default function Register() {
  const navigate = useNavigate()
  const { register, isLoading, error } = useAuthStore()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('vendedor')

  const onSubmit = async (e) => {
    e.preventDefault()
    const res = await register({ username, password, role })
    if (res) navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-panel rounded-2xl p-6">
        <h1 className="text-2xl font-semibold mb-4 tracking-tight">Registro</h1>
        {error && (
          <div className="mb-3 text-sm text-red-600">{error}</div>
        )}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-gray-700">Usuario</label>
            <input className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" value={username} onChange={(e)=>setUsername(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm mb-1 text-gray-700">Email</label>
            <input type="email" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" value={email} onChange={(e)=>setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-1 text-gray-700">Contraseña</label>
            <input type="password" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm mb-1 text-gray-700">Rol</label>
            <select className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" value={role} onChange={(e)=>setRole(e.target.value)}>
              <option value="vendedor">vendedor</option>
              <option value="admin">admin</option>
            </select>
          </div>
          <button disabled={isLoading} className="w-full pill-btn">
            {isLoading ? 'Creando...' : 'Crear cuenta'}
          </button>
        </form>
        <p className="mt-4 text-sm">
          ¿Ya tienes cuenta? <Link to="/login" className="text-blue-700 hover:underline">Inicia sesión</Link>
        </p>
      </div>
    </div>
  )
}


