import { Link } from 'react-router-dom'

const variantClasses = {
  primary:
    'bg-orange-600 text-white hover:bg-orange-700 focus-visible:outline-orange-600',
  dark: 'bg-stone-900 text-white hover:bg-stone-700 focus-visible:outline-stone-900',
  light:
    'bg-white text-orange-800 hover:bg-orange-50 focus-visible:outline-white',
  subtle:
    'text-stone-700 hover:bg-orange-50 focus-visible:outline-orange-600',
}

const sizeClasses = {
  small: 'px-4 py-2.5 text-sm',
  medium: 'px-6 py-3',
}

function Button({
  ariaLabel,
  children,
  className = '',
  onClick,
  size = 'medium',
  to,
  type = 'button',
  variant = 'primary',
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2',
    sizeClasses[size],
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link aria-label={ariaLabel} className={classes} onClick={onClick} to={to}>
        {children}
      </Link>
    )
  }

  return (
    <button
      aria-label={ariaLabel}
      className={classes}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  )
}

export default Button
