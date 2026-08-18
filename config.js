require('dotenv').config()

const DEFAULT_PORT = 3000

module.exports = {
  port: Number.parseInt(process.env.PORT || DEFAULT_PORT, 10),
  apiBaseUrl: process.env.API_BASE_URL || '',
  deleteToken: process.env.DELETE_TOKEN || ''
}

