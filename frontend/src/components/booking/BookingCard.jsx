import { Link } from 'react-router-dom'
import { CalendarDays, Clock3 } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'
import { fmtDate } from '../../utils/date'

export default function BookingCard({ booking: b, viewer, children }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-gray-500">{b.id}</p>
          <h3 className="font-semibold">{b.serviceTitle}</h3>
          <p className="text-sm text-gray-600">{viewer === 'provider' ? `Customer: ${b.customerName}` : `${b.providerName} · ${b.categoryName}`}</p>
        </div>
        <StatusBadge status={b.status} />
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-600">
        <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden="true" />{fmtDate(b.date)}</span>
        <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" aria-hidden="true" />{b.time}</span>
        <span className="font-semibold text-ink">₹{b.price}</span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
        {children}
        <Link to={`/${viewer}/bookings/${b.id}`} className="ml-auto text-sm font-semibold text-brand-700 hover:underline">View details</Link>
      </div>
    </article>
  )
}
