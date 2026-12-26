import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { navByRole } from '../../config/nav'

export default function DashboardHome() {
  const { user } = useAuth()
  const links = navByRole[user.role].filter((i) => i.label !== 'Dashboard')
  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome, {user.name.split(' ')[0]}</h1>
      <p className="mt-1 text-gray-600">Your {user.role} workspace. Summary cards and activity will appear here once the dashboard module is built.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {links.map(({ label, path, to, icon: Icon }) => (
          <Link key={label} to={to || `/${user.role}/${path}`} className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:border-brand-600">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <span className="font-semibold">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
