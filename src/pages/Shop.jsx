import { useEffect, useMemo, useState } from 'react'
import { useStore } from '../context/StoreContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import EmptyState from '../components/EmptyState.jsx'

const CHUNK = 6

export default function Shop(){
  const { products } = useStore()
  const [query, setQuery] = useState('')
  const filtered = useMemo(()=>{
    const q = query.trim().toLowerCase()
    return q ? products.filter(p=> p.title.toLowerCase().includes(q) || String(p.price).includes(q)) : products
  }, [products, query])

  const [visible, setVisible] = useState(CHUNK)
  const [loading, setLoading] = useState(false)

  useEffect(()=>{ setVisible(CHUNK) }, [query])

  const onLoadMore = () => {
    if (loading) return
    setLoading(true)
    // Simulate 1s network delay (US‑10 requirement)
    setTimeout(()=>{
      setVisible(v=> Math.min(v + CHUNK, filtered.length))
      setLoading(false)
    }, 1000)
  }

  const canLoadMore = visible < filtered.length

  // Reserve space to avoid layout shift by keeping button container height stable
  const ButtonBar = () => (
    <div style={{display:'flex', justifyContent:'center', marginTop:16, minHeight:46}}>
      {canLoadMore ? (
        <button className="btn" onClick={onLoadMore} disabled={loading} aria-busy={loading}>
          {loading ? 'Loading…' : 'Load More'}
        </button>
      ) : (
        <span className="muted" role="status">You’ve reached the end.</span>
      )}
    </div>
  )

  return (
    <section>
      <div className="toolbar">
        <input className="input" placeholder="Search products…" value={query} onChange={e=>setQuery(e.target.value)} aria-label="Search products"/>
        <span className="muted">Showing {Math.min(visible, filtered.length)} of {filtered.length}</span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No results" subtitle="Try a different search term." />
      ) : (
        <>
          <div className="grid" aria-live="polite">
            {filtered.slice(0, visible).map(p=> (
              <div key={p.id} className="col-3">
                <ProductCard product={p} />
              </div>
            ))}
            {loading && Array.from({length: CHUNK}).map((_,i)=> (
              <div key={'sk'+i} className="col-3">
                <div className="skeleton" aria-hidden="true"></div>
              </div>
            ))}
          </div>
          <ButtonBar />
        </>
      )}
    </section>
  )
}
