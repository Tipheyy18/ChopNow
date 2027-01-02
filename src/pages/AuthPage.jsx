import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'

function AuthPage({ mode }) {
  const isSignUp = mode === 'signup'
  const navigate = useNavigate()
  const [formError, setFormError] = useState('')
  const [demoMessage, setDemoMessage] = useState('')
  const [showDashboardLink, setShowDashboardLink] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const password = formData.get('password')?.toString() ?? ''
    const confirmPassword = formData.get('confirmPassword')?.toString() ?? ''

    if (isSignUp && password !== confirmPassword) {
      setFormError('Your passwords do not match. Please check and try again.')
      setDemoMessage('')
      setShowDashboardLink(false)
      return
    }

    if (!isSignUp) {
      navigate('/account')
      return
    }

    setFormError('')
    setShowDashboardLink(true)
    setDemoMessage(
      'This is a frontend demo. No account was created and your details were not sent to a server.',
    )
  }

  return (
    <main className="min-h-[70vh] bg-stone-50 px-6 py-12 sm:py-16">
      <section
        aria-labelledby="auth-title"
        className="mx-auto max-w-lg rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-9"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
          ChopNow account
        </p>
        <h1
          className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
          id="auth-title"
        >
          {isSignUp ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="mt-3 leading-7 text-stone-600">
          {isSignUp
            ? 'Create an account to keep your favourite meals close.'
            : 'Sign in to continue exploring good food from local kitchens.'}
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {isSignUp && (
            <div>
              <label
                className="mb-2 block text-sm font-medium text-stone-700"
                htmlFor="fullName"
              >
                Full name
              </label>
              <input
                autoComplete="name"
                className="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                id="fullName"
                name="fullName"
                required
              />
            </div>
          )}

          <div>
            <label
              className="mb-2 block text-sm font-medium text-stone-700"
              htmlFor="email"
            >
              Email address
            </label>
            <input
              autoComplete="email"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              id="email"
              name="email"
              required
              type="email"
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium text-stone-700"
              htmlFor="password"
            >
              Password
            </label>
            <input
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              className="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              id="password"
              minLength="8"
              name="password"
              required
              type="password"
            />
          </div>

          {isSignUp && (
            <div>
              <label
                className="mb-2 block text-sm font-medium text-stone-700"
                htmlFor="confirmPassword"
              >
                Confirm password
              </label>
              <input
                autoComplete="new-password"
                className="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                id="confirmPassword"
                minLength="8"
                name="confirmPassword"
                required
                type="password"
              />
            </div>
          )}

          <p className="rounded-xl bg-stone-50 px-4 py-3 text-sm leading-6 text-stone-600">
            Frontend demo only. Authentication is not connected, and account
            details are not sent to a server.
          </p>

          {formError && (
            <p className="text-sm text-red-700" role="alert">
              {formError}
            </p>
          )}
          {demoMessage && (
            <p
              aria-live="polite"
              className="rounded-xl bg-orange-50 px-4 py-3 text-sm leading-6 text-orange-900"
              role="status"
            >
              {demoMessage}
            </p>
          )}

          <Button className="w-full" type="submit" variant="dark">
            {isSignUp ? 'Create demo account' : 'Sign in'}
          </Button>
        </form>

        {!isSignUp && (
          <Button className="mt-4 w-full" to="/account" variant="subtle">
            Continue as demo customer
          </Button>
        )}

        {showDashboardLink && (
          <Button className="mt-4 w-full" to="/account" variant="subtle">
            Open sample dashboard
          </Button>
        )}

        <p className="mt-6 text-center text-sm text-stone-600">
          {isSignUp ? 'Already have an account?' : 'New to ChopNow?'}{' '}
          <Link
            className="font-semibold text-orange-700 underline decoration-orange-200 underline-offset-4 hover:text-orange-800"
            to={isSignUp ? '/login' : '/signup'}
          >
            {isSignUp ? 'Sign in' : 'Create an account'}
          </Link>
        </p>
      </section>
    </main>
  )
}

export default AuthPage
