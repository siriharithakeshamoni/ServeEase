import { useState } from 'react'
import { CalendarX } from 'lucide-react'
import BookingCard from '../components/booking/BookingCard'
import Button from '../components/ui/Button'
import { EmptyState, CardSkeleton } from '../components/ui/States'
import { bookingStatuses } from '../data/services'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useFakeLoad } from '../utils/hooks'

export default function MyBookings() {
  const { user } = useAuth()
  const { bookings } = useData()
  const [filter, setFilter] = useState('All')
  const loading = useFakeLoad(400)
  const mine = bookings.filter((b) => b.customerId === user.id)
  const shown = filter === 'All' ? mine : mine.filter((b) => b.status === filter)
  const tab = (active) => `shrink-0 rounded-full px-4 py-1.5 text-sm font-medium ${active ? 'bg-brand-600 text-white' : 'bg-white text-gray-600 hover:text-ink'}`

  return (
    <div>
      <h1 className="text-2xl font-bold">My bookings</h1>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter by status">
        {['All', ...bookingStatuses].map((s) => <button key={s} className={tab(filter === s)} aria-pressed={filter === s} onClick={() => setFilter(s)}>{s}{s === 'All' ? ` (${mine.length})` : ''}</button>)}
      </div>
      <div className="mt-4">
        {loading ? <CardSkeleton count={3} /> : shown.length === 0 ? (
          <EmptyState icon={CalendarX} title={filter === 'All' ? 'No bookings yet' : `No ${filter.toLowerCase()} bookings`} text="Find a provider and book your first service." action={<Button to="/services">Browse services</Button>} />
        ) : <div className="grid gap-4 xl:grid-cols-2">{shown.map((b) => <BookingCard key={b.id} booking={b} viewer="customer" />)}</div>}
      </div>
    </div>
  )
}
