const express = require('express')
const confessionController = require('../controllers/confessionController')

const router = express.Router()

// Routes map URLs to controllers; business rules stay out of this transport layer.
router.post('/confessions', confessionController.createConfession)
router.get('/confessions', confessionController.getConfessions)

module.exports = router

