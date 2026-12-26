const prisma = require('../config/prisma')
const { success } = require('../utils/response')

exports.check = async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    return success(res, { status: 'ok', database: 'connected' })
  } catch {
    return res.status(503).json({ success: false, message: 'Database is unreachable.', data: { status: 'degraded', database: 'unreachable' } })
  }
}
