import { Link } from 'react-router-dom'
import { categories } from '../../data/services'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-mist">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold">ServeEase</p>
          <p className="mt-2 max-w-xs text-sm text-gray-600">Book trusted local electricians, plumbers, cleaners and more.</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Services</p>
          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            {categories.slice(0, 4).map((c) => <li key={c.id}><Link className="hover:text-brand-700" to={`/services?category=${c.id}`}>{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Company</p>
          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            <li><Link className="hover:text-brand-700" to="/about">About us</Link></li>
            <li><Link className="hover:text-brand-700" to="/contact">Contact us</Link></li>
            <li><Link className="hover:text-brand-700" to="/login">Log in</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">© 2026 ServeEase. Demo frontend with sample data.</p>
    </footer>
  )
}
