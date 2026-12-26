const router = require('express').Router()

// Each phase adds its route module here (auth, categories, services, bookings, ...).
router.use('/health', require('./health.routes'))

module.exports = router
