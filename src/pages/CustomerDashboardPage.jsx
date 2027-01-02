import Button from '../components/Button.jsx'
import { formatNaira } from '../utils/formatNaira.js'

const demoCustomer = {
  name: 'Alex Morgan',
  email: 'alex@chopnow.example',
  address: '18 Palm Avenue, Ikeja, Lagos',
}

const demoOrders = [
  {
    id: 'CN-1042',
    date: '30 Dec 2026',
    status: 'Delivered',
    items: ['Smoky Jollof Rice', 'Chilled Zobo Cooler'],
    total: 5700,
  },
  {
    id: 'CN-1031',
    date: '27 Dec 2026',
    status: 'Delivered',
    items: ['Classic Smash Burger'],
    total: 6200,
  },
  {
    id: 'CN-1018',
    date: '21 Dec 2026',
    status: 'Delivered',
    items: ['Wood-Fired Pepperoni'],
    total: 6900,
  },
]

function CustomerDashboardPage() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-6 py-12 sm:py-16">
      <section aria-labelledby="dashboard-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
          Customer account
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1
              className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
              id="dashboard-title"
            >
              Welcome, {demoCustomer.name}
            </h1>
            <p className="mt-3 text-stone-600">
              Here is a quick look at your ChopNow activity.
            </p>
          </div>
          <span className="w-fit rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900">
            Sample dashboard
          </span>
        </div>

        <p className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4 text-sm leading-6 text-orange-950">
          This is a frontend demonstration using fictional account and order
          data. No customer account or order history is connected.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Sample orders', value: '3' },
            { label: 'Saved addresses', value: '1' },
            { label: 'Favourite kitchens', value: '2' },
          ].map(({ label, value }) => (
            <article
              className="rounded-2xl border border-stone-200 bg-white p-5"
              key={label}
            >
              <p className="text-sm font-medium text-stone-500">{label}</p>
              <p className="mt-2 text-3xl font-bold text-stone-900">{value}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <section aria-labelledby="orders-title">
            <h2
              className="text-2xl font-bold text-stone-900"
              id="orders-title"
            >
              Recent sample orders
            </h2>
            <ul className="mt-4 space-y-4">
              {demoOrders.map((order) => (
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
                        {order.date}
                      </p>
                    </div>
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">
                      {order.status}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-stone-600">
                    {order.items.join(', ')}
                  </p>
                  <p className="mt-3 text-sm font-bold text-stone-900">
                    {formatNaira(order.total)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="profile-title">
            <h2
              className="text-2xl font-bold text-stone-900"
              id="profile-title"
            >
              Sample profile
            </h2>
            <dl className="mt-4 space-y-5 rounded-2xl border border-stone-200 bg-white p-5">
              <div>
                <dt className="text-sm font-medium text-stone-500">Name</dt>
                <dd className="mt-1 font-semibold text-stone-900">
                  {demoCustomer.name}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-stone-500">Email</dt>
                <dd className="mt-1 break-words font-semibold text-stone-900">
                  {demoCustomer.email}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-stone-500">
                  Delivery address
                </dt>
                <dd className="mt-1 font-semibold leading-6 text-stone-900">
                  {demoCustomer.address}
                </dd>
              </div>
            </dl>
            <Button
              className="mt-5 w-full sm:w-auto"
              to="/explore-food"
              variant="dark"
            >
              Browse the menu
            </Button>
          </section>
        </div>
      </section>
    </main>
  )
}

export default CustomerDashboardPage
