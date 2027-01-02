import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'
import RestaurantCard from '../components/RestaurantCard.jsx'
import { getRestaurants } from '../services/catalogApi.js'

function RestaurantsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('All')
  const [restaurants, setRestaurants] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [retryCount, setRetryCount] = useState(0)
  const normalizedSearch = searchTerm.trim().toLowerCase()

  useEffect(() => {
    const controller = new AbortController()

    async function loadRestaurants() {
      setIsLoading(true)
      setLoadError('')

      try {
        const loadedRestaurants = await getRestaurants(controller.signal)

        if (!controller.signal.aborted) {
          setRestaurants(loadedRestaurants)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Unable to load restaurants.', error)
          setLoadError(
            'We could not load restaurants. Check that the local API is running, then try again.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadRestaurants()
    return () => controller.abort()
  }, [retryCount])

  const cuisineTypes = [
    'All',
    ...new Set(restaurants.map((restaurant) => restaurant.cuisineCategory)),
  ]

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesCuisine =
      selectedCuisine === 'All' ||
      restaurant.cuisineCategory === selectedCuisine
    const matchesSearch = [
      restaurant.name,
      restaurant.cuisine,
      restaurant.cuisineCategory,
    ].some((detail) => detail.toLowerCase().includes(normalizedSearch))

    return matchesCuisine && matchesSearch
  })

  function clearFilters() {
    setSearchTerm('')
    setSelectedCuisine('All')
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-6 py-12 sm:py-16">
      <section aria-labelledby="restaurants-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
          Find your local favourite
        </p>
        <h1
          className="mt-2 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
          id="restaurants-title"
        >
          Explore restaurants
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-stone-600">
          Browse neighbourhood kitchens by name or cuisine, and compare sample
          delivery details.
        </p>

        <div
          className="mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-2 shadow-sm focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100"
          role="search"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-stone-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
            <path d="m16 16 4 4" strokeLinecap="round" strokeWidth="1.8" />
          </svg>
          <label className="sr-only" htmlFor="restaurant-search">
            Search restaurants and cuisines
          </label>
          <input
            className="min-w-0 flex-1 border-0 bg-transparent py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
            id="restaurant-search"
            name="restaurant-search"
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Try Nigerian or Mama T's Kitchen..."
            type="search"
            value={searchTerm}
          />
        </div>

        <div
          aria-label="Filter restaurants by cuisine"
          className="mt-6 flex flex-wrap gap-2"
          role="group"
        >
          {cuisineTypes.map((cuisine) => {
            const isSelected = selectedCuisine === cuisine

            return (
              <button
                aria-pressed={isSelected}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                  isSelected
                    ? 'border-orange-600 bg-orange-600 text-white'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-orange-300 hover:text-orange-700'
                }`}
                key={cuisine}
                onClick={() => setSelectedCuisine(cuisine)}
                type="button"
              >
                {cuisine}
              </button>
            )
          })}
        </div>

        {isLoading ? (
          <p className="mt-8 text-sm text-stone-500" role="status">
            Loading restaurants...
          </p>
        ) : loadError ? (
          <div
            className="mt-8 rounded-3xl border border-red-200 bg-red-50 px-6 py-8"
            role="alert"
          >
            <h2 className="text-xl font-bold text-stone-900">
              Restaurants unavailable
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-700">{loadError}</p>
            <Button
              className="mt-5"
              onClick={() => setRetryCount((count) => count + 1)}
              size="small"
              type="button"
            >
              Try again
            </Button>
          </div>
        ) : (
          <>
            <p
              aria-live="polite"
              className="mt-8 text-sm text-stone-500"
              role="status"
            >
              Showing {filteredRestaurants.length}{' '}
              {filteredRestaurants.length === 1
                ? 'restaurant'
                : 'restaurants'}
            </p>
            {filteredRestaurants.length > 0 ? (
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.name}
                    restaurant={restaurant}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-3xl border border-stone-200 bg-stone-50 px-6 py-12 text-center">
                <h2 className="text-xl font-bold text-stone-900">
                  No restaurants found
                </h2>
                <p className="mt-2 text-sm text-stone-600">
                  Try another search or clear the current filters.
                </p>
                <Button
                  className="mt-5"
                  onClick={clearFilters}
                  size="small"
                  variant="subtle"
                >
                  Clear filters
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  )
}

export default RestaurantsPage
