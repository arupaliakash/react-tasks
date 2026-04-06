import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found')
        return res.text()
      })
      .then(text => {
        if (!text) throw new Error('No data found')
        return JSON.parse(text)
      })
      .then(data => setProduct(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-indigo-300 text-sm">Loading product...</p>
      </div>
    </div>
  )

  if (error || !product) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4 relative overflow-hidden">
      <div className="absolute w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-80 h-80 bg-purple-600/20 rounded-full blur-3xl bottom-10 -right-20 pointer-events-none" />
      <div className="relative z-10 bg-white/5 border border-white/10 rounded-3xl px-10 py-14 flex flex-col items-center gap-5 shadow-2xl shadow-black/40 max-w-md w-full text-center">
        <div className="w-24 h-24 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-5xl">
          🛒
        </div>
        <h2 className="text-3xl font-extrabold text-white">No Data Found</h2>
        <div className="w-12 h-0.5 bg-indigo-500/40 rounded-full" />
        <p className="text-white/40 text-sm leading-relaxed">We couldn't load this product. Please try again later.</p>
        <div className="mt-2 flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
          <button
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-6 py-2.5 rounded-full border border-indigo-500/30 hover:border-indigo-400/60 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-200"
          >
            ↺ Try Again
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-sm text-indigo-300 hover:text-white hover:bg-indigo-500/20 px-6 py-2.5 rounded-full border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-200"
          >
            ← Go to Home
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <header className="bg-white/5 backdrop-blur-md border-b border-white/10 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-indigo-300 hover:text-white hover:bg-indigo-500/20
                       px-3 py-1.5 rounded-full border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-200"
          >
            ← Back to products
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-xl shadow-black/30">
          <div className="flex flex-col md:flex-row">

            <div className="md:w-2/5 bg-white/90 flex items-center justify-center p-8 sm:p-12 min-h-64">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-64 sm:max-h-72 object-contain"
              />
            </div>

            <div className="md:w-3/5 p-6 sm:p-8 flex flex-col gap-4">
              <span className="inline-block text-xs font-semibold text-indigo-400 uppercase tracking-widest
                               bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full w-fit">
                {product.category}
              </span>

              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">{product.title}</h2>

              <p className="text-white/50 text-sm leading-relaxed">{product.description}</p>

              <div className="flex items-center gap-2 text-sm">
                <span className="text-yellow-400 text-base">⭐</span>
                <span className="font-semibold text-yellow-300">{product.rating?.rate}</span>
                <span className="text-white/40">({product.rating?.count} reviews)</span>
              </div>

              <div className="mt-auto pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <span className="text-3xl sm:text-4xl font-extrabold text-white">${product.price}</span>
                <button className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700
                                   text-white text-sm font-semibold px-8 py-3 rounded-xl
                                   hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-200">
                  Add to Cart
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}
