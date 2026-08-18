# Dev Confessions API (Refactored)

A clean, modular Node.js Express API that allows developers to anonymously post and retrieve confessions. Refactored from a monolithic legacy codebase into an enterprise-grade MVC architecture.

## 🚀 Architectural Improvements

- **MVC Folder Structure**: Separated concerns into `routes/`, `controllers/`, and `services/`.
- **Function Splitting**: Monolithic `handleAll()` split into single-responsibility functions (`validateConfessionInput`, `saveConfession`, `formatConfessionResponse`).
- **Variable Renaming**: Cryptic single-letter variables (`d`, `x`, `arr`, `res2`) replaced with descriptive, self-documenting names.
- **Environment Configuration**: Centralized all hardcoded URLs and database URIs into `.env` configuration using `dotenv`.
- **Comprehensive Documentation**: Included `AUDIT.md` and `CHANGES.md` detailing every architectural decision.

---

## 🛠️ Getting Started Locally

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd dev-confessions
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Copy `.env.example` to `.env` and adjust values as needed:
   ```bash
   cp .env.example .env
   ```

4. Run the application:
   ```bash
   npm start
   ```

---

## 🌐 Live Deployment

- **Live Service URL**: [https://3000-iyjpqnmhcc7erpjuuunwh-0a042955.sg1.manus.computer](https://3000-iyjpqnmhcc7erpjuuunwh-0a042955.sg1.manus.computer)
- **API Endpoints**:
  - `GET /` - Health check & service info
  - `POST /api/confessions` - Submit a confession (`{ "text": "...", "author": "..." }`)
  - `GET /api/confessions` - Retrieve all confessions

---

## 📋 Documentation
- [Pre-Refactor Audit (`AUDIT.md`)](./AUDIT.md)
- [Refactoring Decision Log (`CHANGES.md`)](./CHANGES.md)
