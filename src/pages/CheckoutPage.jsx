import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import { useCart } from '../context/CartContext.jsx'
import { meals } from '../data/meals.js'
import { sampleDeliveryFee } from '../data/pricing.js'
import { formatNaira } from '../utils/formatNaira.js'

const mealsById = new Map(meals.map((meal) => [meal.id, meal]))

function CheckoutPage({ onOpenOrderSummary }) {
  const { clearCart, itemCount, items, subtotal } = useCart()
  const [formError, setFormError] = useState('')
  const [orderConfirmation, setOrderConfirmation] = useState(null)
  const checkoutItems = items.map((item) => ({
    meal: mealsById.get(item.mealId),
    quantity: item.quantity,
  }))

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const customerName = formData.get('customerName')?.toString().trim() ?? ''
    const phone = formData.get('phone')?.toString().trim() ?? ''
    const address = formData.get('address')?.toString().trim() ?? ''

    if (!customerName || !phone || !address) {
      setFormError('Please complete your name, phone number, and delivery address.')
      return
    }

    setFormError('')
    setOrderConfirmation({
      customerName,
      itemCount,
      total: subtotal + sampleDeliveryFee,
    })
    clearCart()
  }

  if (!orderConfirmation && checkoutItems.length === 0) {
    return <Navigate replace to="/" />
  }

  if (orderConfirmation) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-3xl px-6 py-12 sm:py-16">
        <section
          aria-labelledby="order-confirmation-title"
          className="rounded-3xl border border-orange-200 bg-orange-50 px-6 py-10 text-center sm:px-10"
        >
          <span
            aria-hidden="true"
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-2xl text-orange-700"
          >
            ✓
          </span>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
            Demo order complete
          </p>
          <h1
            className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
            id="order-confirmation-title"
          >
            Thank you, {orderConfirmation.customerName}!
          </h1>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-stone-600">
            Your demo order includes {orderConfirmation.itemCount}{' '}
            {orderConfirmation.itemCount === 1 ? 'item' : 'items'}, for a total
            of {formatNaira(orderConfirmation.total)}. No order was sent and no
            payment was taken.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/explore-food" variant="dark">
              Explore more food
            </Button>
            <Button to="/" variant="subtle">
              Back to home
            </Button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-5xl px-6 py-12 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
        Almost there
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
        Checkout
      </h1>
      <p className="mt-3 max-w-2xl text-stone-600">
        Add your delivery details to review your order.
      </p>

      <div className="mt-8 w-full">
        <button
          aria-haspopup="dialog"
          className="flex w-full items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-5 text-left transition hover:border-orange-300 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          onClick={onOpenOrderSummary}
          type="button"
        >
          <span>
            <span className="block font-semibold text-stone-900">
              View order summary
            </span>
            <span className="mt-1 block text-sm text-stone-600">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} · Total{' '}
              {formatNaira(subtotal + sampleDeliveryFee)}
            </span>
          </span>
          <svg
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-stone-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M9 5l7 7-7 7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </button>

        <form
          className="mt-5 space-y-6 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7"
          onSubmit={handleSubmit}
        >
          <section aria-labelledby="delivery-details-heading">
            <h2
              className="text-xl font-bold text-stone-900"
              id="delivery-details-heading"
            >
              Delivery details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-stone-700"
                  htmlFor="customerName"
                >
                  Full name
                </label>
                <input
                  autoComplete="name"
                  className="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  id="customerName"
                  name="customerName"
                  required
                />
              </div>
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-stone-700"
                  htmlFor="phone"
                >
                  Phone number
                </label>
                <input
                  autoComplete="tel"
                  className="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  className="mb-2 block text-sm font-medium text-stone-700"
                  htmlFor="address"
                >
                  Delivery address
                </label>
                <textarea
                  autoComplete="street-address"
                  className="min-h-28 w-full resize-y rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  id="address"
                  name="address"
                  required
                  rows="3"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  className="mb-2 block text-sm font-medium text-stone-700"
                  htmlFor="instructions"
                >
                  Delivery instructions <span className="font-normal text-stone-500">(optional)</span>
                </label>
                <textarea
                  className="min-h-24 w-full resize-y rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  id="instructions"
                  name="instructions"
                  rows="2"
                />
              </div>
            </div>
          </section>

          <p className="rounded-xl bg-stone-50 px-4 py-3 text-sm leading-6 text-stone-600">
            This is a frontend demo. Your details are not sent to a server or
            saved in browser storage, and no payment is processed.
          </p>
          {formError && (
            <p className="text-sm text-red-700" role="alert">
              {formError}
            </p>
          )}
          <Button className="w-full sm:w-auto" type="submit" variant="dark">
            Place demo order
          </Button>
        </form>

        <Link
          className="mt-5 inline-block text-sm font-medium text-stone-600 underline decoration-stone-300 underline-offset-4 transition hover:text-orange-700"
          to="/explore-food"
        >
          Back to menu
        </Link>
      </div>
    </main>
  )
}

export default CheckoutPage
