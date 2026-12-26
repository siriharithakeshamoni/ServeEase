// Pure booking rules, kept free of React so they can be tested and later replaced by backend APIs.
import { addDays, toISO } from './../utils/date.js'

export const transitions = { Requested: ['Accepted', 'Rejected', 'Cancelled'], Accepted: ['In Progress', 'Cancelled'], 'In Progress': ['Completed'] }
const LIVE = ['Accepted', 'In Progress', 'Completed']
const now = () => new Date().toISOString()

export const isSlotTaken = (db, providerId, date, time) =>
  db.bookings.some((b) => b.providerId === providerId && b.date === date && b.time === time && LIVE.includes(b.status))

export function create(db, input, actor) {
  if (isSlotTaken(db, input.providerId, input.date, input.time)) return { error: 'That time slot was just taken. Please choose another.' }
  const nums = db.bookings.map((b) => Number(b.id.replace('BK-', '')))
  const at = now()
  const booking = { ...input, id: `BK-${Math.max(1000, ...nums) + 1}`, status: 'Requested', paymentMethod: 'Pay after service', createdAt: at, history: [{ status: 'Requested', at, by: actor }] }
  return { db: { ...db, bookings: [booking, ...db.bookings] }, booking }
}

export function changeStatus(db, id, to, actor, note) {
  const b = db.bookings.find((x) => x.id === id)
  if (!b) return { error: 'Booking not found.' }
  if (!(transitions[b.status] || []).includes(to)) return { error: `A ${b.status} booking cannot become ${to}.` }
  if (to === 'Accepted' && isSlotTaken(db, b.providerId, b.date, b.time)) return { error: 'This slot is already booked by another customer.' }
  const at = now()
  const bookings = db.bookings.map((x) => {
    if (x.id === id) return { ...x, status: to, history: [...x.history, { status: to, at, by: actor, note }] }
    const sameSlot = x.providerId === b.providerId && x.date === b.date && x.time === b.time
    if (to === 'Accepted' && x.status === 'Requested' && sameSlot) return { ...x, status: 'Rejected', history: [...x.history, { status: 'Rejected', at, by: 'System', note: 'Slot was given to another booking' }] }
    return x
  })
  return { db: { ...db, bookings } }
}

export function review(db, { bookingId, rating, comment, customerName }) {
  const b = db.bookings.find((x) => x.id === bookingId)
  if (!b || b.status !== 'Completed') return { error: 'You can review a booking only after it is completed.' }
  if (db.reviews.some((r) => r.bookingId === bookingId)) return { error: 'This booking already has a review.' }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { error: 'Choose a rating from 1 to 5.' }
  const r = { id: `r${Date.now()}`, bookingId, providerId: b.providerId, customerName, rating, comment: (comment || '').trim(), at: now() }
  return { db: { ...db, reviews: [r, ...db.reviews] } }
}

export function seed() {
  const d = (n) => toISO(addDays(n))
  const t = (n) => addDays(n).toISOString()
  const mk = (id, over, steps) => ({ customerId: 'u1', customerName: 'Priya Nair', customerPhone: '9876543210', paymentMethod: 'Pay after service', notes: '', createdAt: t(-7), ...over, id, history: steps.map(([status, by, days]) => ({ status, by, at: t(days) })) })
  const addr = 'Flat 12-4, Madhapur, Hyderabad 500081'
  const bookings = [
    mk('BK-1006', { customerId: 'u8', customerName: 'Sneha Rao', customerPhone: '9012345678', providerId: 'p1', providerName: 'Ravi Kumar', categoryId: 'electrician', categoryName: 'Electricians', serviceId: 'p1s3', serviceTitle: 'Full-home wiring inspection', price: 1499, date: d(0), time: '11:00 AM', address: 'Plot 8, Kondapur, Hyderabad 500084', status: 'In Progress' }, [['Requested', 'Sneha Rao', -3], ['Accepted', 'Ravi Kumar', -3], ['In Progress', 'Ravi Kumar', 0]]),
    mk('BK-1005', { customerId: 'u9', customerName: 'Karan Mehta', customerPhone: '9988776655', providerId: 'p1', providerName: 'Ravi Kumar', categoryId: 'electrician', categoryName: 'Electricians', serviceId: 'p1s1', serviceTitle: 'Ceiling fan repair', price: 399, date: d(2), time: '04:00 PM', address: 'Road 5, Banjara Hills, Hyderabad 500034', status: 'Requested', createdAt: t(-1) }, [['Requested', 'Karan Mehta', -1]]),
    mk('BK-1004', { providerId: 'p1', providerName: 'Ravi Kumar', categoryId: 'electrician', categoryName: 'Electricians', serviceId: 'p1s2', serviceTitle: 'Switchboard & wiring check', price: 599, date: d(2), time: '04:00 PM', address: addr, notes: 'Two switches spark when used.', status: 'Requested', createdAt: t(-1) }, [['Requested', 'Priya Nair', -1]]),
    mk('BK-1003', { providerId: 'p2', providerName: 'Anita Sharma', categoryId: 'cleaner', categoryName: 'Cleaners', serviceId: 'p2s1', serviceTitle: 'Bathroom deep clean', price: 549, date: d(3), time: '02:00 PM', address: addr, status: 'Requested', createdAt: t(-1) }, [['Requested', 'Priya Nair', -1]]),
    mk('BK-1002', { providerId: 'p4', providerName: 'Suresh Reddy', categoryId: 'carpenter', categoryName: 'Carpenters', serviceId: 'p4s2', serviceTitle: 'Door & lock fitting', price: 699, date: d(1), time: '09:00 AM', address: addr, status: 'Accepted', createdAt: t(-2) }, [['Requested', 'Priya Nair', -2], ['Accepted', 'Suresh Reddy', -1]]),
    mk('BK-1001', { providerId: 'p1', providerName: 'Ravi Kumar', categoryId: 'electrician', categoryName: 'Electricians', serviceId: 'p1s1', serviceTitle: 'Ceiling fan repair', price: 399, date: d(-5), time: '11:00 AM', address: addr, status: 'Completed' }, [['Requested', 'Priya Nair', -7], ['Accepted', 'Ravi Kumar', -7], ['In Progress', 'Ravi Kumar', -5], ['Completed', 'Ravi Kumar', -5]]),
  ]
  const reviews = [
    { id: 'r1', bookingId: 'seed-1', providerId: 'p1', customerName: 'Anil K.', rating: 5, comment: 'Arrived on time and fixed the wiring quickly.', at: t(-20) },
    { id: 'r2', bookingId: 'seed-2', providerId: 'p1', customerName: 'Meera S.', rating: 5, comment: 'Professional work and fair pricing.', at: t(-35) },
    { id: 'r3', bookingId: 'seed-3', providerId: 'p4', customerName: 'Rohit D.', rating: 4, comment: 'Good finish on the door fitting.', at: t(-12) },
  ]
  return { bookings, reviews }
}
