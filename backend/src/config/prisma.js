const { PrismaClient } = require('@prisma/client')
const env = require('./env')

// One shared client for the whole app.
module.exports = new PrismaClient({ log: env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'] })
