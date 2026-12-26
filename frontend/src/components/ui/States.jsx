import { AlertTriangle, Inbox } from 'lucide-react'

export function EmptyState({ icon: Icon = Inbox, title, text, action }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
      <Icon className="h-9 w-9 text-gray-400" aria-hidden="true" />
      <h3 className="mt-3 font-semibold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-gray-500">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
export const ErrorState = (props) => <EmptyState icon={AlertTriangle} {...props} />

export function CardSkeleton({ count = 6 }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">{Array.from({ length: count }, (_, i) => <div key={i} className="h-44 animate-pulse rounded-xl bg-gray-100" />)}</div>
}
