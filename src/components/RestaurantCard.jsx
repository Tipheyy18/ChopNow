function RestaurantCard({ restaurant }) {
  const { cuisine, deliveryFee, deliveryTime, image, imageAlt, name } =
    restaurant

  return (
    <article className="overflow-hidden rounded-3xl border border-stone-200 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5">
      <img
        alt={imageAlt}
        className="aspect-[16/10] w-full object-cover"
        loading="lazy"
        src={image}
      />
      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-bold text-stone-900">{name}</h3>
        <p className="mt-1 text-sm text-stone-600">{cuisine}</p>
        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-stone-100 pt-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">
              Delivery time
            </p>
            <p className="mt-1 text-sm font-semibold text-stone-800">
              {deliveryTime}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">
              Delivery fee
            </p>
            <p className="mt-1 text-sm font-semibold text-stone-800">
              {deliveryFee}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

export default RestaurantCard
