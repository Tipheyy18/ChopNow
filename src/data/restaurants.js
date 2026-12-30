export const restaurants = [
  {
    name: "Mama T's Kitchen",
    cuisineCategory: 'Nigerian',
    cuisine: 'Nigerian • Jollof, soups, and grills',
    deliveryTime: '20–30 min',
    deliveryFee: '₦800',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Warmly lit restaurant dining room with tables and chairs',
  },
  {
    name: 'The Burger Yard',
    cuisineCategory: 'Burgers',
    cuisine: 'Burgers • American comfort food',
    deliveryTime: '25–35 min',
    deliveryFee: '₦1,000',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Restaurant interior prepared for guests',
  },
  {
    name: 'Olive & Ember',
    cuisineCategory: 'Continental',
    cuisine: 'Continental • Café and wood-fired dishes',
    deliveryTime: '30–40 min',
    deliveryFee: '₦1,200',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Restaurant table set for a meal',
  },
  {
    name: 'Crust & Co.',
    cuisineCategory: 'Pizza',
    cuisine: 'Pizza • Wood-fired favourites',
    deliveryTime: '25–35 min',
    deliveryFee: '₦900',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'A restaurant table set with a freshly prepared meal',
  },
  {
    name: 'The Pepper Pot',
    cuisineCategory: 'Grills',
    cuisine: 'Grills • Suya and flame-grilled chicken',
    deliveryTime: '30–40 min',
    deliveryFee: '₦1,000',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Cosy dining room at a neighbourhood restaurant',
  },
  {
    name: 'Fresh Press Juicery',
    cuisineCategory: 'Drinks',
    cuisine: 'Drinks • Fresh juices and coolers',
    deliveryTime: '15–25 min',
    deliveryFee: '₦600',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Bright café interior with tables ready for customers',
  },
]

export const popularRestaurants = restaurants.slice(0, 3)
