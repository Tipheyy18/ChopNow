import Button from '../components/Button.jsx'

const managementDemos = [
  {
    title: 'Restaurant dashboard',
    description:
      'Review sample incoming orders, update their kitchen status, and toggle menu availability.',
    to: '/management/restaurant',
    action: 'Open restaurant demo',
  },
  {
    title: 'Delivery dashboard',
    description:
      'Review sample delivery assignments and move a demo delivery through its pickup and drop-off steps.',
    to: '/management/delivery',
    action: 'Open delivery demo',
  },
]

function ManagementHubPage() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-6 py-12 sm:py-16">
      <section aria-labelledby="management-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
          ChopNow partner area
        </p>
        <h1
          className="mt-2 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
          id="management-title"
        >
          Management demos
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-stone-600">
          Explore the sample tools for restaurant teams and delivery partners.
          Choose a role to see its dashboard.
        </p>
        <p className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4 text-sm leading-6 text-orange-950">
          These are frontend demonstrations. All orders and deliveries are
          fictional, and changes reset when you reload the page.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {managementDemos.map(({ action, description, title, to }) => (
            <article
              className="flex flex-col items-start rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
              key={to}
            >
              <h2 className="text-2xl font-bold text-stone-900">{title}</h2>
              <p className="mt-3 flex-1 leading-7 text-stone-600">
                {description}
              </p>
              <Button className="mt-6" to={to} variant="dark">
                {action}
              </Button>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default ManagementHubPage
