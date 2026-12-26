const env = require('./config/env')
const app = require('./app')
const prisma = require('./config/prisma')

const server = app.listen(env.PORT, () => console.log(`ServeEase API running at http://localhost:${env.PORT}/api`))

const shutdown = () => server.close(async () => { await prisma.$disconnect(); process.exit(0) })
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
