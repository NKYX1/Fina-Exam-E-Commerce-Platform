import { useStore } from '../context/StoreContext.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { Link } from 'react-router-dom'

export default function Orders(){
  const { orders } = useStore()

  if (orders.length===0){
    return (
      <EmptyState
        title="No orders yet"
        subtitle="Place your first order to see it here."
        cta={<Link to="/shop" className="btn">Go Shopping</Link>}
      />
    )
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>Order History</h2>
      <table className="table">
        <thead><tr><th>Order ID</th><th>Date</th><th>Items</th><th>Total</th><th>Payment</th></tr></thead>
        <tbody>
          {orders.map(o=> (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
              <td>{o.items.reduce((sum,i)=>sum+i.qty,0)}</td>
              <td>${o.total.toFixed(2)}</td>
              <td>{o.payment.toUpperCase()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
