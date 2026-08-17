// app.js — Refactored entry point initializing middleware, environment variables, and routes.
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const confessionRoutes = require('./routes/confessionRoutes')

const app = express()

// Middleware setup
app.use(express.json())
app.use(cors())

// Mount API routes under central prefix
app.use('/api', confessionRoutes)

// Root health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    service: 'Dev Confessions API',
    version: '2.0.0-refactored',
    documentation: 'See CHANGES.md and AUDIT.md for refactoring details.'
  })
})

const PORT = process.env.PORT || 3000

// Start server listening on configured port
app.listen(PORT, () => {
  console.log(`Dev Confessions server successfully running on port ${PORT}`)
  console.log(`Database URI loaded from environment: ${process.env.MONGODB_URI ? 'Configured' : 'Missing'}`)
  console.log(`External API base URL loaded: ${process.env.API_BASE_URL}`)
})

module.exports = app
