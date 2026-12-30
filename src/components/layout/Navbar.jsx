import { useState } from 'react'
import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Explore Food', to: '/#explore-food' },
  { label: 'Restaurants', to: '/#restaurants' },
  { label: 'About Us', to: '/#about' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="border-b border-stone-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
      >
        <Link
          className="text-2xl font-bold tracking-tight text-stone-900"
          to="/"
          onClick={closeMenu}
        >
          Chop<span className="text-orange-600">Now</span>
        </Link>
        <button
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="rounded-md p-2 text-stone-700 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            ) : (
              <path
                d="M4 6h16M4 12h16M4 18h16"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            )}
          </svg>
        </button>
        <ul
          className={`${isMenuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full z-10 flex-col gap-1 border-b border-stone-200 bg-white px-6 pb-4 shadow-sm md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:p-0 md:shadow-none`}
          id="primary-navigation"
        >
          {navLinks.map(({ label, to }) => (
            <li key={label}>
              <Link
                className="block rounded-md px-3 py-2 text-sm font-medium text-stone-700 hover:bg-orange-50 hover:text-orange-700 md:px-0 md:py-1 md:hover:bg-transparent"
                onClick={closeMenu}
                to={to}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <button
              className="w-full rounded-full px-4 py-2 text-left text-sm font-semibold text-stone-700 hover:bg-orange-50 md:w-auto md:text-center"
              onClick={closeMenu}
              type="button"
            >
              Login
            </button>
          </li>
          <li>
            <button
              aria-label="Shopping cart"
              className="flex w-full items-center gap-2 rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 md:w-auto"
              onClick={closeMenu}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M3 3h2l2.4 12.2a2 2 0 002 1.6h8.8a2 2 0 002-1.6L22 8H6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
                <circle cx="10" cy="20" r="1" fill="currentColor" />
                <circle cx="18" cy="20" r="1" fill="currentColor" />
              </svg>
              Cart
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
