import RestaurantCard from '../RestaurantCard.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { popularRestaurants } from '../../data/restaurants.js'

function PopularRestaurantsSection() {
  return (
    <section
      aria-labelledby="popular-restaurants-title"
      className="bg-stone-50"
      id="restaurants"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <SectionHeading
          description="Meet a few neighbourhood kitchens ready to make your day more delicious."
          eyebrow="Good food, close by"
          id="popular-restaurants-title"
          title="Popular restaurants"
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.name} restaurant={restaurant} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PopularRestaurantsSection
