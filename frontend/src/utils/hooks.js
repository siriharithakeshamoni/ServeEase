import { useEffect, useState } from 'react'
// Simulates API latency so loading states are visible. Remove when real API calls are connected.
export function useFakeLoad(ms = 500) {
  const [loading, setLoading] = useState(typeof window !== 'undefined')
  useEffect(() => { const t = setTimeout(() => setLoading(false), ms); return () => clearTimeout(t) }, [ms])
  return loading
}
