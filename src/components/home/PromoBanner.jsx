import { Link } from 'react-router-dom'

function PromoBanner() {
  return (
    <section
      aria-labelledby="promo-title"
      className="mx-auto max-w-7xl px-6 py-16 sm:py-20"
    >
      <div className="grid overflow-hidden rounded-[2rem] bg-orange-700 text-white md:grid-cols-2">
        <div className="flex flex-col items-start justify-center px-6 py-10 sm:px-10 sm:py-14">
          <p className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-orange-50">
            A LITTLE SOMETHING FOR YOU
          </p>
          <h2
            className="mt-5 max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            id="promo-title"
          >
            Your next favourite comes with{' '}
            <span className="text-amber-200">15% off.</span>
          </h2>
          <p className="mt-4 max-w-md leading-7 text-orange-50">
            Discover a local favourite and enjoy a little extra on your first
            order.
          </p>
          <Link
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-orange-800 transition hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            to="/#explore-food"
          >
            Explore meals
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          </Link>
        </div>
        <div className="relative min-h-64 md:min-h-full">
          <img
            alt="A colourful spread of freshly prepared food"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-orange-700/40 via-transparent to-transparent md:bg-gradient-to-l"
          />
        </div>
      </div>
    </section>
  )
}

export default PromoBanner
