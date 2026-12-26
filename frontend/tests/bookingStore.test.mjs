import test from 'node:test'
import assert from 'node:assert/strict'
import { seed, create, changeStatus, review, isSlotTaken } from '../src/data/bookingStore.js'

const get = (db, id) => db.bookings.find((b) => b.id === id)
const input = (over = {}) => ({ customerId: 'u1', customerName: 'Priya Nair', providerId: 'p3', providerName: 'Imran Shaikh', categoryId: 'plumber', categoryName: 'Plumbers', serviceId: 'p3s1', serviceTitle: 'Leak repair', price: 349, date: '2030-01-10', time: '09:00 AM', address: '12 Test Street, Hyderabad', ...over })

test('full workflow: request, accept, start, complete, review', () => {
  let { db, booking } = create(seed(), input(), 'Priya Nair')
  assert.equal(booking.status, 'Requested')
  for (const to of ['Accepted', 'In Progress', 'Completed']) { const r = changeStatus(db, booking.id, to, 'Imran'); assert.ok(r.db, r.error); db = r.db }
  assert.equal(get(db, booking.id).history.length, 4)
  const r = review(db, { bookingId: booking.id, rating: 5, comment: 'Great', customerName: 'Priya' })
  assert.ok(r.db)
  assert.match(review(r.db, { bookingId: booking.id, rating: 4, customerName: 'P' }).error, /already/)
})

test('invalid transitions are rejected', () => {
  const db = seed()
  assert.match(changeStatus(db, 'BK-1004', 'Completed', 'x').error, /cannot become/)
  assert.match(changeStatus(db, 'BK-1001', 'Cancelled', 'x').error, /cannot become/)
})

test('accepting one request auto-rejects competing requests for the same slot', () => {
  const { db } = changeStatus(seed(), 'BK-1004', 'Accepted', 'Ravi Kumar')
  assert.equal(get(db, 'BK-1004').status, 'Accepted')
  assert.equal(get(db, 'BK-1005').status, 'Rejected')
})

test('an accepted slot cannot be booked or accepted again', () => {
  const db = seed()
  assert.ok(isSlotTaken(db, 'p4', db.bookings.find((b) => b.id === 'BK-1002').date, '09:00 AM'))
  const b2 = get(db, 'BK-1002')
  assert.match(create(db, input({ providerId: 'p4', date: b2.date, time: b2.time }), 'x').error, /taken/)
})

test('reviews need a completed booking and a 1-5 rating', () => {
  const db = seed()
  assert.match(review(db, { bookingId: 'BK-1004', rating: 5, customerName: 'x' }).error, /after it is completed/)
  assert.match(review(db, { bookingId: 'BK-1001', rating: 6, customerName: 'x' }).error, /1 to 5/)
})
