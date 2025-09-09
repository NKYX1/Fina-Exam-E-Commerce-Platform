import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { PRODUCTS } from '../data/products.js'

const StoreCtx = createContext(null)

const getLS = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }){
  const [products] = useState(PRODUCTS)
  const [cart, setCart] = useState(getLS('cart', []))
  const [orders, setOrders] = useState(getLS('orders', []))
  const [profile, setProfile] = useState(getLS('profile', {
    name: 'Guest',
    email: 'guest@example.com',
    address: '',
    city: '',
    country: '',
    zip: ''
  }))

  useEffect(()=>localStorage.setItem('cart', JSON.stringify(cart)), [cart])
  useEffect(()=>localStorage.setItem('orders', JSON.stringify(orders)), [orders])
  useEffect(()=>localStorage.setItem('profile', JSON.stringify(profile)), [profile])

  const addToCart = (product, qty=1) => {
    setCart(prev=>{
      const i = prev.findIndex(p=>p.id===product.id)
      if (i>-1){
        const copy = [...prev]; copy[i] = { ...copy[i], qty: copy[i].qty + qty }
        return copy
      }
      return [...prev, { id: product.id, title: product.title, price: product.price, image: product.image, qty }]
    })
  }
  const removeFromCart = (id) => setCart(prev=>prev.filter(i=>i.id!==id))
  const updateQty = (id, qty) => setCart(prev=>prev.map(i=> i.id===id ? { ...i, qty } : i))
  const clearCart = () => setCart([])

  const updateProfile = (data) => setProfile(prev=>({ ...prev, ...data }))

  const placeOrder = (shipping, payment) => {
    const id = Math.random().toString(36).slice(2,8).toUpperCase()
    const total = cart.reduce((sum, i)=> sum + i.price * i.qty, 0)
    const order = {
      id, items: cart, total, createdAt: new Date().toISOString(),
      shipping, payment
    }
    setOrders(prev=>[order, ...prev])
    clearCart()
    return order
  }

  const value = useMemo(()=>({ products, cart, addToCart, removeFromCart, updateQty, clearCart,
    orders, placeOrder, profile, updateProfile }), [products, cart, orders, profile])

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export const useStore = () => useContext(StoreCtx)
