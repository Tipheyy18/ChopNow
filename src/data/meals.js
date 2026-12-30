export const meals = [
  {
    name: 'Smoky Jollof Rice',
    category: 'Rice',
    description: 'Smoky party jollof served with tender grilled chicken.',
    price: '₦4,500',
    restaurant: 'Mama T’s Kitchen',
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'A colourful bowl of rice served with fresh ingredients',
  },
  {
    name: 'Classic Smash Burger',
    category: 'Burgers',
    description: 'A juicy beef patty, melted cheese, and crisp lettuce.',
    price: '₦5,200',
    restaurant: 'Stack House',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'A freshly made burger with lettuce and tomato',
  },
  {
    name: 'Wood-Fired Pepperoni',
    category: 'Pizza',
    description: 'A golden crust topped with tomato, cheese, and pepperoni.',
    price: '₦6,000',
    restaurant: 'Crust & Co.',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'A freshly baked pizza topped with pepperoni',
  },
  {
    name: 'Suya-Spiced Chicken',
    category: 'Chicken',
    description: 'Char-grilled chicken with a smoky, peppery suya spice blend.',
    price: '₦4,800',
    restaurant: 'The Pepper Pot',
    image:
      'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Grilled chicken served with fresh sides',
  },
  {
    name: 'Chilled Zobo Cooler',
    category: 'Drinks',
    description: 'A refreshing hibiscus drink with a hint of ginger.',
    price: '₦1,200',
    restaurant: 'Fresh Press Juicery',
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Colourful chilled drinks served over ice',
  },
  {
    name: 'Golden Puff-Puff Bites',
    category: 'Snacks',
    description: 'Soft, golden Nigerian dough bites made for sharing.',
    price: '₦1,800',
    restaurant: 'Mama T’s Kitchen',
    image:
      'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Freshly baked golden bite-sized pastries',
  },
]

export const featuredMeals = meals.slice(0, 3)
