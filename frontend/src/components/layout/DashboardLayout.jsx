import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LogOut, Menu, X, Wrench } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { navByRole } from '../../config/nav'
import { useData } from '../../context/DataContext'

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const { reset } = useData()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const items = navByRole[user.role]
  const itemCls = ({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-mist hover:text-ink'}`
  const signOut = () => { logout(); navigate('/') }

  const sidebar = (
    <nav aria-label="Dashboard" className="flex h-full flex-col p-4">
      <Link to="/" className="mb-6 flex items-center gap-2 px-2 font-display text-lg font-bold">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white"><Wrench className="h-4 w-4" aria-hidden="true" /></span>ServeEase
      </Link>
      <ul className="space-y-1">
        {items.map(({ label, path, to, icon: Icon }) => (
          <li key={label}>
            <NavLink to={to || `/${user.role}/${path}`} className={itemCls} onClick={() => setOpen(false)}>
              <Icon className="h-4 w-4" aria-hidden="true" />{label}
            </NavLink>
          </li>
        ))}
      </ul>
      <button onClick={reset} className="mt-auto rounded-lg px-3 py-2 text-left text-xs text-gray-500 hover:bg-mist">Reset demo data</button>
      <button onClick={signOut} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-mist hover:text-ink">
        <LogOut className="h-4 w-4" aria-hidden="true" />Log out
      </button>
    </nav>
  )

  return (
    <div className="min-h-screen bg-mist">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-gray-200 bg-white lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-white">{sidebar}</aside>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">
          <button className="rounded-md p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
          <span className="hidden text-sm text-gray-500 lg:block">Signed in as <span className="font-semibold capitalize text-ink">{user.role}</span></span>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">{user.name}</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">{user.name[0]}</span>
          </div>
        </header>
        <main className="p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  )
}
