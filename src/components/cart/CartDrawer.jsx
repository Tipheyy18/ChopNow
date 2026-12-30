import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Button from '../Button.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { meals } from '../../data/meals.js'
import { sampleDeliveryFee } from '../../data/pricing.js'
import { formatNaira } from '../../utils/formatNaira.js'

const mealsById = new Map(meals.map((meal) => [meal.id, meal]))

function CartDrawer({ isOpen, onClose }) {
  const dialogRef = useRef(null)
  const panelRef = useRef(null)
  const { pathname } = useLocation()
  const isCheckout = pathname === '/checkout'
  const {
    changeQuantity,
    itemCount,
    items,
    removeFromCart,
    storageError,
    subtotal,
  } = useCart()
  const cartItems = items.map((item) => ({
    meal: mealsById.get(item.mealId),
    quantity: item.quantity,
  }))

  useEffect(() => {
    const dialog = dialogRef.current

    if (isOpen && dialog && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog?.open) {
      dialog.close()
    }
  }, [isOpen])

  function closeDrawer() {
    dialogRef.current?.close()
  }

  function closeOnBackdropClick(event) {
    const panelBounds = panelRef.current?.getBoundingClientRect()

    if (
      event.target === event.currentTarget &&
      panelBounds &&
      event.clientX < panelBounds.left
    ) {
      closeDrawer()
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeDrawer()
    }
  }

  return (
    <dialog
      aria-labelledby="cart-drawer-title"
      className="cart-drawer fixed inset-0 m-0 h-full w-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-stone-900 backdrop:bg-stone-950/40"
      onCancel={(event) => {
        event.preventDefault()
        closeDrawer()
      }}
      onClick={closeOnBackdropClick}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      ref={dialogRef}
    >
      <section
        className="cart-drawer-panel ml-auto flex h-full w-full max-w-md flex-col overflow-y-auto bg-white p-6 shadow-2xl sm:p-8"
        ref={panelRef}
      >
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
              {isCheckout
                ? 'Review your order'
                : itemCount === 0
                  ? 'A good meal is close'
                  : 'Ready when you are'}
            </p>
            <h2
              className="mt-2 text-2xl font-bold text-stone-900"
              id="cart-drawer-title"
            >
              {isCheckout ? 'Order summary' : 'Your cart'}
            </h2>
          </div>
          <button
            aria-label={isCheckout ? 'Close order summary' : 'Close cart'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            onClick={closeDrawer}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M6 6l12 12M18 6L6 18"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </button>
        </header>

        {storageError && (
          <p
            className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800"
            role="alert"
          >
            {storageError}
          </p>
        )}

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
            <p className="text-lg font-bold text-stone-900">Your cart is empty</p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-stone-600">
              Explore the menu and add something you love.
            </p>
            <Button
              className="mt-5"
              onClick={closeDrawer}
              to="/explore-food"
              variant="dark"
            >
              Explore food
            </Button>
          </div>
        ) : (
          <>
            <ul className="mt-8 min-h-0 flex-1 divide-y divide-stone-100 overflow-y-auto pr-1">
              {cartItems.map(({ meal, quantity }) => (
                <li className="flex gap-3 py-5 first:pt-0" key={meal.id}>
                  <img
                    alt={meal.imageAlt}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    src={meal.image}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-stone-900">{meal.name}</p>
                        <p className="mt-1 text-xs text-stone-500">
                          {meal.restaurant}
                        </p>
                      </div>
                      <p className="shrink-0 text-sm font-semibold text-stone-900">
                        {formatNaira(meal.price * quantity)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div
                        aria-label={`Quantity for ${meal.name}`}
                        className="inline-flex items-center gap-3"
                        role="group"
                      >
                        <button
                          aria-label={`Decrease quantity of ${meal.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-orange-300 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-40"
                          disabled={quantity === 1}
                          onClick={() => changeQuantity(meal.id, -1)}
                          type="button"
                        >
                          −
                        </button>
                        <span
                          aria-live="polite"
                          className="min-w-4 text-center text-sm font-medium text-stone-800"
                        >
                          {quantity}
                        </span>
                        <button
                          aria-label={`Increase quantity of ${meal.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-orange-300 hover:text-orange-700"
                          onClick={() => changeQuantity(meal.id, 1)}
                          type="button"
                        >
                          +
                        </button>
                      </div>
                      <button
                        aria-label={`Remove ${meal.name} from cart`}
                        className="text-xs font-medium text-stone-500 underline decoration-stone-300 underline-offset-4 transition hover:text-orange-700"
                        onClick={() => removeFromCart(meal.id)}
                        type="button"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="shrink-0 border-t border-stone-200 pt-5">
              <div className="flex justify-between text-sm text-stone-600">
                <span>Items</span>
                <span>{itemCount}</span>
              </div>
              <div className="mt-3 flex justify-between text-base font-bold text-stone-900">
                <span>Subtotal</span>
                <span>{formatNaira(subtotal)}</span>
              </div>
              {isCheckout && (
                <>
                  <div className="mt-3 flex justify-between text-sm text-stone-600">
                    <span>Sample delivery fee</span>
                    <span>{formatNaira(sampleDeliveryFee)}</span>
                  </div>
                  <div className="mt-3 flex justify-between border-t border-stone-200 pt-4 text-base font-bold text-stone-900">
                    <span>Total</span>
                    <span>{formatNaira(subtotal + sampleDeliveryFee)}</span>
                  </div>
                </>
              )}
              {!isCheckout ? (
                <>
                  <p className="mt-4 text-xs leading-5 text-stone-500">
                    Delivery fees will be shown at checkout.
                  </p>
                  <Button
                    className="mt-5 w-full"
                    onClick={closeDrawer}
                    to="/checkout"
                    variant="dark"
                  >
                    Proceed to checkout
                  </Button>
                </>
              ) : (
                <Button
                  className="mt-5 w-full"
                  onClick={closeDrawer}
                  variant="dark"
                >
                  Back to checkout
                </Button>
              )}
            </div>
          </>
        )}
      </section>
    </dialog>
  )
}

export default CartDrawer
