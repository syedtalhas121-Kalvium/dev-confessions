# Refactoring Decision Log

## Variable Renames

| Old name | New name | Why |
|---|---|---|
| `d` | `confessionText` | Describes the text submitted by the developer. |
| `x` | `authorName` | Makes the optional author field explicit. |
| `arr` | `sortedRecords` | Explains that the value is a sorted collection of stored records. |
| `res2` | `formattedResponse` | Identifies the public response representation. |
| `tempX` | `endpointUrl` | Communicates that the value is an environment-derived endpoint. |
| `confessionsDB` | `confessionRecords` | Clarifies that the current adapter is process memory rather than a database client. |

## Function Splits

### `handleAll()` split into:

| Function | Responsibility |
|---|---|
| `validateConfessionInput()` | Validates required fields and length before persistence. |
| `saveConfession()` | Constructs and stores one record. |
| `formatConfessionResponse()` | Maps internal fields to the stable API response contract. |
| `getAllConfessions()` | Creates a sorted snapshot for retrieval without exposing mutable state. |

The original handler mixed validation, persistence, response formatting, and retrieval concerns. Separating these responsibilities makes each rule independently testable and gives controllers a single delegation path.

## Architectural Changes

The entrypoint now owns middleware, the health check, and route mounting only. `routes/` maps HTTP verbs and paths to controller functions. `controllers/` extracts request data and translates service outcomes into HTTP responses. `services/` owns validation, storage, sorting, and response shaping.

The application reads `PORT`, `API_BASE_URL`, `DELETE_TOKEN`, and `MONGODB_URI` from the environment template. The runtime configuration module provides safe defaults for local execution, while `.env` remains ignored from version control.

## Verification Notes

The refactor adds a built-in Node test suite covering the health endpoint, successful creation and retrieval, and rejection of invalid input. The application entrypoint exports the Express app and only starts listening when run directly, which keeps tests and future integrations from opening an unexpected port.


