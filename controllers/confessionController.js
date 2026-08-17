// controllers/confessionController.js
// Extracts request data, invokes service layer functions, and sends HTTP responses.

const confessionService = require('../services/confessionService')

/**
 * Controller to handle creation of a new confession.
 */
async function createConfession(req, res) {
  try {
    const confessionData = req.body.text
    const authorName = req.body.author

    // Validate input using service layer
    const validationResult = confessionService.validateConfessionInput(confessionData, authorName)
    if (!validationResult.valid) {
      return res.status(400).json({ success: false, error: validationResult.message })
    }

    // Save confession to database
    const savedRecord = await confessionService.saveConfession(confessionData, authorName)

    // Format and send response
    const formattedResponse = confessionService.formatConfessionResponse(savedRecord)
    return res.status(201).json(formattedResponse)

  } catch (error) {
    // Log unexpected server errors for debugging
    console.error('Error creating confession:', error)
    return res.status(500).json({ success: false, error: 'Internal server error while processing confession.' })
  }
}

/**
 * Controller to retrieve all stored confessions.
 */
async function getConfessions(req, res) {
  try {
    const result = await confessionService.getAllConfessions()
    return res.status(200).json(result)
  } catch (error) {
    console.error('Error retrieving confessions:', error)
    return res.status(500).json({ success: false, error: 'Internal server error while retrieving confessions.' })
  }
}

module.exports = {
  createConfession,
  getConfessions
}
