function FoodCard({ meal }) {
  const { description, image, imageAlt, name, price, restaurant } = meal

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
          <p className="font-bold text-stone-900">{price}</p>
          <button
            aria-label={`Add ${name} to cart`}
            className="rounded-full bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            type="button"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default FoodCard
