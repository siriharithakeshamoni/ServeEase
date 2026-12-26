import { Inbox, UserX } from 'lucide-react'
import BookingCard from '../components/booking/BookingCard'
import StatusActions from '../components/booking/StatusActions'
import Button from '../components/ui/Button'
import { EmptyState, CardSkeleton } from '../components/ui/States'
import { getProviderByUser } from '../data/services'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useFakeLoad } from '../utils/hooks'

// mode "requests": new requests to accept or reject. mode "history": everything after that, with progress buttons.
export default function ProviderBookings({ mode }) {
  const { user } = useAuth()
  const { bookings } = useData()
  const loading = useFakeLoad(400)
  const me = getProviderByUser(user.id)
  const requests = mode === 'requests'

  if (!me) return <EmptyState icon={UserX} title="No provider profile yet" text="Provider profile setup is coming in the next module. Log in as the demo provider to see bookings." action={<Button to="/">Back to home</Button>} />
  const list = bookings.filter((b) => b.providerId === me.id && (requests ? b.status === 'Requested' : b.status !== 'Requested'))

  return (
    <div>
      <h1 className="text-2xl font-bold">{requests ? 'Booking requests' : 'Booking history'}</h1>
      <p className="mt-1 text-gray-600">{requests ? 'Accept or reject new requests. Accepting a slot declines other requests for the same time.' : 'Update the progress of accepted jobs and review past ones.'}</p>
      <div className="mt-6">
        {loading ? <CardSkeleton count={2} /> : list.length === 0 ? (
          <EmptyState title={requests ? 'No new requests' : 'No bookings yet'} text="New customer bookings will appear here." />
        ) : <div className="grid gap-4 xl:grid-cols-2">{list.map((b) => <BookingCard key={b.id} booking={b} viewer="provider"><StatusActions booking={b} /></BookingCard>)}</div>}
      </div>
    </div>
  )
}
