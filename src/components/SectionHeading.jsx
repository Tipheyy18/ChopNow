function SectionHeading({ description, eyebrow, id, title }) {
  return (
    <div className="mb-8 max-w-xl">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
        {eyebrow}
      </p>
      <h2
        className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
        id={id}
      >
        {title}
      </h2>
      <p className="mt-3 leading-7 text-stone-600">{description}</p>
    </div>
  )
}

export default SectionHeading
