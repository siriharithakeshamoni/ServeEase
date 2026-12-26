const { ZodError } = require('zod')
const ApiError = require('../utils/ApiError')
const env = require('../config/env')

// Every error response: { success: false, message, errors? }
// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, next) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: err.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
    })
  }
  if (err instanceof ApiError) {
    return res.status(err.status).json({ success: false, message: err.message, ...(err.details && { errors: err.details }) })
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ success: false, message: 'Request body is not valid JSON.' })
  if (err.code === 'P2002') return res.status(409).json({ success: false, message: 'A record with these details already exists.' })
  if (err.code === 'P2025') return res.status(404).json({ success: false, message: 'Record not found.' })

  console.error(err)
  res.status(500).json({ success: false, message: env.NODE_ENV === 'production' ? 'Something went wrong on our side.' : err.message })
}
