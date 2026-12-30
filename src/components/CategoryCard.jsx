function CategoryCard({ description, icon, name }) {
  return (
    <article className="group rounded-2xl border border-orange-100 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-950/5">
      <span
        aria-hidden="true"
        className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-3xl transition group-hover:bg-orange-100"
      >
        {icon}
      </span>
      <h3 className="font-semibold text-stone-900">{name}</h3>
      <p className="mt-1 text-sm text-stone-500">{description}</p>
    </article>
  )
}

export default CategoryCard
