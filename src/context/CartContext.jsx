import { createContext, useContext, useEffect, useState } from 'react'
import { getListingById, formatPrice } from '../data/seedData'

const CartContext = createContext({})

export const useCart = () => useContext(CartContext)

const CART_STORAGE_KEY = 'markethub_cart'

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY)
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch (e) {
        console.error('Error loading cart:', e)
      }
    }
  }, [])

  // Save cart to localStorage when items change
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  // Add item to cart
  const addItem = (listingId, quantity = 1) => {
    const listing = getListingById(listingId)
    if (!listing) return

    setItems(prev => {
      const existingIndex = prev.findIndex(item => item.listingId === listingId)

      if (existingIndex >= 0) {
        // Update quantity if item exists
        const updated = [...prev]
        updated[existingIndex].quantity += quantity
        return updated
      }

      // Add new item
      return [...prev, {
        listingId,
        title: listing.title,
        price: listing.price,
        image: listing.images[0],
        vendorName: listing.vendorName,
        quantity
      }]
    })
  }

  // Remove item from cart
  const removeItem = (listingId) => {
    setItems(prev => prev.filter(item => item.listingId !== listingId))
  }

  // Update item quantity
  const updateQuantity = (listingId, quantity) => {
    if (quantity <= 0) {
      removeItem(listingId)
      return
    }

    setItems(prev => prev.map(item =>
      item.listingId === listingId
        ? { ...item, quantity }
        : item
    ))
  }

  // Clear entire cart
  const clearCart = () => {
    setItems([])
  }

  // Calculate totals
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  // Toggle cart sidebar
  const openCart = () => setIsOpen(true)
  const closeCart = () => setIsOpen(false)
  const toggleCart = () => setIsOpen(prev => !prev)

  const value = {
    items,
    itemCount,
    subtotal,
    formattedSubtotal: formatPrice(subtotal),
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    toggleCart
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}
