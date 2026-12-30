import FoodCard from '../FoodCard.jsx'
import SectionHeading from '../SectionHeading.jsx'

const featuredMeals = [
  {
    name: 'Smoky Jollof Rice',
    description: 'Smoky party jollof served with tender grilled chicken.',
    price: '₦4,500',
    restaurant: 'Mama T’s Kitchen',
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'A colourful bowl of rice served with fresh ingredients',
  },
  {
    name: 'Classic Smash Burger',
    description: 'A juicy beef patty, melted cheese, and crisp lettuce.',
    price: '₦5,200',
    restaurant: 'Stack House',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'A freshly made burger with lettuce and tomato',
  },
  {
    name: 'Wood-Fired Pepperoni',
    description: 'A golden crust topped with tomato, cheese, and pepperoni.',
    price: '₦6,000',
    restaurant: 'Crust & Co.',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'A freshly baked pizza topped with pepperoni',
  },
]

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
