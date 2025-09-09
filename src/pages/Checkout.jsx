import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function Checkout(){
  const { cart, updateQty, removeFromCart, profile, placeOrder } = useStore()
  const navigate = useNavigate()

  const [shipping, setShipping] = useState({
    name: profile.name || '',
    email: profile.email || '',
    address: profile.address || '',
    city: profile.city || '',
    country: profile.country || '',
    zip: profile.zip || ''
  })
  const [payment, setPayment] = useState('card') // default selected (US‑17)
  const [error, setError] = useState('')

  const total = cart.reduce((sum, i)=> sum + i.price*i.qty, 0)

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (cart.length===0){
      setError('Your cart is empty. Add items before checking out.')
      return
    }
    if (!shipping.name || !shipping.email || !shipping.address){
      setError('Please fill in required shipping fields: name, email, and address.')
      return
    }
    const order = placeOrder(shipping, payment)
    navigate(`/order-confirmation/${order.id}`, { state: { orderId: order.id } })
  }

  if (cart.length===0){
    return (
      <EmptyState
        title="Your cart is empty"
        subtitle="Browse products and add them to your cart before checking out."
        cta={<button className="btn" onClick={()=>navigate('/shop')}>Go to Shop</button>}
      />
    )
  }

  return (
    <div className="grid">
      <section className="col-8 card">
        <h2 style={{marginTop:0}}>Shipping</h2>
        <form onSubmit={submit} className="row" style={{gap:16}}>
          <div className="two-col" style={{width:'100%'}}>
            <div className="field">
              <label className="label">Full Name *</label>
              <input className="input" value={shipping.name} onChange={e=>setShipping(s=>({...s, name:e.target.value}))}/>
            </div>
            <div className="field">
              <label className="label">Email *</label>
              <input className="input" value={shipping.email} onChange={e=>setShipping(s=>({...s, email:e.target.value}))}/>
            </div>
            <div className="field">
              <label className="label">Address *</label>
              <input className="input" value={shipping.address} onChange={e=>setShipping(s=>({...s, address:e.target.value}))}/>
            </div>
            <div className="field">
              <label className="label">City</label>
              <input className="input" value={shipping.city} onChange={e=>setShipping(s=>({...s, city:e.target.value}))}/>
            </div>
            <div className="field">
              <label className="label">Country</label>
              <input className="input" value={shipping.country} onChange={e=>setShipping(s=>({...s, country:e.target.value}))}/>
            </div>
            <div className="field">
              <label className="label">ZIP</label>
              <input className="input" value={shipping.zip} onChange={e=>setShipping(s=>({...s, zip:e.target.value}))}/>
            </div>
          </div>

          <div className="notice" style={{width:'100%'}}>
            <h3 style={{marginTop:0}}>Payment Method</h3>
            <div role="radiogroup" aria-label="Payment method" className="row">
              <label><input type="radio" name="payment" value="card" checked={payment==='card'} onChange={()=>setPayment('card')} /> Credit/Debit Card</label>
              <label><input type="radio" name="payment" value="paypal" checked={payment==='paypal'} onChange={()=>setPayment('paypal')} /> PayPal</label>
              <label><input type="radio" name="payment" value="cod" checked={payment==='cod'} onChange={()=>setPayment('cod')} /> Cash on Delivery</label>
            </div>
            <p className="muted" style={{marginBottom:0}}>This is a demo checkout. No real payments are processed.</p>
          </div>

          {error && <div className="danger">{error}</div>}

          <div className="row" style={{width:'100%', justifyContent:'flex-end'}}>
            <button type="submit" className="btn primary">Place Order</button>
          </div>
        </form>
      </section>

      <aside className="col-4 card">
        <h3 style={{marginTop:0}}>Order Summary</h3>
        <table className="table">
          <thead><tr><th>Item</th><th>Qty</th><th style={{textAlign:'right'}}>Price</th></tr></thead>
          <tbody>
            {cart.map(i=> (
              <tr key={i.id}>
                <td>{i.title}</td>
                <td>
                  <input type="number" min="1" value={i.qty} onChange={e=>updateQty(i.id, Number(e.target.value))} className="input" style={{width:70}}/>
                  <button className="btn ghost" onClick={()=>removeFromCart(i.id)}>Remove</button>
                </td>
                <td style={{textAlign:'right'}}>${(i.price*i.qty).toFixed(2)}</td>
              </tr>
            ))}
            <tr><td colSpan="3" style={{textAlign:'right'}}><strong>Total: ${total.toFixed(2)}</strong></td></tr>
          </tbody>
        </table>
      </aside>
    </div>
  )
}
