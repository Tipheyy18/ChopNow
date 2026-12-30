import { createContext, useContext, useEffect, useState } from 'react'
import { meals } from '../data/meals.js'

const CartContext = createContext(null)
const cartStorageKey = 'chopnow-cart'
const mealIds = new Set(meals.map((meal) => meal.id))
const mealPrices = new Map(meals.map((meal) => [meal.id, meal.price]))

function readStoredCart() {
  try {
    const storedCart = window.localStorage.getItem(cartStorageKey)

    if (storedCart === null) {
      return []
    }

    const parsedCart = JSON.parse(storedCart)

    if (!Array.isArray(parsedCart)) {
      console.error('Saved ChopNow cart is invalid; starting with an empty cart.')
      return []
    }

    const validItems = parsedCart.filter(
      (item) =>
        item !== null &&
        mealIds.has(item.mealId) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    )

    if (validItems.length !== parsedCart.length) {
      console.error('Invalid items in the saved cart were ignored.')
    }

    return validItems
  } catch (error) {
    console.error('Unable to read the saved ChopNow cart.', error)
    return []
  }
}

function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)
  const [storageError, setStorageError] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(cartStorageKey, JSON.stringify(items))
      setStorageError('')
    } catch (error) {
      console.error('Unable to save the ChopNow cart.', error)
      setStorageError('Your cart could not be saved in this browser.')
    }
  }, [items])

  function addToCart(mealId) {
    if (!mealIds.has(mealId)) {
      console.error(`Cannot add unknown meal "${mealId}" to the cart.`)
      return
    }

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.mealId === mealId)

      if (existingItem) {
        return currentItems.map((item) =>
          item.mealId === mealId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentItems, { mealId, quantity: 1 }]
    })
  }

  function changeQuantity(mealId, adjustment) {
    if (adjustment !== 1 && adjustment !== -1) {
      console.error('Cart quantity adjustment must be 1 or -1.')
      return
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.mealId === mealId
          ? { ...item, quantity: Math.max(1, item.quantity + adjustment) }
          : item,
      ),
    )
  }

  function removeFromCart(mealId) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.mealId !== mealId),
    )
  }

  function clearCart() {
    setItems([])
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce(
    (total, item) => total + mealPrices.get(item.mealId) * item.quantity,
    0,
  )

  return (
    <CartContext.Provider
      value={{
        addToCart,
        changeQuantity,
        clearCart,
        itemCount,
        items,
        removeFromCart,
        storageError,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

function useCart() {
  const context = useContext(CartContext)

  if (context === null) {
    throw new Error('useCart must be used within a CartProvider.')
  }

  return context
}

export { CartProvider, useCart }
