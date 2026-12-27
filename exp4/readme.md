@@ -0,0 +1,89 @@
# Experiment 4: Building a Basic GraphQL API

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO3 | **Knowledge Level:** K3
- **Manual Reference:** Pages 15–16

## Problem Statement
Set up a basic GraphQL API using GraphQL with Express integration (for example, `express-graphql` where compatible).

## Files
- `package.json` — ES module package config (`"type": "module"`, `"main": "server.js"`, `"start": "node server.js"`)
- `server.js` — Express + GraphQL server exposing `/graphql` with GraphiQL enabled on port `4000`
- `.gitignore` — Standard ignore rules

## Setup & Install
```bash
cd exp-4
npm install express@4 graphql express-graphql
```

> **Note:** `express-graphql@0.12.0` has a peer dependency range for `graphql` (`^14.7.0 || ^15.3.0`). If `npm install` reports an `ERESOLVE` peer dependency error, run:
> ```bash
> npm install express@4 graphql@15 express-graphql
> ```
> (or use `--legacy-peer-deps`).

## How to Run
```bash
node server.js
```
You can also run:
```bash
npm start
```

Open `http://localhost:4000/graphql` in a browser to use the GraphiQL interface, and stop the server with `Ctrl+C`.

## Sample Output

**Terminal:**
```text
GraphQL server running at http://localhost:4000/graphql
```

**Query 1 — All students:**
```graphql
query {
  students { id name age branch }
}
```
Response:
```json
{
  "data": {
    "students": [
      { "id": "1", "name": "Aarav", "age": 20, "branch": "CSE" },
      { "id": "2", "name": "Diya", "age": 21, "branch": "IT" }
    ]
  }
}
```

**Query 2 — Single student by ID:**
```graphql
query {
  student(id: "1") { name branch }
}
```
Response:
```json
{
  "data": {
    "student": { "name": "Aarav", "branch": "CSE" }
  }
}
```

## Verification Checklist
- [ ] Server runs on `http://localhost:4000/graphql` with GraphiQL enabled
- [ ] `students` query returns all sample student records with requested fields
- [ ] `student(id: "1")` query returns matching student
- [ ] Verified in GraphiQL / Postman with screenshots

## Push to GitHub
```bash
git add exp-4
git commit -m "Add Experiment 4: Basic GraphQL API with Express"
git push
```
