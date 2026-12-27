@@ -0,0 +1,122 @@
# Experiment 9: Developing a REST API Using Express and MongoDB

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO5 | **Knowledge Level:** K6
- **Manual Reference:** Pages 25–26

## Problem Statement
Create a REST API using Express and MongoDB with `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`.

## Files
- `package.json` — ES module project (`"type": "module"`) with `express`, `mongoose`, and `dotenv`
- `package-lock.json` — locked dependency versions
- `server.js` — Express app, Mongoose `Student` schema/model, CRUD routes, and DB-first startup
- `.env.example` — sample environment variables (copy to `.env`; never commit real `.env`)
- `.gitignore` — ignores `node_modules/` and `.env`

## Setup & Run
1. Install dependencies:
   ```bash
   cd exp-9
   npm install
   ```
2. Create a local `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Default values in `.env.example`:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
   ```
3. Ensure MongoDB is running locally (or set a valid Atlas URI in `.env`).
4. Start the server:
   ```bash
   npm start
   ```
   Expected terminal output:
   ```text
   MongoDB connected
   API running on port 3000
   ```

## API Endpoints
| Method | Endpoint | Description | Success Status | Error Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | Basic health check (`Student API is running`) | `200 OK` | — |
| `POST` | `/students` | Create a new student | `201 Created` | `400 Bad Request` (validation / duplicate `rollNo`) |
| `GET` | `/students` | Fetch all students | `200 OK` | `500 Internal Server Error` |
| `PUT` | `/students/:id` | Update a student by ID (validated) | `200 OK` | `400 Bad Request` (invalid ID / validation / duplicate), `404 Not Found` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200 OK` | `400 Bad Request` (invalid ID), `404 Not Found` |

## Testing with Postman or `curl`

### 1. Create a student (`POST /students`)
Postman: **POST** `http://localhost:3000/students` with **Body → raw → JSON**:
```json
{
  "rollNo": "CSE201",
  "name": "Anaya",
  "age": 20,
  "branch": "CSE"
}
```
```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}'
```
Sample response (`201 Created`, illustrative `_id` and timestamps):
```json
{
  "_id": "66a100000000000000000001",
  "rollNo": "CSE201",
  "name": "Anaya",
  "age": 20,
  "branch": "CSE",
  "createdAt": "2026-12-23T10:00:00.000Z",
  "updatedAt": "2026-12-23T10:00:00.000Z",
  "__v": 0
}
```

### 2. Get all students (`GET /students`)
```bash
curl http://localhost:3000/students
```
Returns `200 OK` with a JSON array of student documents.

### 3. Update a student (`PUT /students/:id`)
Replace `<id>` with the `_id` returned by `POST /students`.
```bash
curl -X PUT http://localhost:3000/students/<id> \
  -H "Content-Type: application/json" \
  -d '{"age":21}'
```
Returns `200 OK` with the updated student document.

### 4. Delete a student (`DELETE /students/:id`)
```bash
curl -X DELETE http://localhost:3000/students/<id>
```
Returns `200 OK`:
```json
{
  "message": "Student deleted"
}
```

## Verification Checklist
- [ ] Connects to MongoDB via `MONGODB_URI` before starting the server
- [ ] `POST /students` → `201 Created`
- [ ] `GET /students` → `200 OK`
- [ ] `PUT /students/:id` → `200 OK` (with schema validation)
- [ ] `DELETE /students/:id` → `200 OK`
- [ ] Proper `400` / `404` error handling verified in Postman

## Push to GitHub
```bash
git add exp-9
git commit -m "Add Experiment 9: Express and MongoDB Student REST API"
git push
```
