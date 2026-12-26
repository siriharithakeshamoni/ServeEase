import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Check, MapPin, ShieldCheck, Clock3 } from 'lucide-react'
import Button from '../components/ui/Button'
import CategoryIcon from '../components/ui/CategoryIcon'
import ProviderCard from '../components/ui/ProviderCard'
import { categories, providers, bookingSteps, howItWorks } from '../data/services'

function SearchBar() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')
  const submit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (q.trim()) params.set('q', q.trim())
    if (category) params.set('category', category)
    navigate(`/services?${params.toString()}`)
  }
  return (
    <form onSubmit={submit} className="mt-8 flex max-w-xl flex-col gap-2 rounded-xl border border-gray-200 bg-white p-2 shadow-sm sm:flex-row" role="search">
      <label className="relative flex-1">
        <span className="sr-only">Search for a service or provider</span>
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" aria-hidden="true" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “fan repair” or “deep cleaning”" className="w-full rounded-lg py-2.5 pl-9 pr-3 text-sm outline-none" />
      </label>
      <label>
        <span className="sr-only">Category</span>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-lg bg-mist px-3 py-2.5 text-sm sm:w-40">
          <option value="">All services</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <Button type="submit">Find providers</Button>
    </form>
  )
}

// The hero's visual is the thing customers actually care about: a booking moving through its statuses.
function BookingPreview() {
  const current = 2
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl shadow-brand-900/5">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 font-display font-bold text-brand-700">RK</div>
        <div>
          <p className="font-semibold">Ravi Kumar · Electrician</p>
          <p className="text-sm text-gray-500">Ceiling fan repair · Sat, 11:00 AM</p>
        </div>
      </div>
      <ol className="mt-6 space-y-4">
        {bookingSteps.map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${i < current ? 'bg-brand-600 text-white' : i === current ? 'border-2 border-brand-600 text-brand-700' : 'border border-gray-300 text-gray-300'}`}>
              {i < current ? <Check className="h-3.5 w-3.5" /> : ''}
            </span>
            <span className={i <= current ? 'font-medium' : 'text-gray-400'}>{s}</span>
            {i === current && <span className="ml-auto rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">Now</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="bg-mist">
        <div className="container-page grid items-center gap-12 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Reliable help for your home, a few taps away</h1>
            <p className="mt-4 max-w-lg text-lg text-gray-600">Book local electricians, plumbers, carpenters, cleaners and painters. Pick a time that suits you and follow the job until it’s done.</p>
            <SearchBar />
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />Rated by real customers</li>
              <li className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-brand-600" aria-hidden="true" />Choose your own time slot</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />Providers in your area</li>
            </ul>
          </div>
          <BookingPreview />
        </div>
      </section>

      <section className="container-page py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">What do you need done?</h2>
          <Link to="/services" className="text-sm font-semibold text-brand-700 hover:underline">All services</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((c) => (
            <Link key={c.id} to={`/services?category=${c.id}`} className="group rounded-xl border border-gray-200 p-5 transition-colors hover:border-brand-600">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-700 group-hover:bg-brand-600 group-hover:text-white"><CategoryIcon name={c.icon} className="h-5 w-5" /></span>
              <h3 className="mt-4 font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{c.blurb}</p>
              <p className="mt-3 text-xs text-gray-500">{c.providers} providers</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page pb-16">
        <h2 className="text-2xl font-bold sm:text-3xl">Top-rated providers</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {providers.slice(0, 4).map((p) => <ProviderCard key={p.id} provider={p} />)}
        </div>
      </section>

      <section className="bg-brand-900 text-white">
        <div className="container-page py-16">
          <h2 className="text-2xl font-bold sm:text-3xl">How booking works</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((s, i) => (
              <li key={s.title} className="border-t border-white/20 pt-4">
                <p className="font-display text-lg font-semibold"><span className="text-brand-100">{i + 1}.</span> {s.title}</p>
                <p className="mt-2 text-sm text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-50 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">Offer a skill? Get booked by neighbours.</h2>
            <p className="mt-1 text-gray-600">Create a provider profile and manage requests in one place.</p>
          </div>
          <Button to="/register">Join as a provider</Button>
        </div>
      </section>
    </>
  )
}
