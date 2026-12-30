import Button from '../components/Button.jsx'
import { useCart } from '../context/CartContext.jsx'
import { meals } from '../data/meals.js'
import { formatNaira } from '../utils/formatNaira.js'

const mealsById = new Map(meals.map((meal) => [meal.id, meal]))

function CartPage() {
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

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-6 py-12 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
        Your order so far
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
        Your cart
      </h1>

      {storageError && (
        <p
          className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {storageError}
        </p>
      )}

      {cartItems.length === 0 ? (
        <section className="mt-8 rounded-3xl border border-stone-200 bg-stone-50 px-6 py-12 text-center">
          <h2 className="text-xl font-bold text-stone-900">Your cart is empty</h2>
          <p className="mt-2 text-sm text-stone-600">
            Explore the menu and add something you love.
          </p>
          <Button className="mt-5" to="/explore-food" variant="dark">
            Explore food
          </Button>
        </section>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <ul className="space-y-4">
            {cartItems.map(({ meal, quantity }) => (
              <li
                className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5"
                key={meal.id}
              >
                <div className="flex gap-4">
                  <img
                    alt={meal.imageAlt}
                    className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28"
                    src={meal.image}
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="font-bold text-stone-900">{meal.name}</h2>
                    <p className="mt-1 text-sm text-stone-500">
                      From {meal.restaurant}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-stone-800">
                      {formatNaira(meal.price)} each
                    </p>
                    <button
                      aria-label={`Remove ${meal.name} from cart`}
                      className="mt-2 text-sm font-medium text-stone-500 underline decoration-stone-300 underline-offset-4 transition hover:text-orange-700"
                      onClick={() => removeFromCart(meal.id)}
                      type="button"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-stone-100 pt-4">
                  <div
                    aria-label={`Quantity for ${meal.name}`}
                    className="inline-flex items-center gap-3"
                    role="group"
                  >
                    <button
                      aria-label={`Decrease quantity of ${meal.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-lg text-stone-700 transition hover:border-orange-300 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={quantity === 1}
                      onClick={() => changeQuantity(meal.id, -1)}
                      type="button"
                    >
                      −
                    </button>
                    <span aria-live="polite" className="min-w-5 text-center text-sm font-semibold text-stone-800">
                      {quantity}
                    </span>
                    <button
                      aria-label={`Increase quantity of ${meal.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-lg text-stone-700 transition hover:border-orange-300 hover:text-orange-700"
                      onClick={() => changeQuantity(meal.id, 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-bold text-stone-900">
                    {formatNaira(meal.price * quantity)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-2xl border border-stone-200 bg-stone-50 p-6">
            <h2 className="text-lg font-bold text-stone-900">Order summary</h2>
            <div className="mt-5 flex justify-between text-sm text-stone-600">
              <span>Items</span>
              <span>{itemCount}</span>
            </div>
            <div className="mt-3 flex justify-between text-sm text-stone-600">
              <span>Subtotal</span>
              <span className="font-semibold text-stone-900">
                {formatNaira(subtotal)}
              </span>
            </div>
            <p className="mt-4 border-t border-stone-200 pt-4 text-xs leading-5 text-stone-500">
              Delivery fees will be shown at checkout.
            </p>
            <Button
              className="mt-5 w-full"
              to="/explore-food"
              variant="dark"
            >
              Continue exploring
            </Button>
          </aside>
        </div>
      )}
    </main>
  )
}

export default CartPage
