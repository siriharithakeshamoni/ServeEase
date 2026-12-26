import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Wrench } from 'lucide-react'
import Button from '../ui/Button'
import { useAuth, dashboardPath } from '../../context/AuthContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About us' },
  { to: '/contact', label: 'Contact us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const signOut = () => { logout(); setOpen(false); navigate('/') }
  const linkCls = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:text-ink'}`

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold" onClick={() => setOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white"><Wrench className="h-4 w-4" aria-hidden="true" /></span>
          ServeEase
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => <NavLink key={l.to} to={l.to} end={l.end} className={linkCls}>{l.label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {user ? (<><Button to={dashboardPath(user.role)}>My dashboard</Button><Button variant="ghost" onClick={signOut}>Log out</Button></>) : (<><Button to="/login" variant="ghost">Log in</Button><Button to="/register">Sign up</Button></>)}
        </div>
        <button className="rounded-md p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <nav className="container-page flex flex-col gap-1 py-3" aria-label="Mobile">
            {links.map((l) => <NavLink key={l.to} to={l.to} end={l.end} className={linkCls} onClick={() => setOpen(false)}>{l.label}</NavLink>)}
            <div className="mt-2 flex gap-2">
              {user ? (<><Button to={dashboardPath(user.role)} className="flex-1" onClick={() => setOpen(false)}>My dashboard</Button><Button variant="outline" className="flex-1" onClick={signOut}>Log out</Button></>) : (<><Button to="/login" variant="outline" className="flex-1" onClick={() => setOpen(false)}>Log in</Button><Button to="/register" className="flex-1" onClick={() => setOpen(false)}>Sign up</Button></>)}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
