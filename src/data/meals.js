export const meals = [
  {
    id: 'smoky-jollof-rice',
    name: 'Smoky Jollof Rice',
    category: 'Rice',
    description: 'Smoky party jollof served with tender grilled chicken.',
    price: 4500,
    restaurant: "Mama T's Kitchen",
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'A colourful bowl of rice served with fresh ingredients',
  },
  {
    id: 'classic-smash-burger',
    name: 'Classic Smash Burger',
    category: 'Burgers',
    description: 'A juicy beef patty, melted cheese, and crisp lettuce.',
    price: 5200,
    restaurant: 'The Burger Yard',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'A freshly made burger with lettuce and tomato',
  },
  {
    id: 'wood-fired-pepperoni',
    name: 'Wood-Fired Pepperoni',
    category: 'Pizza',
    description: 'A golden crust topped with tomato, cheese, and pepperoni.',
    price: 6000,
    restaurant: 'Crust & Co.',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'A freshly baked pizza topped with pepperoni',
  },
  {
    id: 'suya-spiced-chicken',
    name: 'Suya-Spiced Chicken',
    category: 'Chicken',
    description: 'Char-grilled chicken with a smoky, peppery suya spice blend.',
    price: 4800,
    restaurant: 'The Pepper Pot',
    image:
      'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Grilled chicken served with fresh sides',
  },
  {
    id: 'chilled-zobo-cooler',
    name: 'Chilled Zobo Cooler',
    category: 'Drinks',
    description: 'A refreshing hibiscus drink with a hint of ginger.',
    price: 1200,
    restaurant: 'Fresh Press Juicery',
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Colourful chilled drinks served over ice',
  },
  {
    id: 'golden-puff-puff-bites',
    name: 'Golden Puff-Puff Bites',
    category: 'Snacks',
    description: 'Soft, golden Nigerian dough bites made for sharing.',
    price: 1800,
    restaurant: "Mama T's Kitchen",
    image:
      'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Freshly baked golden bite-sized pastries',
  },
]

export const featuredMeals = meals.slice(0, 3)
