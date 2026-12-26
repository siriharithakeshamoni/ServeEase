import { createContext, useContext, useState } from 'react'

// DEMO ONLY: accounts and passwords live in localStorage in plain text.
// Replace login/register with backend API calls (and tokens) when the server exists.
const USERS_KEY = 'serveease_users'
const SESSION_KEY = 'serveease_session'

export const demoAccounts = [
  { id: 'u1', name: 'Priya Nair', email: 'customer@serveease.demo', password: 'Customer@123', phone: '9876543210', role: 'customer' },
  { id: 'u2', name: 'Ravi Kumar', email: 'provider@serveease.demo', password: 'Provider@123', phone: '9123456780', role: 'provider' },
  { id: 'u3', name: 'Site Admin', email: 'admin@serveease.demo', password: 'Admin@123', phone: '9000000001', role: 'admin' },
]

const read = (key, fallback) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback } }
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage unavailable */ } }
const getUsers = () => { const u = read(USERS_KEY, null); if (u) return u; write(USERS_KEY, demoAccounts); return demoAccounts }
const strip = ({ password, ...safe }) => safe

export const dashboardPath = (role) => `/${role}/dashboard`

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const id = read(SESSION_KEY, null)
    const found = id && getUsers().find((u) => u.id === id)
    return found ? strip(found) : null
  })

  const start = (account) => { write(SESSION_KEY, account.id); setUser(strip(account)) }

  const login = (email, password) => {
    const account = getUsers().find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (!account || account.password !== password) return { ok: false, error: 'Email or password is incorrect.' }
    start(account)
    return { ok: true, user: strip(account) }
  }

  const register = ({ name, email, phone, password, role }) => {
    const users = getUsers()
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) return { ok: false, error: 'An account with this email already exists.' }
    const account = { id: `u${Date.now()}`, name: name.trim(), email: email.trim(), phone: phone.trim(), password, role }
    write(USERS_KEY, [...users, account])
    start(account)
    return { ok: true, user: strip(account) }
  }

  const logout = () => { write(SESSION_KEY, null); setUser(null) }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}
