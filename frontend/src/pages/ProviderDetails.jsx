import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { MapPin, Briefcase } from 'lucide-react'
import Button from '../components/ui/Button'
import StarRating from '../components/ui/StarRating'
import { ErrorState, CardSkeleton } from '../components/ui/States'
import { getCategory, getProvider } from '../data/services'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { nextDays, fmtDate } from '../utils/date'
import { useFakeLoad } from '../utils/hooks'

export default function ProviderDetails() {
  const { id } = useParams()
  const provider = getProvider(id)
  const { user } = useAuth()
  const { createBooking, isSlotTaken, reviews } = useData()
  const navigate = useNavigate()
  const location = useLocation()
  const loading = useFakeLoad(400)
  const [form, setForm] = useState({ serviceId: provider?.services[0].id, date: '', time: '', address: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  if (!provider) return <div className="container-page py-16"><ErrorState title="Provider not found" text="This provider does not exist or is no longer listed." action={<Button to="/services">Browse services</Button>} /></div>
  if (loading) return <div className="container-page py-10"><CardSkeleton count={3} /></div>

  const category = getCategory(provider.category)
  const service = provider.services.find((s) => s.id === form.serviceId)
  const days = nextDays(7)
  const providerReviews = reviews.filter((r) => r.providerId === provider.id)
  const field = (key, value) => setForm((f) => ({ ...f, [key]: value, ...(key === 'date' ? { time: '' } : {}) }))

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.date) errs.date = 'Choose a date.'
    if (!form.time) errs.time = 'Choose a time slot.'
    if (form.address.trim().length < 10) errs.address = 'Enter the full service address (at least 10 characters).'
    setErrors(errs)
    if (Object.keys(errs).length) return
    const res = createBooking({
      customerId: user.id, customerName: user.name, customerPhone: user.phone,
      providerId: provider.id, providerName: provider.name, categoryId: category.id, categoryName: category.name,
      serviceId: service.id, serviceTitle: service.title, price: service.price,
      date: form.date, time: form.time, address: form.address.trim(), notes: form.notes.trim(),
    }, user.name)
    if (res.error) return setSubmitError(res.error)
    navigate(`/customer/bookings/${res.booking.id}`, { state: { justBooked: true } })
  }

  const pill = (active, disabled) => `rounded-lg border px-3 py-2 text-sm ${disabled ? 'cursor-not-allowed bg-mist text-gray-400 line-through' : active ? 'border-brand-600 bg-brand-50 font-semibold text-brand-700' : 'border-gray-300 hover:border-brand-600'}`

  return (
    <div className="container-page grid gap-8 py-10 lg:grid-cols-3">
      <div className="space-y-8 lg:col-span-2">
        <section className="flex gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand-100 font-display text-2xl font-bold text-brand-700">{provider.name.split(' ').map((w) => w[0]).join('')}</div>
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">{provider.name}</h1>
            <p className="text-gray-600">{category.name.replace(/s$/, '')}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600">
              <StarRating value={provider.rating} count={provider.reviews} />
              <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" aria-hidden="true" />{provider.area}, Hyderabad</span>
              <span className="inline-flex items-center gap-1"><Briefcase className="h-4 w-4" aria-hidden="true" />{provider.experience} yrs · {provider.jobs} jobs</span>
            </div>
          </div>
        </section>
        <section><h2 className="text-xl font-bold">About</h2><p className="mt-2 text-gray-600">{provider.bio}</p></section>
        <section>
          <h2 className="text-xl font-bold">Choose a service</h2>
          <div className="mt-3 space-y-2">
            {provider.services.map((s) => (
              <label key={s.id} className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 ${form.serviceId === s.id ? 'border-brand-600 bg-brand-50' : 'border-gray-200'}`}>
                <span className="flex items-start gap-3">
                  <input type="radio" name="service" checked={form.serviceId === s.id} onChange={() => field('serviceId', s.id)} className="mt-1 accent-brand-600" />
                  <span><span className="block font-semibold">{s.title}</span><span className="text-sm text-gray-600">{s.desc}</span></span>
                </span>
                <span className="shrink-0 font-semibold">₹{s.price}</span>
              </label>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xl font-bold">Reviews</h2>
          {providerReviews.length === 0 ? <p className="mt-2 text-sm text-gray-500">No reviews yet.</p> : (
            <ul className="mt-3 space-y-3">
              {providerReviews.map((r) => (
                <li key={r.id} className="rounded-xl border border-gray-200 p-4">
                  <div className="flex items-center justify-between"><span className="font-semibold">{r.customerName}</span><StarRating value={r.rating} /></div>
                  {r.comment && <p className="mt-1 text-sm text-gray-600">{r.comment}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-baseline justify-between"><h2 className="text-lg font-bold">Book this service</h2><span className="text-xl font-bold">₹{service.price}</span></div>
          <p className="-mt-3 text-sm text-gray-500">{service.title} · Pay after service</p>

          <fieldset>
            <legend className="text-sm font-medium">Date</legend>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {days.map((d) => { const off = provider.daysOff.includes(d.dow); return (
                <button type="button" key={d.iso} disabled={off} aria-pressed={form.date === d.iso} onClick={() => field('date', d.iso)} className={`${pill(form.date === d.iso, off)} text-center leading-tight`}>
                  <span className="block text-xs">{d.weekday}</span><span className="block font-semibold">{d.day}</span><span className="block text-xs">{d.month}</span>
                </button>) })}
            </div>
            {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date}</p>}
          </fieldset>

          <fieldset>
            <legend className="text-sm font-medium">Time slot</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {provider.slotTimes.map((t) => { const taken = !form.date || isSlotTaken(provider.id, form.date, t); return (
                <button type="button" key={t} disabled={taken} aria-pressed={form.time === t} onClick={() => field('time', t)} className={pill(form.time === t, taken)}>{t}</button>) })}
            </div>
            <p className="mt-1 text-xs text-gray-500">{form.date ? 'Struck-out slots are already booked.' : 'Select a date to see available slots.'}</p>
            {errors.time && <p className="text-xs text-red-600">{errors.time}</p>}
          </fieldset>

          <div>
            <label htmlFor="address" className="text-sm font-medium">Service address</label>
            <textarea id="address" rows={2} value={form.address} onChange={(e) => field('address', e.target.value)} className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-brand-600 ${errors.address ? 'border-red-500' : 'border-gray-300'}`} />
            {errors.address && <p className="text-xs text-red-600">{errors.address}</p>}
          </div>
          <div>
            <label htmlFor="notes" className="text-sm font-medium">Describe the problem <span className="font-normal text-gray-500">(optional)</span></label>
            <textarea id="notes" rows={2} maxLength={300} value={form.notes} onChange={(e) => field('notes', e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-600" />
          </div>

          {submitError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>}
          {!user ? (
            <Button to="/login" state={{ from: location.pathname }} className="w-full">Log in to book</Button>
          ) : user.role !== 'customer' ? (
            <p className="rounded-lg bg-mist px-3 py-2 text-sm text-gray-600">Only customer accounts can book. <Link to="/login" className="font-semibold text-brand-700">Switch account</Link> after logging out.</p>
          ) : <Button type="submit" className="w-full">Confirm booking</Button>}
        </form>
      </aside>
    </div>
  )
}
