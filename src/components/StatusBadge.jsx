const statusClasses = {
  Assigned: 'bg-blue-50 text-blue-800',
  Available: 'bg-orange-50 text-orange-800',
  Delivered: 'bg-green-50 text-green-800',
  New: 'bg-orange-50 text-orange-800',
  Preparing: 'bg-amber-50 text-amber-900',
  'Picked up': 'bg-blue-50 text-blue-800',
  'Ready for pickup': 'bg-green-50 text-green-800',
}

function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        statusClasses[status] ?? 'bg-stone-100 text-stone-700'
      }`}
    >
      {status}
    </span>
  )
}

export default StatusBadge
