import { useState } from 'react'
import Button from '../components/Button.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { meals } from '../data/meals.js'
import { formatNaira } from '../utils/formatNaira.js'

const initialOrders = [
  {
    id: 'CN-2084',
    customer: 'Sam Demo',
    items: ['Smoky Jollof Rice', 'Golden Puff-Puff Bites'],
    total: 6300,
    status: 'New',
  },
  {
    id: 'CN-2081',
    customer: 'Taylor Demo',
    items: ['Smoky Jollof Rice'],
    total: 4500,
    status: 'Preparing',
  },
  {
    id: 'CN-2077',
    customer: 'Jordan Demo',
    items: ['Golden Puff-Puff Bites'],
    total: 1800,
    status: 'Ready for pickup',
  },
]

const restaurantMeals = meals.filter(
  (meal) => meal.restaurant === "Mama T's Kitchen",
)

function RestaurantDashboardPage() {
  const [orders, setOrders] = useState(initialOrders)
  const [availableMealIds, setAvailableMealIds] = useState(() =>
    restaurantMeals.map((meal) => meal.id),
  )

  function advanceOrder(orderId) {
    setOrders((currentOrders) =>
      currentOrders.map((order) => {
        if (order.id !== orderId) {
          return order
        }

        const nextStatus =
          order.status === 'New' ? 'Preparing' : 'Ready for pickup'

        return { ...order, status: nextStatus }
      }),
    )
  }

  function toggleMealAvailability(mealId) {
    setAvailableMealIds((currentIds) =>
      currentIds.includes(mealId)
        ? currentIds.filter((id) => id !== mealId)
        : [...currentIds, mealId],
    )
  }

  const orderCounts = [
    { label: 'New orders', status: 'New' },
    { label: 'Preparing', status: 'Preparing' },
    { label: 'Ready for pickup', status: 'Ready for pickup' },
  ].map(({ label, status }) => ({
    label,
    value: orders.filter((order) => order.status === status).length,
  }))

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-6 py-12 sm:py-16">
      <section aria-labelledby="restaurant-dashboard-title">
        <Button className="mb-6" to="/management" variant="subtle" size="small">
          All management demos
        </Button>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
          Restaurant partner demo
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1
              className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
              id="restaurant-dashboard-title"
            >
              Mama T&apos;s Kitchen
            </h1>
            <p className="mt-3 text-stone-600">
              Review incoming sample orders and menu availability.
            </p>
          </div>
          <StatusBadge status="Available" />
        </div>

        <p className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4 text-sm leading-6 text-orange-950">
          Demo only. Order and menu changes stay in this browser session and
          reset when you reload.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {orderCounts.map(({ label, value }) => (
            <article
              className="rounded-2xl border border-stone-200 bg-white p-5"
              key={label}
            >
              <p className="text-sm font-medium text-stone-500">{label}</p>
              <p className="mt-2 text-3xl font-bold text-stone-900">{value}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <section aria-labelledby="incoming-orders-title">
            <h2
              className="text-2xl font-bold text-stone-900"
              id="incoming-orders-title"
            >
              Sample order queue
            </h2>
            <ul className="mt-4 space-y-4">
              {orders.map((order) => {
                const actionLabel =
                  order.status === 'New'
                    ? 'Accept order'
                    : order.status === 'Preparing'
                      ? 'Mark ready for pickup'
                      : ''

                return (
                  <li
                    className="rounded-2xl border border-stone-200 bg-white p-5"
                    key={order.id}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-stone-900">
                          Order {order.id}
                        </h3>
                        <p className="mt-1 text-sm text-stone-500">
                          For {order.customer}
                        </p>
                      </div>
                      <StatusBadge status={order.status} />
                    </div>
                    <p className="mt-4 text-sm leading-6 text-stone-600">
                      {order.items.join(', ')}
                    </p>
                    <p className="mt-3 font-bold text-stone-900">
                      {formatNaira(order.total)}
                    </p>
                    {actionLabel && (
                      <Button
                        className="mt-4"
                        onClick={() => advanceOrder(order.id)}
                        size="small"
                      >
                        {actionLabel}
                      </Button>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>

          <section aria-labelledby="menu-availability-title">
            <h2
              className="text-2xl font-bold text-stone-900"
              id="menu-availability-title"
            >
              Menu availability
            </h2>
            <ul className="mt-4 space-y-4">
              {restaurantMeals.map((meal) => {
                const isAvailable = availableMealIds.includes(meal.id)

                return (
                  <li
                    className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5"
                    key={meal.id}
                  >
                    <div>
                      <h3 className="font-semibold text-stone-900">
                        {meal.name}
                      </h3>
                      <p className="mt-1 text-sm text-stone-500">
                        {formatNaira(meal.price)}
                      </p>
                      <p
                        aria-live="polite"
                        className={`mt-2 text-sm font-medium ${
                          isAvailable ? 'text-green-700' : 'text-stone-500'
                        }`}
                      >
                        {isAvailable ? 'Available' : 'Unavailable'}
                      </p>
                    </div>
                    <Button
                      ariaLabel={`${isAvailable ? 'Mark unavailable' : 'Mark available'}: ${meal.name}`}
                      onClick={() => toggleMealAvailability(meal.id)}
                      size="small"
                      variant="subtle"
                    >
                      {isAvailable ? 'Pause item' : 'Enable item'}
                    </Button>
                  </li>
                )
              })}
            </ul>
          </section>
        </div>
      </section>
    </main>
  )
}

export default RestaurantDashboardPage
