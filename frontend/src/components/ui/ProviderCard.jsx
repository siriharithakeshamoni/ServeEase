import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import StarRating from './StarRating'
import { getCategory } from '../../data/services'

export default function ProviderCard({ provider: p }) {
  const initials = p.name.split(' ').map((w) => w[0]).join('')
  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 font-display text-lg font-bold text-brand-700">{initials}</div>
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{p.name}</h3>
          <p className="text-sm text-gray-500">{getCategory(p.category)?.name.replace(/s$/, '')}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <StarRating value={p.rating} count={p.reviews} />
        <span className="inline-flex items-center gap-1 text-sm text-gray-500"><MapPin className="h-4 w-4" aria-hidden="true" />{p.area}</span>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
        <p className="text-sm text-gray-500">From <span className="font-semibold text-ink">₹{p.rate}</span> / visit</p>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${p.available ? 'bg-brand-50 text-brand-700' : 'bg-mist text-gray-500'}`}>
          {p.available ? 'Available today' : 'Booked today'}
        </span>
      </div>
      <Link to={`/providers/${p.id}`} className="mt-4 text-sm font-semibold text-brand-700 hover:underline">View profile</Link>
    </article>
  )
}
