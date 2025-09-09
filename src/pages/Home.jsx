import { NavLink } from 'react-router-dom'

export default function Home(){
  return (
    <div className="grid">
      <section className="col-12 card" style={{textAlign:'center'}}>
        <h1 style={{margin:'8px 0'}}>Welcome to <span className="badge">E‑Shop</span></h1>
        <p className="muted">Modern demo storefront. Browse products, checkout with a fake payment, manage profile, and view order history.</p>
        <div style={{marginTop:14}}>
          <NavLink to="/shop" className="btn primary">Start Shopping</NavLink>
        </div>
      </section>
    </div>
  )
}
