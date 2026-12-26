import { Star } from 'lucide-react'
export default function StarRating({ value, count }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
      <span className="font-semibold">{value.toFixed(1)}</span>
      {count != null && <span className="text-gray-500">({count})</span>}
    </span>
  )
}
