const config = require('../config')

// The starter stores data in process memory; keeping the adapter isolated preserves behavior while making a future DB swap local.
const confessionRecords = []
let nextConfessionId = 1

const MAX_TEXT_LENGTH = 500

/**
 * Validates required input before any persistence work happens.
 * Why: rejecting invalid data at the service boundary keeps controllers thin and protects storage invariants.
 */
function validateConfessionInput(confessionText, authorName) {
  if (typeof confessionText !== 'string' || confessionText.trim() === '') {
    return { valid: false, message: 'Confession text is required and must be a non-empty string.' }
  }

  if (confessionText.trim().length > MAX_TEXT_LENGTH) {
    return { valid: false, message: `Confession text must be ${MAX_TEXT_LENGTH} characters or fewer.` }
  }

  if (authorName !== undefined && authorName !== null && typeof authorName !== 'string') {
    return { valid: false, message: 'Author must be a string when provided.' }
  }

  return { valid: true }
}

/**
 * Persists a valid confession record.
 * Why: one function owns record construction and storage, making the persistence seam easy to replace or test.
 */
function saveConfession(confessionText, authorName) {
  const confessionRecord = {
    id: String(nextConfessionId++),
    text: confessionText.trim(),
    author: typeof authorName === 'string' && authorName.trim() ? authorName.trim() : 'Anonymous',
    createdAt: new Date()
  }

  confessionRecords.push(confessionRecord)
  return confessionRecord
}

/**
 * Converts an internal record into the public response contract.
 * Why: clients should not depend on storage field names, so representation changes stay inside this boundary.
 */
function formatConfessionResponse(confessionRecord) {
  return {
    confessionId: confessionRecord.id,
    confessionText: confessionRecord.text,
    submittedBy: confessionRecord.author,
    timestamp: confessionRecord.createdAt
  }
}

/**
 * Returns a stable snapshot of all records.
 * Why: copying and sorting the array prevents callers from mutating service state accidentally.
 */
function getAllConfessions() {
  const sortedRecords = [...confessionRecords].sort(
    (firstRecord, secondRecord) => secondRecord.createdAt - firstRecord.createdAt
  )

  return {
    success: true,
    count: sortedRecords.length,
    data: sortedRecords.map(formatConfessionResponse),
    ...(config.apiBaseUrl ? { externalApiSource: `${config.apiBaseUrl}/confessions` } : {})
  }
}

module.exports = {
  validateConfessionInput,
  saveConfession,
  formatConfessionResponse,
  getAllConfessions
}

