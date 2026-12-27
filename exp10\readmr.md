@@ -0,0 +1,156 @@
# Experiment 10: Student REST API — Version Control and GitHub Submission

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO5 | **Knowledge Level:** K6
- **Manual Reference:** Page 27
- **Repository:** https://github.com/pavitra6852/fsd-workshop-I-Ex

## Overview
A modular Node.js, Express, and MongoDB (Mongoose) REST API for managing student records (`rollNo`, `name`, `age`, `branch`), organized into clean folders (`models/`, `routes/`) and prepared for safe version control and GitHub submission without exposing environment secrets or `node_modules/`.

## Features
- Full CRUD operations for students (`POST`, `GET`, `PUT`, `DELETE`)
- Modular Express structure using `express.Router()` and a separate Mongoose model
- Schema validation (required fields, unique `rollNo`, minimum `age`, automatic `timestamps`)
- Clean error handling for invalid ObjectIds, duplicate `rollNo`, missing records, and validation errors
- Environment variable support via `dotenv` with `.env.example` template
- Git-ready `.gitignore` that prevents `.env` and `node_modules/` from being committed

## Technology Stack
- **Runtime:** Node.js (ES Modules)
- **Backend Framework:** Express (`express`)
- **Database & ODM:** MongoDB + Mongoose (`mongoose`)
- **Environment Config:** `dotenv`
- **Version Control:** Git & GitHub

## Prerequisites
- [Node.js](https://nodejs.org/) (v18 or later recommended) and `npm`
- [MongoDB](https://www.mongodb.com/) running locally on `127.0.0.1:27017` (or a MongoDB Atlas URI)
- [Git](https://git-scm.com/)
- Postman or `curl` for testing endpoints

## Folder Structure
```text
exp-10/
├── models/
│   └── Student.js        # Mongoose schema and Student model
├── routes/
│   └── studentRoutes.js  # Express router for /students CRUD endpoints
├── .env.example          # Sample environment variables (safe to commit)
├── .gitignore            # Excludes node_modules/, .env, logs, etc.
├── package.json          # Project metadata, scripts, and dependencies
├── package-lock.json     # Locked dependency versions
├── README.md             # Project documentation
└── server.js             # Entry point (Express app + MongoDB connection)
```

## Installation
1. Navigate to the `exp-10` directory:
   ```bash
   cd exp-10
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Setup
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Update `.env` with your local or cloud MongoDB connection string:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
   ```

> **Security note:** Never commit `.env` or any real credentials to GitHub. `.gitignore` excludes `.env` and `.env.*` while keeping `.env.example` tracked. If a secret is ever accidentally committed, remove it, rotate/revoke the credential immediately, and clean Git history — deleting the file in a later commit does not erase it from history.

## Run Command
```bash
npm start
```

Expected terminal output:
```text
Connected to MongoDB
Server running at http://localhost:3000
```

## API Endpoints

| Method | Endpoint        | Description               | Request Body (JSON)                                             | Status Codes      |
|--------|-----------------|---------------------------|-----------------------------------------------------------------|-------------------|
| GET    | `/`             | Health check              | —                                                               | `200`             |
| POST   | `/students`     | Create a new student      | `{ "rollNo", "name", "age", "branch" }`                         | `201`, `400`, `500` |
| GET    | `/students`     | Get all students          | —                                                               | `200`, `500`      |
| PUT    | `/students/:id` | Update a student by ID    | Any subset of `{ "rollNo", "name", "age", "branch" }`           | `200`, `400`, `404`, `500` |
| DELETE | `/students/:id` | Delete a student by ID    | —                                                               | `200`, `400`, `404`, `500` |

## Testing Instructions

### Using `curl`
1. **Health check**
   ```bash
   curl http://localhost:3000/
   ```
   Expected response:
   ```text
   Student API is running
   ```

2. **Create a student**
   ```bash
   curl -X POST http://localhost:3000/students \
     -H "Content-Type: application/json" \
     -d '{"rollNo":"ECE2026001","name":"Aarav Sharma","age":19,"branch":"ECE"}'
   ```

3. **Get all students**
   ```bash
   curl http://localhost:3000/students
   ```

4. **Update a student** (replace `<ID>` with the `_id` returned by `POST` or `GET`)
   ```bash
   curl -X PUT http://localhost:3000/students/<ID> \
     -H "Content-Type: application/json" \
     -d '{"age":20,"branch":"ECE"}'
   ```

5. **Delete a student**
   ```bash
   curl -X DELETE http://localhost:3000/students/<ID>
   ```
   Expected response:
   ```json
   { "message": "Student deleted" }
   ```

### Using Postman
1. Set base URL to `http://localhost:3000`.
2. For `POST /students` and `PUT /students/:id`, choose **Body → raw → JSON** and send the student JSON object above.
3. For `GET /`, `GET /students`, and `DELETE /students/:id`, select the corresponding HTTP method and click **Send**.

## Git Workflow Commands
Since `exp-10/` is a subfolder of the repository [`https://github.com/pavitra6852/fsd-workshop-I-Ex`](https://github.com/pavitra6852/fsd-workshop-I-Ex), run these commands from the **repository root** (do **not** run `git init` inside `exp-10/`):

```bash
# 1. Check repository status (confirm .env and node_modules/ are NOT listed)
git status

# 2. Stage Experiment 10 files
git add exp-10

# 3. Commit changes
git commit -m "Add Experiment 10: modular Student REST API and GitHub docs"

# 4. Push to GitHub
git push origin main
```

### Verification on GitHub
Open `https://github.com/pavitra6852/fsd-workshop-I-Ex` and verify inside `exp-10/`:
- Visible: `README.md`, `.gitignore`, `.env.example`, `package.json`, `package-lock.json`, `server.js`, `models/Student.js`, `routes/studentRoutes.js`
- **NOT** uploaded: `.env` and `node_modules
