// routes/confessionRoutes.js
// Receives HTTP requests and delegates immediately to controllers. No business logic here.

const express = require('express')
const router = express.Router()
const confessionController = require('../controllers/confessionController')

// POST /api/confessions - Submit a new anonymous confession
router.post('/confessions', confessionController.createConfession)

// GET /api/confessions - Retrieve all confessions
router.get('/confessions', confessionController.getConfessions)

module.exports = router
