import CategoryCard from '../CategoryCard.jsx'

const categories = [
  { name: 'Rice', icon: '🍚', description: 'Comfort in every bowl' },
  { name: 'Burgers', icon: '🍔', description: 'Stacked and satisfying' },
  { name: 'Pizza', icon: '🍕', description: 'Fresh from the oven' },
  { name: 'Chicken', icon: '🍗', description: 'Crispy, grilled, delicious' },
  { name: 'Drinks', icon: '🥤', description: 'Something refreshing' },
  { name: 'Snacks', icon: '🍿', description: 'A little something extra' },
]

function CategorySection() {
  return (
    <section
      aria-labelledby="categories-title"
      className="bg-orange-50/60"
      id="explore-food"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="mb-8 max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
            Find your favourite
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
            id="categories-title"
          >
            What are you craving?
          </h2>
          <p className="mt-3 leading-7 text-stone-600">
            Start with a favourite and find something delicious nearby.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategorySection
