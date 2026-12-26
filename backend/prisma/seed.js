require('dotenv').config({ quiet: true })
const bcrypt = require('bcrypt')
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

// Slugs and icons match the existing frontend (src/data/services.js).
const categories = [
  { slug: 'electrician', name: 'Electricians', icon: 'Zap', description: 'Wiring, fittings and electrical repairs' },
  { slug: 'plumber', name: 'Plumbers', icon: 'Wrench', description: 'Leaks, pipes and fixtures' },
  { slug: 'carpenter', name: 'Carpenters', icon: 'Hammer', description: 'Furniture, doors and wood repairs' },
  { slug: 'cleaner', name: 'Cleaners', icon: 'Sparkles', description: 'Home and deep cleaning' },
  { slug: 'painter', name: 'Painters', icon: 'PaintRoller', description: 'Interior and exterior painting' },
  { slug: 'technician', name: 'Technicians', icon: 'Cpu', description: 'AC, appliance and device repairs' },
]

async function main() {
  for (const c of categories) {
    await prisma.serviceCategory.upsert({ where: { slug: c.slug }, update: { name: c.name, icon: c.icon, description: c.description }, create: c })
  }

  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME = 'Site Admin' } = process.env
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env before seeding.')
  if (ADMIN_PASSWORD.length < 10) throw new Error('ADMIN_PASSWORD must be at least 10 characters.')

  const email = ADMIN_EMAIL.trim().toLowerCase()
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12)
  // update: {} so re-running the seed never overwrites an existing admin's password.
  await prisma.user.upsert({ where: { email }, update: {}, create: { name: ADMIN_NAME, email, phone: '0000000000', passwordHash, role: 'ADMIN' } })

  console.log(`Seeded ${categories.length} categories and admin account ${email}`)
}

main().catch((e) => { console.error(e.message || e); process.exit(1) }).finally(() => prisma.$disconnect())
