@@ -0,0 +1,101 @@
# Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO3 | **Knowledge Level:** K3
- **Manual Reference:** Pages 17–18

## Problem Statement
Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests in Node.js using the built-in `http` module with in-memory student records.

## Files
- `package.json` — CommonJS package config (`"main": "server.js"`, `"start": "node server.js"`, no external dependencies)
- `server.js` — HTTP server using Node.js built-in `http` module with in-memory CRUD routes

## How to Run
```bash
cd exp-5
npm start
# or
node server.js
```
The server starts on `http://localhost:3000`.

> **Note:** Student records are stored in memory (`let students = [...]`), so any changes are lost when the server stops.

## API Endpoints
| Method | Route | Description | Success Status |
| --- | --- | --- | --- |
| `GET` | `/students` | Get all student records | `200 OK` |
| `POST` | `/students` | Add a new student (`name`, `age`) | `201 Created` |
| `PUT` | `/students/:id` | Update a student by numeric ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by numeric ID | `200 OK` |

Invalid JSON or invalid fields return `400 Bad Request`. Missing student IDs or unrecognized routes return `404 Not Found`.

## Testing Examples

### Using Postman
For `POST` and `PUT`, select **Body → raw → JSON**.

- **GET** `http://localhost:3000/students`
- **POST** `http://localhost:3000/students`
  ```json
  { "name": "Diya", "age": 21 }
  ```
- **PUT** `http://localhost:3000/students/{id}` (replace `{id}` with the ID returned by `POST`)
  ```json
  { "name": "Diya Sharma", "age": 22 }
  ```
- **DELETE** `http://localhost:3000/students/{id}`

### Using `curl`
```bash
# 1. GET all students
curl -i http://localhost:3000/students

# 2. POST a new student
curl -i -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Diya","age":21}'

# 3. PUT update student (replace <ID> with the id returned by POST)
curl -i -X PUT http://localhost:3000/students/<ID> \
  -H "Content-Type: application/json" \
  -d '{"name":"Diya Sharma","age":22}'

# 4. DELETE student (replace <ID> with the id returned by POST)
curl -i -X DELETE http://localhost:3000/students/<ID>

# 5. Unrecognized route (404)
curl -i http://localhost:3000/unknown
```

### Sample Output
```text
GET /students -> 200 OK
[{"id":1,"name":"Aarav","age":20}]

POST /students -> 201 Created
{"id":1760000000000,"name":"Diya","age":21}

PUT /students/1760000000000 -> 200 OK
{"id":1760000000000,"name":"Diya Sharma","age":22}

DELETE /students/1760000000000 -> 200 OK
{"message":"Student deleted"}
```

## Verification Checklist
- [ ] `GET /students` → `200 OK`
- [ ] `POST /students` → `201 Created` (validates JSON body)
- [ ] `PUT /students/:id` → `200 OK` (or `404` / `400`)
- [ ] `DELETE /students/:id` → `200 OK` (or `404`)
- [ ] Unrecognized routes return `404`
- [ ] Tested in Postman with screenshots

## Push to GitHub
```bash
git add exp-5
git commit -m "Add Experiment 5: Node.js HTTP CRUD routing"
git push
```
