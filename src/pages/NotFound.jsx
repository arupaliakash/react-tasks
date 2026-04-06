import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 gap-6 px-4">
      <div className="text-7xl">🔍</div>
      <h1 className="text-6xl font-extrabold text-white">404</h1>
      <h2 className="text-xl font-semibold text-white">Page Not Found</h2>
      <p className="text-white/40 text-sm text-center">The page you're looking for doesn't exist or has been moved.</p>
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-sm text-indigo-300 hover:text-white hover:bg-indigo-500/20 px-4 py-2 rounded-full border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-200"
      >
        ← Go to Home
      </button>
    </div>
  )
}
