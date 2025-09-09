export const PRODUCTS = Array.from({length: 24}).map((_,i)=>{
  const id = i+1
  return {
    id,
    title: `Product ${id}`,
    price: Number((Math.random()*90 + 10).toFixed(2)),
    image: `https://picsum.photos/seed/ecom-${id}/400/300`,
    description: "A well-crafted item designed for modern lifestyles. Durable, lightweight, and dependable."
  }
})
