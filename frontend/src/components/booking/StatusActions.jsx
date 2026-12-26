import { useState } from 'react'
import Button from '../ui/Button'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'

const actions = {
  Requested: [['Accepted', 'Accept', 'primary'], ['Rejected', 'Reject', 'outline']],
  Accepted: [['In Progress', 'Start job', 'primary']],
  'In Progress': [['Completed', 'Mark completed', 'primary']],
}

// Provider-side buttons. The booking rules themselves are enforced in data/bookingStore.js.
export default function StatusActions({ booking }) {
  const { setStatus } = useData()
  const { user } = useAuth()
  const [error, setError] = useState('')
  const list = actions[booking.status]
  if (!list) return null
  const run = (to) => setError(setStatus(booking.id, to, user.name).error || '')
  return (
    <>
      {list.map(([to, label, variant]) => <Button key={to} variant={variant} className="!py-2" onClick={() => run(to)}>{label}</Button>)}
      {error && <p role="alert" className="w-full text-sm text-red-600">{error}</p>}
    </>
  )
}
