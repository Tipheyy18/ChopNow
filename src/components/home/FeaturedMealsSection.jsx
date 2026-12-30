import FoodCard from '../FoodCard.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { featuredMeals } from '../../data/meals.js'

function FeaturedMealsSection() {
  return (
    <section
      aria-labelledby="featured-meals-title"
      className="mx-auto max-w-7xl px-6 py-16 sm:py-20"
      id="featured-meals"
    >
      <SectionHeading
        description="A few local favourites to make choosing your next meal easy."
        eyebrow="Made for your cravings"
        id="featured-meals-title"
        title="Popular picks this week"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredMeals.map((meal) => (
          <FoodCard key={meal.name} meal={meal} />
        ))}
      </div>
    </section>
  )
}

export default FeaturedMealsSection
