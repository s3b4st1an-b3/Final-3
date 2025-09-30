import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '../../store/auth'

export default function Login() {
  const navigate = useNavigate()
  const { login, token, isLoading, error, init } = useAuthStore()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)

  useEffect(() => {
    init()
  }, [init])

  useEffect(() => {
    if (token) navigate('/')
  }, [token, navigate])

  const onSubmit = async (e) => {
    e.preventDefault()
    const ok = await login({ username, password, remember })
    if (ok) navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-panel rounded-2xl p-6">
        <h1 className="text-2xl font-semibold mb-4 tracking-tight">Iniciar sesión</h1>
        {error && (
          <div className="mb-3 text-sm text-red-600">{error}</div>
        )}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-gray-700">Usuario</label>
            <input className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm mb-1 text-gray-700">Contraseña</label>
            <input type="password" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={remember} onChange={(e)=>setRemember(e.target.checked)} />
            Recordarme
          </label>
          <button disabled={isLoading} className="w-full pill-btn">
            {isLoading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
        <p className="mt-4 text-sm">
          ¿No tienes cuenta? <Link to="/register" className="text-blue-700 hover:underline">Regístrate</Link>
        </p>
      </div>
    </div>
  )
}


