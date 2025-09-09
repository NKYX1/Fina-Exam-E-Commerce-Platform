import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import { StoreProvider, useStore } from './context/StoreContext.jsx'
import Home from './pages/Home.jsx'
import Shop from './pages/Shop.jsx'
import Checkout from './pages/Checkout.jsx'
import OrderConfirmation from './pages/OrderConfirmation.jsx'
import Profile from './pages/Profile.jsx'
import Orders from './pages/Orders.jsx'

const Header = () => {
  const { cart } = useStore()
  const navigate = useNavigate()
  const count = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <header>
      <nav className="container">
        <div className="brand" onClick={()=>navigate('/')} style={{cursor:'pointer'}}>
          <span className="badge">E‑Shop</span>
          <span>Modern Commerce</span>
        </div>
        <div className="spacer" />
        <NavLink to="/shop" className="btn ghost">Shop</NavLink>
        <NavLink to="/orders" className="btn ghost">Orders</NavLink>
        <NavLink to="/profile" className="btn ghost">Profile</NavLink>
        <button className="btn" onClick={()=>navigate('/checkout')}>
          Cart <span className="pill" aria-label={`Cart items: ${count}`}>{count}</span>
        </button>
      </nav>
    </header>
  )
}

const Footer = () => (
  <div className="footer container">
    <div className="row">
      <div>© {new Date().getFullYear()} E‑Shop. All rights reserved.</div>
      <div className="spacer"></div>
      <div className="muted">Built with React & Vite.</div>
    </div>
  </div>
)

export default function App(){
  return (
    <StoreProvider>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </main>
      <Footer />
    </StoreProvider>
  )
}
