
@@ -0,0 +1,162 @@
# Experiment 12: Student Management System Using MERN, Docker and Render

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO5 | **Knowledge Level:** K6
- **Manual Reference:** Pages 30–31

## Problem Statement
Create a Student Management System using React, Express, and MongoDB, then containerize and deploy the application on Render.

## Folder Structure
```text
exp-12/
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── services/
│   │   │   └── studentService.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── index.html
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── docker-compose.yml
├── render.yaml
└── README.md
```

## API Endpoints

| Method | Endpoint | Description | Success Status |
| --- | --- | --- | --- |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) | `200 OK` |
| `GET` | `/api/students` | List all students (newest first) | `200 OK` |
| `POST` | `/api/students` | Add a new student | `201 Created` |
| `PUT` | `/api/students/:id` | Update an existing student (extension) | `200 OK` |
| `DELETE` | `/api/students/:id` | Delete a student (`{ "message": "Student deleted" }`) | `200 OK` |

### Sample Student Payload
```json
{
  "rollNo": "CSE301",
  "name": "Aditi",
  "age": 20,
  "branch": "CSE"
}
```

## Local Setup & Run

Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017` (or set a MongoDB Atlas URI in `backend/.env`).

### 1. Backend
```bash
cd exp-12/backend
cp .env.example .env
npm install
npm run dev
```
The API runs at `http://localhost:5000`. Use `npm start` for production mode.

### 2. Frontend (separate terminal)
```bash
cd exp-12/frontend
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

> **Note:** Vite embeds `VITE_*` variables into the client bundle during build. Never put database credentials or secrets in frontend `.env` files.

### Environment Variables

**Backend (`backend/.env`)**
- `PORT` — API server port (default: `5000`)
- `MONGODB_URI` — MongoDB connection string (e.g., `mongodb://127.0.0.1:27017/studentDB` or MongoDB Atlas URI)
- `CLIENT_ORIGIN` — Allowed frontend origin for CORS (default: `http://localhost:5173`)

**Frontend (`frontend/.env`)**
- `VITE_API_BASE_URL` — Backend API base URL (default: `http://localhost:5000`)

## Sample Output
```text
Student Management System
[ rollNo ] [ name ] [ age ] [ branch ] [Add Student]

Students
CSE301 — Aditi — 20 — CSE   [Edit] [Delete]
CSE302 — Rahul — 21 — IT    [Edit] [Delete]

Message: Student added
```

```text
GET    /health           -> 200 OK  { "status": "ok" }
GET    /api/students     -> 200 OK
POST   /api/students     -> 201 Created
PUT    /api/students/:id -> 200 OK
DELETE /api/students/:id -> 200 OK  { "message": "Student deleted" }
```

## Docker Setup

Run the full stack (`mongo`, `backend`, `frontend`) with Docker Compose:
```bash
cd exp-12
docker compose up --build
```
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health check: `http://localhost:5000/health`

Stop containers:
```bash
docker compose down
```

Build individual images:
```bash
docker build -t sms-backend ./backend
docker build --build-arg VITE_API_BASE_URL=http://localhost:5000 -t sms-frontend ./frontend
```

## Deploy on Render

1. Push the project to GitHub.
2. In Render, choose **New → Blueprint** and select your repository (uses `render.yaml`).
   - If you pushed only `exp-12/` as its own repo, update `rootDir` in `render.yaml` to `backend` and `frontend`.
3. Configure environment variables in the Render dashboard:
   - **Backend (`sms-backend`):**
     - `MONGODB_URI` = your MongoDB Atlas connection string
     - `CLIENT_ORIGIN` = your deployed frontend URL (e.g., `https://sms-frontend.onrender.com`)
     - `PORT` = `5000` (Render also provides `PORT` automatically)
   - **Frontend (`sms-frontend`):**
     - `VITE_API_BASE_URL` = your deployed backend URL (e.g., `https://sms-backend.onrender.com`)
4. Rebuild/redeploy the frontend after setting `VITE_API_BASE_URL`.
5. Open the deployed frontend URL, add a student, refresh the page, and confirm persistence in MongoDB Atlas.

## Verification Checklist
- [ ] Backend connects to MongoDB and serves `/health` + `/api/students`
- [ ] Frontend lists, adds, updates, and deletes students
- [ ] Data persists across page refresh
- [ ] Dockerfiles and `docker-compose.yml` build and run cleanly
- [ ] Deployed on Render with `MONGODB_URI`, `CLIENT_ORIGIN`, `PORT`, and `VITE_API_BASE_URL` configured
