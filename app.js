const express = require('express')
const cors = require('cors')
const config = require('./config')
const confessionRoutes = require('./routes/confessionRoutes')

const app = express()

// JSON parsing is registered once at the boundary so controllers receive structured request data.
app.use(express.json())
app.use(cors())

// Routes own URL mapping; controllers and services own the work behind each endpoint.
app.use('/api', confessionRoutes)

// A lightweight health check gives deployments and operators a safe endpoint to verify availability.
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    service: 'Dev Confessions API',
    version: '2.0.0-refactored'
  })
})

if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`Dev Confessions server running on port ${config.port}`)
  })
}

module.exports = app

