const styles = { Requested: 'bg-amber-50 text-amber-700', Accepted: 'bg-sky-50 text-sky-700', 'In Progress': 'bg-indigo-50 text-indigo-700', Completed: 'bg-brand-50 text-brand-700', Rejected: 'bg-red-50 text-red-700', Cancelled: 'bg-gray-100 text-gray-600' }
export default function StatusBadge({ status }) {
  return <span className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>{status}</span>
}
