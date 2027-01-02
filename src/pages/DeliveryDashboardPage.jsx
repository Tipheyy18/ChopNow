import { useState } from 'react'
import Button from '../components/Button.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const initialDeliveries = [
  {
    id: 'DL-508',
    restaurant: "Mama T's Kitchen",
    address: '18 Palm Avenue, Ikeja',
    items: 'Smoky Jollof Rice, Golden Puff-Puff Bites',
    status: 'Available',
  },
  {
    id: 'DL-503',
    restaurant: 'The Burger Yard',
    address: '6 Allen Avenue, Ikeja',
    items: 'Classic Smash Burger',
    status: 'Assigned',
  },
  {
    id: 'DL-497',
    restaurant: 'Crust & Co.',
    address: '42 Opebi Road, Ikeja',
    items: 'Wood-Fired Pepperoni',
    status: 'Picked up',
  },
]

function DeliveryDashboardPage() {
  const [deliveries, setDeliveries] = useState(initialDeliveries)

  function advanceDelivery(deliveryId) {
    setDeliveries((currentDeliveries) =>
      currentDeliveries.map((delivery) => {
        if (delivery.id !== deliveryId) {
          return delivery
        }

        const nextStatus = {
          Assigned: 'Picked up',
          Available: 'Assigned',
          'Picked up': 'Delivered',
        }[delivery.status]

        return nextStatus ? { ...delivery, status: nextStatus } : delivery
      }),
    )
  }

  const deliveryCounts = [
    { label: 'Available', status: 'Available' },
    { label: 'In progress', statuses: ['Assigned', 'Picked up'] },
    { label: 'Delivered', status: 'Delivered' },
  ].map(({ label, status, statuses }) => ({
    label,
    value: deliveries.filter((delivery) =>
      statuses ? statuses.includes(delivery.status) : delivery.status === status,
    ).length,
  }))

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-6 py-12 sm:py-16">
      <section aria-labelledby="delivery-dashboard-title">
        <Button className="mb-6" to="/management" variant="subtle" size="small">
          All management demos
        </Button>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
          Delivery partner demo
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1
              className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
              id="delivery-dashboard-title"
            >
              Your deliveries
            </h1>
            <p className="mt-3 text-stone-600">
              Review sample assignments and update their delivery progress.
            </p>
          </div>
          <span className="w-fit rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900">
            Demo partner
          </span>
        </div>

        <p className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4 text-sm leading-6 text-orange-950">
          Demo only. Assignments are fictional, and status changes reset when
          you reload.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {deliveryCounts.map(({ label, value }) => (
            <article
              className="rounded-2xl border border-stone-200 bg-white p-5"
              key={label}
            >
              <p className="text-sm font-medium text-stone-500">{label}</p>
              <p className="mt-2 text-3xl font-bold text-stone-900">{value}</p>
            </article>
          ))}
        </div>

        <section aria-labelledby="delivery-queue-title" className="mt-8">
          <h2
            className="text-2xl font-bold text-stone-900"
            id="delivery-queue-title"
          >
            Sample delivery queue
          </h2>
          <ul className="mt-4 grid gap-4 lg:grid-cols-2">
            {deliveries.map((delivery) => {
              const actionLabel = {
                Assigned: 'Confirm pickup',
                Available: 'Accept delivery',
                'Picked up': 'Mark delivered',
              }[delivery.status]

              return (
                <li
                  className="rounded-2xl border border-stone-200 bg-white p-5"
                  key={delivery.id}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-stone-900">
                        Delivery {delivery.id}
                      </h3>
                      <p className="mt-1 text-sm text-stone-500">
                        Pickup: {delivery.restaurant}
                      </p>
                    </div>
                    <StatusBadge status={delivery.status} />
                  </div>
                  <p className="mt-4 text-sm leading-6 text-stone-600">
                    {delivery.items}
                  </p>
                  <p className="mt-2 text-sm text-stone-600">
                    Drop-off: {delivery.address}
                  </p>
                  {actionLabel && (
                    <Button
                      className="mt-4"
                      onClick={() => advanceDelivery(delivery.id)}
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
      </section>
    </main>
  )
}

export default DeliveryDashboardPage
