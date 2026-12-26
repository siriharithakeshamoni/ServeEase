import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Field, { PasswordField } from '../../components/ui/Field'
import { useAuth, dashboardPath, demoAccounts } from '../../context/AuthContext'
import { validateEmail } from '../../utils/validators'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  if (user) return <Navigate to={dashboardPath(user.role)} replace />

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const errs = { email: validateEmail(form.email), password: form.password ? '' : 'Enter your password.' }
    setErrors(errs)
    if (errs.email || errs.password) return
    const res = login(form.email, form.password)
    if (!res.ok) return setFormError(res.error)
    navigate(from && (!/^\/(customer|provider|admin)/.test(from) || from.startsWith(`/${res.user.role}`)) ? from : dashboardPath(res.user.role), { replace: true })
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Log in</h1>
      <p className="mt-1 text-sm text-gray-600">Welcome back. Log in to manage your bookings.</p>
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        {formError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p>}
        <Field id="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={set} error={errors.email} />
        <PasswordField id="password" label="Password" autoComplete="current-password" value={form.password} onChange={set} error={errors.password} />
        <div className="text-right"><Link to="/forgot-password" className="text-sm font-medium text-brand-700 hover:underline">Forgot password?</Link></div>
        <Button type="submit" className="w-full">Log in</Button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-600">New to ServeEase? <Link to="/register" className="font-semibold text-brand-700 hover:underline">Create an account</Link></p>

      <div className="mt-6 rounded-xl bg-brand-50 p-4">
        <p className="text-sm font-semibold">Demo accounts</p>
        <p className="mt-0.5 text-xs text-gray-600">Sample logins for this frontend demo. Select one to fill the form.</p>
        <ul className="mt-3 space-y-2">
          {demoAccounts.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-2 text-xs">
              <span className="min-w-0"><span className="font-semibold capitalize">{a.role}</span><br /><span className="break-all text-gray-600">{a.email} / {a.password}</span></span>
              <Button type="button" variant="outline" className="shrink-0 !px-3 !py-1.5 !text-xs" onClick={() => { setForm({ email: a.email, password: a.password }); setErrors({}); setFormError('') }}>Use</Button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
