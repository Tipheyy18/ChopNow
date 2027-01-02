import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../components/Button.jsx'
import FoodCard from '../components/FoodCard.jsx'
import { getMeals } from '../services/catalogApi.js'

const categories = ['All', 'Rice', 'Burgers', 'Pizza', 'Chicken', 'Drinks', 'Snacks']

function ExploreFoodPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchTerm = searchParams.get('search') ?? ''
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [meals, setMeals] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [retryCount, setRetryCount] = useState(0)
  const normalizedSearch = searchTerm.trim().toLowerCase()

  useEffect(() => {
    const controller = new AbortController()

    async function loadMeals() {
      setIsLoading(true)
      setLoadError('')

      try {
        const loadedMeals = await getMeals(controller.signal)

        if (!controller.signal.aborted) {
          setMeals(loadedMeals)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Unable to load meals.', error)
          setLoadError(
            'We could not load the menu. Check that the local API is running, then try again.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadMeals()
    return () => controller.abort()
  }, [retryCount])

  const filteredMeals = meals.filter((meal) => {
    const matchesCategory =
      selectedCategory === 'All' || meal.category === selectedCategory
    const searchableDetails = [
      meal.name,
      meal.description,
      meal.restaurant,
      meal.category,
    ]
    const matchesSearch =
      !normalizedSearch ||
      searchableDetails.some((detail) =>
        detail.toLowerCase().includes(normalizedSearch),
      )

    return matchesCategory && matchesSearch
  })

  function clearFilters() {
    setSearchParams({}, { replace: true })
    setSelectedCategory('All')
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-6 py-12 sm:py-16">
      <section aria-labelledby="menu-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
          Made by local kitchens
        </p>
        <h1
          className="mt-2 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
          id="menu-title"
        >
          Explore the menu
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-stone-600">
          Search delicious local favourites or choose a category to narrow down
          the menu.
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
          <label className="sr-only" htmlFor="menu-search">
            Search meals, restaurants, and categories
          </label>
          <input
            className="min-w-0 flex-1 border-0 bg-transparent py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
            id="menu-search"
            name="menu-search"
            onChange={(event) => {
              const value = event.target.value
              setSearchParams(value ? { search: value } : {}, { replace: true })
            }}
            placeholder="Try jollof rice or grilled chicken..."
            type="search"
            value={searchTerm}
          />
        </div>

        <div
          aria-label="Filter meals by category"
          className="mt-6 flex flex-wrap gap-2"
          role="group"
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category

            return (
              <button
                aria-pressed={isSelected}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                  isSelected
                    ? 'border-orange-600 bg-orange-600 text-white'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-orange-300 hover:text-orange-700'
                }`}
                key={category}
                onClick={() => setSelectedCategory(category)}
                type="button"
              >
                {category}
              </button>
            )
          })}
        </div>

        {isLoading ? (
          <p className="mt-8 text-sm text-stone-500" role="status">
            Loading meals...
          </p>
        ) : loadError ? (
          <div
            className="mt-8 rounded-3xl border border-red-200 bg-red-50 px-6 py-8"
            role="alert"
          >
            <h2 className="text-xl font-bold text-stone-900">
              Menu unavailable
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
              Showing {filteredMeals.length}{' '}
              {filteredMeals.length === 1 ? 'meal' : 'meals'}
            </p>
            {filteredMeals.length > 0 ? (
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredMeals.map((meal) => (
                  <FoodCard key={meal.name} meal={meal} />
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-3xl border border-stone-200 bg-stone-50 px-6 py-12 text-center">
                <h2 className="text-xl font-bold text-stone-900">
                  No meals found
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

export default ExploreFoodPage
