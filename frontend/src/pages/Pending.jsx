import { useLocation } from 'react-router-dom'
import { Construction } from 'lucide-react'
import Button from '../components/ui/Button'

// Shown for routes whose module is not built yet, so every link resolves.
export default function Pending({ title }) {
  const { pathname } = useLocation()
  return (
    <section className="container-page flex flex-col items-center py-24 text-center">
      <Construction className="h-10 w-10 text-brand-600" aria-hidden="true" />
      <h1 className="mt-4 text-2xl font-bold">{title || 'Page'} is coming in an upcoming module</h1>
      <p className="mt-2 max-w-md text-gray-600">The route <code>{pathname}</code> is registered and ready. Its screen will be built in a later step.</p>
      <Button to="/" className="mt-6">Back to home</Button>
    </section>
  )
}
