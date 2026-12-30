import Button from './Button.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatNaira } from '../utils/formatNaira.js'

function FoodCard({ meal }) {
  const { addToCart } = useCart()
  const { description, id, image, imageAlt, name, price, restaurant } = meal

  return (
    <article className="group overflow-hidden rounded-3xl border border-stone-200 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5">
      <img
        alt={imageAlt}
        className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        loading="lazy"
        src={image}
      />
      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-bold text-stone-900">{name}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-stone-600">
          {description}
        </p>
        <p className="mt-3 text-sm text-stone-500">
          From <span className="font-medium text-stone-700">{restaurant}</span>
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="font-bold text-stone-900">{formatNaira(price)}</p>
          <Button
            ariaLabel={`Add ${name} to cart`}
            onClick={() => addToCart(id)}
            size="small"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  )
}

export default FoodCard
