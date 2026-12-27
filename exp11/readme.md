@@ -0,0 +1,124 @@
# Experiment 11: Dockerizing a Node.js and MongoDB Application (Value Added)

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO5 | **Knowledge Level:** K6
- **Manual Reference:** Pages 28–29

## Problem Statement
Write a `Dockerfile` for a Node.js application, build an image, and run the container locally. Connect the application to MongoDB using runtime environment variables.

> **Note:** Docker CLI is not installed on this Mac yet, so building and running containers requires installing and starting **Docker Desktop** first.

## Project Structure
- `server.js` — Express entry point, MongoDB connection, and `GET /` health check
- `models/Student.js` — Mongoose `Student` schema and model
- `routes/studentRoutes.js` — CRUD routes mounted at `/students`
- `package.json` & `package-lock.json` — ES modules (`"type": "module"`), `"start": "node server.js"`, dependencies (`express`, `mongoose`, `dotenv`)
- `Dockerfile` — Builds the production Node.js image (`node:22-alpine`, `npm ci --omit=dev`, `EXPOSE 3000`, `CMD ["npm", "start"]`)
- `.dockerignore` — Excludes `node_modules`, `.env`, `.env.*` (keeps `.env.example`), `.git`, `*.log`, `.DS_Store`, `README.md`
- `docker-compose.yml` — Optional helper to run `mongo:7` + `student-api` together with a named volume `mongo-data`
- `.env.example` — Sample environment variables (`PORT`, `MONGODB_URI`)
- `.gitignore` — Keeps `node_modules/` and `.env` out of Git

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Returns `Student API is running` |
| `POST` | `/students` | Create a new student |
| `GET` | `/students` | Fetch all students |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |

## Running Locally (Without Docker)
1. Ensure MongoDB is running locally on `127.0.0.1:27017`.
2. Copy `.env.example` to `.env` if needed:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies and start the server:
   ```bash
   npm ci
   npm start
   ```

## Docker Commands
Run all commands from inside the `exp-11/` directory after starting Docker Desktop.

### 1. Build the Image
```bash
docker build -t fsd-student-api .
```

### 2. Run the Container (Passing Env Vars at Runtime)
Never bake a real database URI or credentials into `Dockerfile` — pass `MONGODB_URI` and `PORT` using `-e`.

If MongoDB is running on your host machine:
```bash
docker run --name student-api -p 3000:3000 \
  -e PORT=3000 \
  -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" \
  fsd-student-api
```
*(Add `-d` to run in detached/background mode.)*

### 3. Check Running Containers & Logs
```bash
docker ps
docker logs student-api
```

### 4. Test the API
Open `http://localhost:3000/` in a browser or test with `curl`/Postman:
```bash
curl http://localhost:3000/
```
Expected response:
```text
Student API is running
```

### 5. Stop and Remove the Container
```bash
docker stop student-api
docker rm student-api
```

## Optional: Run API + MongoDB with Docker Compose
```bash
docker compose up --build
```
To run in detached mode:
```bash
docker compose up --build -d
```
To stop and remove containers (data stays in the `mongo-data` volume):
```bash
docker compose down
```

## Sample Output
```text
$ docker build -t fsd-student-api .
...
Successfully built <image-id>
Successfully tagged fsd-student-api:latest

$ docker run --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
MongoDB connected
API running on port 3000

$ docker ps
CONTAINER ID   IMAGE             STATUS          PORTS
<container>    fsd-student-api   Up ...          0.0.0.0:3000->3000/tcp
```
Browser (`http://localhost:3000/`):
```text
Student API is running
```

## Verification Checklist
- [ ] `docker build -t fsd-student-api .` succeeds
- [ ] Container runs with `-p 3000:3000` and runtime env vars (no secrets baked into Dockerfile)
- [ ] `docker ps` shows running container and `docker logs student-api` shows `MongoDB connected` and `API running on port 3000`
- [ ] `http://localhost:3000/` returns `Student API is running`
- [ ] Container stopped and removed after testing (`docker stop student-api && docker rm student-api`)
