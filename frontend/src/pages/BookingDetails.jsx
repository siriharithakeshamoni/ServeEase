import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { Check, CheckCircle2, Star } from 'lucide-react'
import Button from '../components/ui/Button'
import StatusBadge from '../components/ui/StatusBadge'
import StarRating from '../components/ui/StarRating'
import StatusActions from '../components/booking/StatusActions'
import { ErrorState } from '../components/ui/States'
import { bookingSteps, getProviderByUser } from '../data/services'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { fmtDate, fmtDateTime } from '../utils/date'

export default function BookingDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const { bookings, reviews, setStatus, addReview } = useData()
  const location = useLocation()
  const [confirming, setConfirming] = useState(false)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')

  const b = bookings.find((x) => x.id === id)
  const mine = b && (user.role === 'admin' || (user.role === 'customer' && b.customerId === user.id) || (user.role === 'provider' && getProviderByUser(user.id)?.id === b.providerId))
  const back = `/${user.role}/${user.role === 'provider' ? 'history' : 'bookings'}`
  if (!mine) return <ErrorState title="Booking not found" text="This booking does not exist or you do not have access to it." action={<Button to={back}>Back to bookings</Button>} />

  const isCustomer = user.role === 'customer'
  const idx = bookingSteps.indexOf(b.status)
  const existing = reviews.find((r) => r.bookingId === b.id)
  const showPhone = ['Accepted', 'In Progress', 'Completed'].includes(b.status)
  const cancel = () => { const r = setStatus(b.id, 'Cancelled', user.name, 'Cancelled by customer'); setError(r.error || ''); setConfirming(false) }
  const submitReview = (e) => {
    e.preventDefault()
    if (!rating) return setError('Select a star rating.')
    setError(addReview({ bookingId: b.id, rating, comment, customerName: user.name }).error || '')
  }
  const row = (label, value) => <div><dt className="text-xs text-gray-500">{label}</dt><dd className="mt-0.5 text-sm font-medium">{value}</dd></div>

  return (
    <div className="max-w-3xl space-y-6">
      <Link to={back} className="text-sm font-semibold text-brand-700 hover:underline">← Back to bookings</Link>
      {location.state?.justBooked && <p role="status" className="flex items-center gap-2 rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-700"><CheckCircle2 className="h-4 w-4" />Booking requested. The provider will accept or reject it shortly.</p>}

      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-xs text-gray-500">{b.id}</p><h1 className="text-xl font-bold">{b.serviceTitle}</h1></div>
          <StatusBadge status={b.status} />
        </div>
        {idx >= 0 ? (
          <ol className="mt-6 grid grid-cols-4 gap-2" aria-label="Booking progress">
            {bookingSteps.map((s, i) => (
              <li key={s} className="text-center">
                <span className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm ${i <= idx ? 'bg-brand-600 text-white' : 'border border-gray-300 text-gray-400'}`}>{i < idx || b.status === 'Completed' ? <Check className="h-4 w-4" /> : i + 1}</span>
                <span className={`mt-2 block text-xs ${i <= idx ? 'font-semibold' : 'text-gray-400'}`}>{s}</span>
              </li>
            ))}
          </ol>
        ) : <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">This booking was {b.status.toLowerCase()}.</p>}
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <dl className="grid gap-4 sm:grid-cols-2">
          {row('Date', fmtDate(b.date))}{row('Time', b.time)}
          {row(isCustomer ? 'Provider' : 'Customer', isCustomer ? `${b.providerName} · ${b.categoryName}` : b.customerName)}
          {row('Price', `₹${b.price} · ${b.paymentMethod}`)}
          {row('Service address', b.address)}
          {!isCustomer && row('Customer phone', showPhone ? b.customerPhone : 'Shown after you accept')}
          {b.notes && row('Problem description', b.notes)}
        </dl>
        {(user.role === 'provider' || (isCustomer && ['Requested', 'Accepted'].includes(b.status))) && (
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
            {user.role === 'provider' && <StatusActions booking={b} />}
            {isCustomer && !confirming && <Button variant="outline" onClick={() => setConfirming(true)}>Cancel booking</Button>}
            {isCustomer && confirming && (
              <div className="flex flex-wrap items-center gap-2" role="alertdialog" aria-label="Confirm cancellation">
                <span className="text-sm">Cancel this booking? This cannot be undone.</span>
                <Button onClick={cancel} className="!bg-red-600 hover:!bg-red-700">Yes, cancel</Button>
                <Button variant="outline" onClick={() => setConfirming(false)}>Keep booking</Button>
              </div>
            )}
          </div>
        )}
        {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
      </section>

      {isCustomer && b.status === 'Completed' && (
        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="text-lg font-bold">Rate this service</h2>
          {existing ? (
            <div className="mt-2"><StarRating value={existing.rating} />{existing.comment && <p className="mt-1 text-sm text-gray-600">{existing.comment}</p>}<p className="mt-2 text-xs text-gray-500">Thanks, your review was submitted.</p></div>
          ) : (
            <form onSubmit={submitReview} className="mt-3 space-y-3">
              <div className="flex gap-1" role="group" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={rating === n}><Star className={`h-8 w-8 ${n <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} /></button>)}
              </div>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={300} rows={3} placeholder="Share your experience (optional)" aria-label="Review comment" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-600" />
              <Button type="submit">Submit review</Button>
            </form>
          )}
        </section>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="text-lg font-bold">Status history</h2>
        <ol className="mt-3 space-y-3 border-l-2 border-brand-100 pl-4">
          {[...b.history].reverse().map((h, i) => (
            <li key={i}><p className="text-sm font-semibold">{h.status}</p><p className="text-xs text-gray-500">{fmtDateTime(h.at)} · {h.by}{h.note ? ` · ${h.note}` : ''}</p></li>
          ))}
        </ol>
      </section>
    </div>
  )
}
