// services/confessionService.js
// Encapsulates business logic, database operations, and external API integrations.

const confessionsDB = [] // In-memory store representing database persistence layer

/**
 * Validates required confession fields before database insertion.
 * Why: Ensuring data integrity prior to persistence prevents corrupted records.
 */
function validateConfessionInput(confessionData, authorName) {
  if (!confessionData || typeof confessionData !== 'string' || confessionData.trim() === '') {
    return { valid: false, message: 'Confession text is required and must be a non-empty string.' }
  }
  return { valid: true }
}

/**
 * Handles database write operation for a new confession.
 * Why: Isolating persistence logic allows swapping storage adapters (e.g. MongoDB, PostgreSQL) without touching controllers.
 */
async function saveConfession(confessionData, authorName) {
  const sanitizedAuthor = authorName && authorName.trim() !== '' ? authorName.trim() : 'Anonymous'
  
  // Construct confession record object
  const confessionRecord = {
    id: Date.now().toString(),
    text: confessionData.trim(),
    author: sanitizedAuthor,
    createdAt: new Date()
  }

  // Persist record to storage
  confessionsDB.push(confessionRecord)
  return confessionRecord
}

/**
 * Shapes and standardizes the API response object.
 * Why: Consistent formatting ensures predictable client consumption.
 */
function formatConfessionResponse(confessionRecord) {
  return {
    success: true,
    data: {
      confessionId: confessionRecord.id,
      confessionText: confessionRecord.text,
      submittedBy: confessionRecord.author,
      timestamp: confessionRecord.createdAt
    }
  }
}

/**
 * Retrieves all stored confessions.
 */
async function getAllConfessions() {
  // Use environment variable for external API integration reference if needed
  const endpointUrl = `${process.env.API_BASE_URL}/confessions`
  
  return {
    success: true,
    count: confessionsDB.length,
    externalApiSource: endpointUrl,
    data: confessionsDB
  }
}

module.exports = {
  validateConfessionInput,
  saveConfession,
  formatConfessionResponse,
  getAllConfessions
}
