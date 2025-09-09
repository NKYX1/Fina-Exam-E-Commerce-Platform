import { Link, useParams } from 'react-router-dom'

export default function OrderConfirmation(){
  const { orderId } = useParams()
  return (
    <div className="card" style={{textAlign:'center'}}>
      <h2 style={{marginTop:0}}>Thank you! 🎉</h2>
      <p>Your order has been placed successfully.</p>
      <p>Order ID: <strong>{orderId}</strong></p>
      <div className="row" style={{justifyContent:'center', marginTop:14}}>
        <Link to="/orders" className="btn">View Order History</Link>
        <Link to="/shop" className="btn ghost">Continue Shopping</Link>
      </div>
    </div>
  )
}
