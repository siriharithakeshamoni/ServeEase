import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Field, { PasswordField } from '../../components/ui/Field'
import { useAuth, dashboardPath } from '../../context/AuthContext'
import { validateEmail, validateName, validatePassword, validatePhone } from '../../utils/validators'

export default function Register() {
  const { user, register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ role: 'customer', name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  if (user) return <Navigate to={dashboardPath(user.role)} replace />

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const errs = {
      name: validateName(form.name), email: validateEmail(form.email), phone: validatePhone(form.phone),
      password: validatePassword(form.password), confirm: form.confirm === form.password ? '' : 'Passwords do not match.',
    }
    setErrors(errs)
    if (Object.values(errs).some(Boolean)) return
    const res = register(form)
    if (!res.ok) return setFormError(res.error)
    navigate(dashboardPath(res.user.role), { replace: true })
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Create your account</h1>
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        {formError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p>}
        <fieldset>
          <legend className="text-sm font-medium">I want to</legend>
          <div className="mt-1 grid grid-cols-2 gap-2">
            {[['customer', 'Book services'], ['provider', 'Offer services']].map(([value, label]) => (
              <label key={value} className={`cursor-pointer rounded-lg border px-3 py-2.5 text-center text-sm font-medium ${form.role === value ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-gray-300'}`}>
                <input type="radio" name="role" value={value} checked={form.role === value} onChange={set} className="sr-only" />{label}
              </label>
            ))}
          </div>
        </fieldset>
        <Field id="name" label="Full name" autoComplete="name" value={form.name} onChange={set} error={errors.name} />
        <Field id="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={set} error={errors.email} />
        <Field id="phone" label="Mobile number" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel" value={form.phone} onChange={set} error={errors.phone} />
        <PasswordField id="password" label="Password" autoComplete="new-password" value={form.password} onChange={set} error={errors.password} />
        <PasswordField id="confirm" label="Confirm password" autoComplete="new-password" value={form.confirm} onChange={set} error={errors.confirm} />
        <Button type="submit" className="w-full">Create account</Button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-600">Already registered? <Link to="/login" className="font-semibold text-brand-700 hover:underline">Log in</Link></p>
    </>
  )
}
