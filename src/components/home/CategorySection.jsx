import CategoryCard from '../CategoryCard.jsx'
import SectionHeading from '../SectionHeading.jsx'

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
        <SectionHeading
          description="Start with a favourite and find something delicious nearby."
          eyebrow="Find your favourite"
          id="categories-title"
          title="What are you craving?"
        />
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
