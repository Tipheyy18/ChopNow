import RestaurantCard from '../RestaurantCard.jsx'
import SectionHeading from '../SectionHeading.jsx'

const restaurants = [
  {
    name: "Mama T's Kitchen",
    cuisine: 'Nigerian • Jollof, soups, and grills',
    deliveryTime: '20–30 min',
    deliveryFee: '₦800',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Warmly lit restaurant dining room with tables and chairs',
  },
  {
    name: 'The Burger Yard',
    cuisine: 'Burgers • American comfort food',
    deliveryTime: '25–35 min',
    deliveryFee: '₦1,000',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Restaurant interior prepared for guests',
  },
  {
    name: 'Olive & Ember',
    cuisine: 'Continental • Café and wood-fired dishes',
    deliveryTime: '30–40 min',
    deliveryFee: '₦1,200',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Restaurant table set for a meal',
  },
]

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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.name} restaurant={restaurant} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PopularRestaurantsSection
