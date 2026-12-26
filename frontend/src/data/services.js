// Sample data for the frontend demo. Replace with API calls when the backend is ready.
export const categories = [
  { id: 'electrician', name: 'Electricians', icon: 'Zap', blurb: 'Wiring, fittings, repairs', providers: 48 },
  { id: 'plumber', name: 'Plumbers', icon: 'Wrench', blurb: 'Leaks, pipes, fixtures', providers: 41 },
  { id: 'carpenter', name: 'Carpenters', icon: 'Hammer', blurb: 'Furniture, doors, repairs', providers: 33 },
  { id: 'cleaner', name: 'Cleaners', icon: 'Sparkles', blurb: 'Home and deep cleaning', providers: 57 },
  { id: 'painter', name: 'Painters', icon: 'PaintRoller', blurb: 'Interior and exterior', providers: 29 },
  { id: 'technician', name: 'Technicians', icon: 'Cpu', blurb: 'AC, appliances, devices', providers: 36 },
]

const slotTimes = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM']
const svc = (pid, list) => list.map(([title, price, desc], i) => ({ id: `${pid}s${i + 1}`, title, price, desc }))
const P = (id, userId, name, category, area, rating, reviews, jobs, experience, bio, services, available = true) =>
  ({ id, userId, name, category, area, rating, reviews, jobs, experience, bio, services: svc(id, services), available, daysOff: [0], slotTimes, rate: Math.min(...services.map((s) => s[1])) })

export const providers = [
  P('p1', 'u2', 'Ravi Kumar', 'electrician', 'Madhapur', 4.9, 212, 480, 9, 'Licensed electrician handling home wiring, fans and fittings. Punctual, tidy and upfront about pricing.', [['Ceiling fan repair', 399, 'Diagnosis and repair of fan noise, speed or wobble'], ['Switchboard & wiring check', 599, 'Safety check and fixing of faulty switches'], ['Full-home wiring inspection', 1499, 'Complete inspection with a written report']]),
  P('p2', 'u12', 'Anita Sharma', 'cleaner', 'Gachibowli', 4.8, 164, 350, 6, 'Professional home cleaner with eco-friendly supplies and a trained two-person team.', [['Bathroom deep clean', 549, 'Descaling, tile and fixture cleaning'], ['Full home deep clean', 2499, 'Kitchen, bathrooms, floors and windows']]),
  P('p3', 'u13', 'Imran Shaikh', 'plumber', 'Banjara Hills', 4.7, 129, 290, 7, 'Plumber for leaks, blockages and fixture installation, with quick emergency response.', [['Leak repair', 349, 'Pipe and tap leak detection and repair'], ['Tap & fixture fitting', 449, 'Installation of taps, showers and sinks'], ['Water tank cleaning', 999, 'Full tank cleaning and disinfection']], false),
  P('p4', 'u14', 'Suresh Reddy', 'carpenter', 'Kondapur', 4.8, 98, 210, 8, 'Carpenter for furniture repair, fittings and custom woodwork.', [['Furniture repair', 499, 'Repair of beds, chairs, tables and wardrobes'], ['Door & lock fitting', 699, 'Door alignment and lock installation'], ['Custom shelf installation', 1299, 'Measured and fitted wall shelves']]),
  P('p5', 'u15', 'Kavita Joshi', 'painter', 'Kukatpally', 4.6, 87, 160, 5, 'Interior painter with clean finishes, furniture covering and wall prep included.', [['Single room painting', 3499, 'Two coats of emulsion with wall prep'], ['Wall touch-up', 799, 'Patch repair and repainting of damaged areas']]),
  P('p6', 'u16', 'Arjun Menon', 'technician', 'Jubilee Hills', 4.7, 143, 330, 10, 'Appliance technician for AC, washing machines and refrigerators.', [['AC service', 599, 'Jet cleaning, gas pressure and filter check'], ['Washing machine repair', 449, 'Fault diagnosis and repair'], ['Refrigerator repair', 549, 'Cooling and compressor checks']]),
  P('p7', 'u17', 'Mohit Verma', 'electrician', 'Begumpet', 4.5, 76, 140, 4, 'Electrician for inverters, lighting and fan installations.', [['Inverter & battery check', 499, 'Load test and battery health check'], ['Light & fan installation', 349, 'Fitting of lights and fans, per item']]),
  P('p8', 'u18', 'Sana Fatima', 'cleaner', 'Hitech City', 4.7, 91, 190, 5, 'Cleaner specialising in kitchens, sofas and carpets.', [['Kitchen deep clean', 899, 'Degreasing of chimney, hob and cabinets'], ['Sofa & carpet cleaning', 799, 'Shampoo and vacuum extraction']]),
]

export const bookingSteps = ['Requested', 'Accepted', 'In Progress', 'Completed']
export const bookingStatuses = ['Requested', 'Accepted', 'In Progress', 'Completed', 'Rejected', 'Cancelled']

export const howItWorks = [
  { title: 'Choose a service', text: 'Pick a category and search providers near you.' },
  { title: 'Pick a provider', text: 'Compare ratings, rates and open time slots.' },
  { title: 'Book a slot', text: 'Choose a date and time. The provider accepts or declines.' },
  { title: 'Track and review', text: 'Follow your booking status, then rate the work.' },
]

export const getCategory = (id) => categories.find((c) => c.id === id)
export const getProvider = (id) => providers.find((p) => p.id === id)
export const getProviderByUser = (userId) => providers.find((p) => p.userId === userId)
