const confessionService = require('../services/confessionService')

/**
 * Creates a confession without embedding validation or persistence rules in the HTTP layer.
 */
function createConfession(req, res) {
  const { text: confessionText, author: authorName } = req.body || {}
  const validationResult = confessionService.validateConfessionInput(confessionText, authorName)

  if (!validationResult.valid) {
    return res.status(400).json({ success: false, error: validationResult.message })
  }

  try {
    const savedRecord = confessionService.saveConfession(confessionText, authorName)
    return res.status(201).json({
      success: true,
      data: confessionService.formatConfessionResponse(savedRecord)
    })
  } catch (error) {
    console.error('Error creating confession:', error)
    return res.status(500).json({ success: false, error: 'Internal server error while processing confession.' })
  }
}

/**
 * Returns all confessions using the service response contract.
 */
function getConfessions(req, res) {
  try {
    return res.status(200).json(confessionService.getAllConfessions())
  } catch (error) {
    console.error('Error retrieving confessions:', error)
    return res.status(500).json({ success: false, error: 'Internal server error while retrieving confessions.' })
  }
}

module.exports = {
  createConfession,
  getConfessions
}

