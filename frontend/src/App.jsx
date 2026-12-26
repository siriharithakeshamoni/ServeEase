import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import AuthLayout from './components/layout/AuthLayout'
import DashboardLayout from './components/layout/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Pending from './pages/Pending'
import Services from './pages/Services'
import ProviderDetails from './pages/ProviderDetails'
import MyBookings from './pages/MyBookings'
import BookingDetails from './pages/BookingDetails'
import ProviderBookings from './pages/ProviderBookings'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import DashboardHome from './pages/dashboard/DashboardHome'
import { navByRole } from './config/nav'

// Routes marked Pending are registered now so links never 404; each is replaced as its module is built.
const pending = [
  ['services/:id', 'Service details'],
  ['about', 'About us'], ['contact', 'Contact us'],
]

// Real pages for dashboard routes, keyed by path inside /<role>/. Anything not listed shows the Pending screen.
const pages = {
  customer: { bookings: <MyBookings />, 'bookings/:id': <BookingDetails /> },
  provider: { requests: <ProviderBookings mode="requests" />, history: <ProviderBookings mode="history" />, 'bookings/:id': <BookingDetails /> },
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="providers/:id" element={<ProviderDetails />} />
        {pending.map(([path, title]) => <Route key={path} path={path} element={<Pending title={title} />} />)}
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
      </Route>

      {Object.entries(navByRole).map(([role, items]) => (
        <Route key={role} path={`/${role}`} element={<ProtectedRoute roles={[role]}><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          {items.filter((i) => i.path).map((i) => (
            <Route key={i.path} path={i.path} element={i.path === 'dashboard' ? <DashboardHome /> : pages[role]?.[i.path] ?? <Pending title={i.label} />} />
          ))}
          {Object.entries(pages[role] || {}).filter(([p]) => p.includes(':')).map(([p, el]) => <Route key={p} path={p} element={el} />)}
        </Route>
      ))}

      <Route element={<PublicLayout />}><Route path="*" element={<Pending title="This page" />} /></Route>
    </Routes>
  )
}
