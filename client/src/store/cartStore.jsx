

import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id)

      if (exists) {
        return prev.map((i) =>
          i.id === item.id
            ? { ...i, qty: i.qty + 1 }
            : i
        )
      }

      return [...prev, { ...item, qty: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCart((prev) =>
      prev.filter((i) => i.id !== id)
    )
  }
  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              qty: Math.max(1, i.qty + delta),
            }
          : i
      )
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const addToFavorites = (item) => {
    const exists = favorites.find(
      (fav) => fav.id === item.id
    )

    if (exists) {
      setFavorites((prev) =>
        prev.filter((fav) => fav.id !== item.id)
      )
    } else {
      setFavorites((prev) => [
        ...prev,
        item,
      ])
    }
  }

  const total = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        favorites,
        addToCart,
        removeFromCart,
        changeQty,
        clearCart,
        addToFavorites,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)