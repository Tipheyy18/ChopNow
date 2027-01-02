import Button from '../Button.jsx'

function AboutSection() {
  return (
    <section
      aria-labelledby="about-title"
      className="scroll-mt-8 bg-orange-50/60"
      id="about"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto w-full max-w-xl">
          <div className="overflow-hidden rounded-[2rem] shadow-xl shadow-stone-900/10">
            <img
              alt="Fresh ingredients and prepared dishes arranged on a table"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=85"
            />
          </div>
          <div className="absolute -bottom-4 left-3 max-w-[15rem] rounded-2xl bg-white px-5 py-4 shadow-lg sm:left-5">
            <p className="text-sm font-bold text-stone-900">
              Food worth looking forward to
            </p>
            <p className="mt-1 text-xs leading-5 text-stone-500">
              Good food. Just a click away.
            </p>
          </div>
        </div>

        <div className="lg:py-4">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
            A little about ChopNow
          </p>
          <h2
            className="mt-3 text-3xl font-bold leading-tight tracking-tight text-stone-900 sm:text-4xl"
            id="about-title"
          >
            Good food should be easy to find and worth looking forward to.
          </h2>
          <p className="mt-5 leading-7 text-stone-600">
            ChopNow is built around a simple idea: finding something delicious
            should be the easiest part of your day. Browse restaurant menus,
            discover local kitchens, and choose a meal that fits your mood.
          </p>
          <p className="mt-4 leading-7 text-stone-600">
            From familiar comfort food to a new favourite, we want choosing
            lunch or dinner to feel less like a chore and more like something
            to look forward to.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div className="border-l-2 border-orange-400 pl-4">
              <h3 className="font-semibold text-stone-900">
                Made with local flavour
              </h3>
              <p className="mt-1 text-sm leading-6 text-stone-600">
                Meet the kitchens behind the meals and the variety each menu
                brings.
              </p>
            </div>
            <div className="border-l-2 border-orange-400 pl-4">
              <h3 className="font-semibold text-stone-900">Simple by design</h3>
              <p className="mt-1 text-sm leading-6 text-stone-600">
                Clear meal details help you decide what sounds good, without
                extra fuss.
              </p>
            </div>
          </div>

          <Button className="mt-8" to="/explore-food" variant="dark">
            Explore the menu
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
