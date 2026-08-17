# Refactoring Changes & Decision Log

This document records all variable renames, function splits, and architectural decisions made during the refactoring of the Dev Confessions application.

## Section 1 - Variable Renames

| Old Name | New Name | Why |
|---|---|---|
| `d` | `confessionData` | 'd' gave no information about what the variable held (confession text/payload) |
| `x` | `authorName` | Replaced vague single-letter variable with descriptive name representing the post author |
| `arr` | `filteredConfessions` | Describes both the type (array) and its specific contents after filtering operations |
| `res2` | `apiResponse` | Clarifies that the variable holds the response payload from an external API call |
| `tempX` | `endpointUrl` | Replaces ambiguous temporary variable with explicit descriptor for URL strings |

## Section 2 - Function Splits

### `handleAll()` split into:
- `validateConfessionInput(confessionData, authorName)` - validates required fields and types before any database or processing operation.
- `saveConfession(confessionData, authorName)` - handles single database write operation cleanly and isolates persistence logic.
- `formatConfessionResponse(confessionRecord)` - shapes and standardizes the response object consistently for API clients.

**Why**: The original `handleAll()` function mixed three distinct responsibilities (validation, persistence, formatting). Splitting them ensures each function has a single responsibility and is independently testable.

## Section 3 - Architectural Improvements
- **MVC Structure**: Reorganized code into `routes/`, `controllers/`, and `services/` layers.
- **Environment Variables**: Centralized configuration into `.env` using `dotenv`, removing all 11 hardcoded URLs and connection strings.
- **Inline Comments**: Added purposeful 'why' comments to non-obvious blocks of logic.
