import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Explore food', to: '/#explore-food' },
  { label: 'Restaurants', to: '/#restaurants' },
  { label: 'About us', to: '/#about' },
]

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/' },
]

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div id="about">
          <Link
            className="text-2xl font-bold tracking-tight text-white"
            to="/"
          >
            Chop<span className="text-orange-400">Now</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-stone-400">
            Good food. Just a click away. Discover local kitchens and find
            something delicious for every kind of day.
          </p>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Quick links
          </h2>
          <ul className="mt-4 space-y-3">
            {quickLinks.map(({ label, to }) => (
              <li key={label}>
                <Link
                  className="text-sm text-stone-400 transition hover:text-orange-300"
                  to={to}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-400">
            <li>
              <a
                className="transition hover:text-orange-300"
                href="mailto:hello@chopnow.example"
              >
                hello@chopnow.example
              </a>
            </li>
            <li>
              <a
                className="transition hover:text-orange-300"
                href="tel:+2348000000000"
              >
                +234 800 000 0000
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Social media">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Follow us
          </h2>
          <ul className="mt-4 space-y-3">
            {socialLinks.map(({ href, label }) => (
              <li key={label}>
                <a
                  className="text-sm text-stone-400 transition hover:text-orange-300"
                  href={href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-5 text-stone-500">
            Contact details and social links are placeholders for this demo.
          </p>
        </nav>
      </div>

      <div className="border-t border-stone-800">
        <p className="mx-auto max-w-7xl px-6 py-5 text-xs text-stone-500">
          © {currentYear} ChopNow. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
