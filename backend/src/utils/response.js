// Every success response: { success: true, data, meta? }
exports.success = (res, data = null, { status = 200, meta } = {}) =>
  res.status(status).json({ success: true, data, ...(meta && { meta }) })
