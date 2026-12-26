// Creates the first migration, adds our custom SQL constraints to it, then applies it.
// Run once with: npm run db:init   (afterwards use `npm run db:migrate` for schema changes)
const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

const root = path.join(__dirname, '..')
const migrationsDir = path.join(root, 'prisma', 'migrations')
const run = (cmd) => execSync(cmd, { cwd: root, stdio: 'inherit' })
const folders = () => (fs.existsSync(migrationsDir) ? fs.readdirSync(migrationsDir).filter((f) => fs.statSync(path.join(migrationsDir, f)).isDirectory()) : [])

if (folders().length) {
  console.log('Migrations already exist, so nothing to do. Use "npm run db:migrate" for later schema changes.')
  process.exit(0)
}

run('npx prisma migrate dev --create-only --name init')
const latest = folders().sort().pop()
const file = path.join(migrationsDir, latest, 'migration.sql')
const extra = fs.readFileSync(path.join(root, 'prisma', 'sql', 'booking_constraints.sql'), 'utf8')
fs.appendFileSync(file, `\n-- ===== Custom constraints (not expressible in schema.prisma) =====\n${extra}`)
console.log('\nAdded custom constraints to', path.relative(root, file), '\n')
run('npx prisma migrate dev')
