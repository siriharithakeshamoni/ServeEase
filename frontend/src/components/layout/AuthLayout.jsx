import { Link, Outlet } from 'react-router-dom'
import { Wrench } from 'lucide-react'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-mist px-4 py-10">
      <Link to="/" className="mb-6 flex items-center gap-2 font-display text-xl font-bold">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white"><Wrench className="h-4 w-4" aria-hidden="true" /></span>
        ServeEase
      </Link>
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"><Outlet /></div>
    </div>
  )
}
