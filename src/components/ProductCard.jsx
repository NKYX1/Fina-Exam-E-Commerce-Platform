import { useStore } from '../context/StoreContext.jsx'

export default function ProductCard({ product }){
  const { addToCart } = useStore()
  return (
    <div className="card">
      <img src={product.image} alt={product.title} style={{width:'100%', height:180, objectFit:'cover', borderRadius:12}}/>
      <h3 title={product.title}>{product.title}</h3>
      <div className="row" style={{justifyContent:'space-between', alignItems:'center'}}>
        <span className="price">${product.price.toFixed(2)}</span>
        <button className="btn primary" onClick={()=>addToCart(product, 1)}>Add to Cart</button>
      </div>
    </div>
  )
}
