import { createContext, useContext, useEffect, useState } from 'react'
import * as store from '../data/bookingStore'

// DEMO ONLY: bookings and reviews live in localStorage. Replace each function with an API call later.
const KEY = 'serveease_demo_data_v1'
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v?.bookings) return v } catch { /* ignore */ } return store.seed() }

const Ctx = createContext(null)
export const useData = () => useContext(Ctx)

export function DataProvider({ children }) {
  const [db, setDb] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch { /* storage unavailable */ } }, [db])
  const apply = (result) => { if (result.db) setDb(result.db); return result }
  const value = {
    bookings: db.bookings,
    reviews: db.reviews,
    isSlotTaken: (providerId, date, time) => store.isSlotTaken(db, providerId, date, time),
    createBooking: (input, actor) => apply(store.create(db, input, actor)),
    setStatus: (id, to, actor, note) => apply(store.changeStatus(db, id, to, actor, note)),
    addReview: (input) => apply(store.review(db, input)),
    reset: () => setDb(store.seed()),
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
