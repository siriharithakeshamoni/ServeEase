import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MailCheck } from 'lucide-react'
import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import { validateEmail } from '../../utils/validators'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const err = validateEmail(email)
    setError(err)
    if (!err) setSent(true) // Backend later: POST the email, which sends a reset link.
  }

  if (sent) return (
    <div className="text-center">
      <MailCheck className="mx-auto h-10 w-10 text-brand-600" aria-hidden="true" />
      <h1 className="mt-3 text-2xl font-bold">Check your email</h1>
      <p className="mt-2 text-sm text-gray-600">If an account exists for <strong>{email}</strong>, a reset link would be sent there.</p>
      <p className="mt-2 rounded-lg bg-mist px-3 py-2 text-xs text-gray-600">Demo note: no email is actually sent because there is no backend yet.</p>
      <Button to="/login" className="mt-6 w-full">Back to log in</Button>
    </div>
  )

  return (
    <>
      <h1 className="text-2xl font-bold">Reset your password</h1>
      <p className="mt-1 text-sm text-gray-600">Enter your account email and we’ll send you a reset link.</p>
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        <Field id="email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} />
        <Button type="submit" className="w-full">Send reset link</Button>
      </form>
      <p className="mt-4 text-center text-sm"><Link to="/login" className="font-semibold text-brand-700 hover:underline">Back to log in</Link></p>
    </>
  )
}
