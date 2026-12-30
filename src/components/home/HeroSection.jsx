import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../Button.jsx'

function HeroSection() {
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  function handleSearch(event) {
    event.preventDefault()
    const query = searchTerm.trim()

    navigate(
      query ? `/explore-food?search=${encodeURIComponent(query)}` : '/explore-food',
    )
  }

  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20"
    >
      <div className="min-w-0">
        <p className="mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-orange-600" />
          GOOD FOOD FROM LOCAL KITCHENS
        </p>
        <h1
          className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-6xl"
          id="hero-title"
        >
          Good food.
          <span className="block text-orange-600">Just a click away.</span>
        </h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-stone-600 sm:text-lg">
          Find something delicious from the restaurants around you, and get
          straight to the good part.
        </p>

        <form
          className="mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-stone-200 bg-white p-2 shadow-sm focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100"
          onSubmit={handleSearch}
          role="search"
        >
          <svg
            aria-hidden="true"
            className="ml-2 h-5 w-5 shrink-0 text-stone-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
            <path d="m16 16 4 4" strokeLinecap="round" strokeWidth="1.8" />
          </svg>
          <label className="sr-only" htmlFor="food-search">
            Search meals and restaurants
          </label>
          <input
            className="min-w-0 flex-1 border-0 bg-transparent py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
            id="food-search"
            name="food-search"
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Try jollof rice, grilled chicken..."
            type="search"
            value={searchTerm}
          />
          <button
            className="shrink-0 rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 sm:px-6"
            type="submit"
          >
            Search
          </button>
        </form>
        <Button
          className="mt-5"
          to="/explore-food"
          variant="dark"
        >
          Explore food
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
        </Button>
      </div>

      <div className="relative mx-auto w-full min-w-0 max-w-xl">
        <div
          aria-hidden="true"
          className="absolute -right-3 -top-3 h-24 w-24 rounded-full bg-amber-200 sm:-right-5 sm:-top-5 sm:h-32 sm:w-32"
        />
        <img
          alt="A colourful spread of freshly prepared food"
          className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
        />
        <div className="absolute -bottom-4 left-4 rounded-2xl bg-white px-5 py-4 shadow-lg sm:bottom-5 sm:left-5">
          <p className="text-sm font-bold text-stone-900">Made fresh, nearby</p>
          <p className="mt-1 text-xs text-stone-500">A better meal is close</p>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
