'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'

export interface CartItem {
  productId: string
  name: string
  quantity: number
  unit: 'piece' | 'dozen' | 'kg' | 'thar'
  price: number
  image_url: string | null
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (productId: string, unit: string) => void
  updateItem: (productId: string, unit: string, item: Partial<CartItem>) => void

  clearCart: () => void
  total: number
  itemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = useCallback((item: CartItem) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.productId === item.productId && i.unit === item.unit)
      if (existingItem) {
        return prevItems.map((i) =>
          i.productId === item.productId && i.unit === item.unit
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        )
      }
      return [...prevItems, item]
    })
  }, [])

  const removeItem = useCallback((productId: string, unit: string) => {
    setItems((prevItems) => prevItems.filter((i) => i.productId !== productId || i.unit !== unit))
  }, [])

  const updateItem = useCallback((productId: string, unit: string, updates: Partial<CartItem>) => {
    setItems((prevItems) =>
      prevItems.map((i) =>
        i.productId === productId && i.unit === unit ? { ...i, ...updates } : i
      )
    )
  }, [])


  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateItem, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
