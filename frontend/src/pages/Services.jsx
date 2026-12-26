import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SearchX } from 'lucide-react'
import ProviderCard from '../components/ui/ProviderCard'
import CategoryIcon from '../components/ui/CategoryIcon'
import Button from '../components/ui/Button'
import { EmptyState, CardSkeleton } from '../components/ui/States'
import { categories, providers, getCategory } from '../data/services'
import { useFakeLoad } from '../utils/hooks'

export default function Services() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const category = params.get('category') || ''
  const minRating = Number(params.get('rating') || 0)
  const loading = useFakeLoad(500)
  const set = (key, value) => { const next = new URLSearchParams(params); if (value) next.set(key, value); else next.delete(key); setParams(next, { replace: true }) }

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return providers.filter((p) =>
      (!category || p.category === category) && p.rating >= minRating &&
      (!needle || [p.name, p.area, getCategory(p.category).name, ...p.services.map((s) => s.title)].join(' ').toLowerCase().includes(needle)))
  }, [q, category, minRating])

  const chip = (active) => `inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${active ? 'border-brand-600 bg-brand-600 text-white' : 'border-gray-300 bg-white hover:border-brand-600'}`

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-bold">Find a service provider</h1>
      <p className="mt-1 text-gray-600">Search by service, provider name or area, then pick a time that suits you.</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search services</span>
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" aria-hidden="true" />
          <input value={q} onChange={(e) => set('q', e.target.value)} placeholder="Search “AC service”, “Madhapur”, “Ravi”…" className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-600" />
        </label>
        <label>
          <span className="sr-only">Minimum rating</span>
          <select value={minRating} onChange={(e) => set('rating', e.target.value === '0' ? '' : e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm sm:w-44">
            <option value="0">Any rating</option><option value="4.5">4.5 and above</option><option value="4.8">4.8 and above</option>
          </select>
        </label>
      </div>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
        <button className={chip(!category)} aria-pressed={!category} onClick={() => set('category', '')}>All</button>
        {categories.map((c) => (
          <button key={c.id} className={chip(category === c.id)} aria-pressed={category === c.id} onClick={() => set('category', c.id)}>
            <CategoryIcon name={c.icon} className="h-4 w-4" />{c.name}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {loading ? <CardSkeleton /> : results.length === 0 ? (
          <EmptyState icon={SearchX} title="No providers match your search" text="Try a different keyword, category or rating." action={<Button variant="outline" onClick={() => setParams({}, { replace: true })}>Clear filters</Button>} />
        ) : (
          <>
            <p className="mb-4 text-sm text-gray-500" aria-live="polite">{results.length} provider{results.length > 1 ? 's' : ''} found</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{results.map((p) => <ProviderCard key={p.id} provider={p} />)}</div>
          </>
        )}
      </div>
    </div>
  )
}
