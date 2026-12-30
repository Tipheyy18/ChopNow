const nairaFormatter = new Intl.NumberFormat('en-NG', {
  currency: 'NGN',
  currencyDisplay: 'narrowSymbol',
  maximumFractionDigits: 0,
  style: 'currency',
})

export function formatNaira(amount) {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError('Price must be a non-negative number.')
  }

  return nairaFormatter.format(amount)
}
