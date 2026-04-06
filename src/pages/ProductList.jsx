import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products')
        return res.text()
      })
      .then(text => {
        if (!text) throw new Error('No data found')
        return JSON.parse(text)
      })
      .then(data => setProducts(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-indigo-300 text-sm">Loading products...</p>
      </div>
    </div>
  )

  if (error || !products.length) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4 relative overflow-hidden">
      <div className="absolute w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-80 h-80 bg-purple-600/20 rounded-full blur-3xl bottom-10 -right-20 pointer-events-none" />
      <div className="relative z-10 bg-white/5 border border-white/10 rounded-3xl px-10 py-14 flex flex-col items-center gap-5 shadow-2xl shadow-black/40 max-w-md w-full text-center">
        <div className="w-24 h-24 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-5xl">
          🛒
        </div>
        <h2 className="text-3xl font-extrabold text-white">No Data Found</h2>
        <div className="w-12 h-0.5 bg-indigo-500/40 rounded-full" />
        <p className="text-white/40 text-sm leading-relaxed">We couldn't load the products. Please try again later.</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-2 flex items-center gap-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-6 py-2.5 rounded-full border border-indigo-500/30 hover:border-indigo-400/60 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-200"
        >
          ↺ Try Again
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative overflow-hidden">

      {/* background glow blobs */}
      <div className="absolute w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-80 h-80 bg-purple-600/20 rounded-full blur-3xl top-1/2 -right-20 pointer-events-none" />
      <div className="absolute w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl bottom-10 left-1/3 pointer-events-none" />

      <header className="bg-white/5 backdrop-blur-md border-b border-white/10 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">🛍️ Ahex Shop Zone</h1>
          <span className="text-xs sm:text-sm text-indigo-300 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            {products.length} products
          </span>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            All Products
          </h2>
          <p className="text-indigo-300/70 text-sm mt-1">Discover our latest collection</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map(product => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden cursor-pointer
                         hover:bg-indigo-500/20 hover:border-indigo-400/50
                         hover:shadow-xl hover:shadow-indigo-500/20
                         hover:-translate-y-1 transition-all duration-200 flex flex-col"
            >
              <div className="bg-white/90 flex items-center justify-center h-48 sm:h-52 p-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full object-contain group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <div className="p-4 flex flex-col gap-2 flex-1">
                <span className="text-xs font-medium text-indigo-400 uppercase tracking-wide">
                  {product.category}
                </span>
                <p className="text-sm font-semibold text-white/90 line-clamp-2 flex-1">
                  {product.title}
                </p>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                  <span className="text-base sm:text-lg font-bold text-indigo-300">${product.price}</span>
                  <span className="text-xs text-yellow-400 font-medium bg-yellow-400/10 px-2 py-0.5 rounded-full border border-yellow-400/20">
                    ⭐ {product.rating?.rate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
