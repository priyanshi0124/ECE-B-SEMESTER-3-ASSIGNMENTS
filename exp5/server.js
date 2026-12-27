@@ -0,0 +1,135 @@
const http = require("http");

const PORT = 3000;

// In-memory student records
let students = [{ id: 1, name: "Aarav", age: 20 }];

// Helper to send JSON responses
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

// Helper to read and parse JSON request body
function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      if (!body.trim()) {
        reject(new Error("Request body is empty"));
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON format"));
      }
    });

    req.on("error", (err) => reject(err));
  });
}

// Validate student payload
function validateStudent(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Request body must be a JSON object";
  }

  if (typeof data.name !== "string" || data.name.trim() === "") {
    return "Name must be a non-empty string";
  }

  if (typeof data.age !== "number" || !Number.isFinite(data.age) || data.age <= 0) {
    return "Age must be a positive number";
  }

  return null;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;
  const method = req.method;

  // GET /students
  if (method === "GET" && pathname === "/students") {
    return sendJson(res, 200, students);
  }

  // POST /students
  if (method === "POST" && pathname === "/students") {
    try {
      const body = await readRequestBody(req);
      const error = validateStudent(body);
      if (error) {
        return sendJson(res, 400, { error });
      }

      const newStudent = {
        id: Date.now(),
        name: body.name.trim(),
        age: body.age,
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // Match /students/:id for PUT and DELETE
  const match = pathname.match(/^\/students\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const index = students.findIndex((s) => s.id === id);

    // PUT /students/:id
    if (method === "PUT") {
      try {
        const body = await readRequestBody(req);
        const error = validateStudent(body);
        if (error) {
          return sendJson(res, 400, { error });
        }

        if (index === -1) {
          return sendJson(res, 404, { error: "Student not found" });
        }

        students[index] = {
          id,
          name: body.name.trim(),
          age: body.age,
        };
        return sendJson(res, 200, students[index]);
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }
    }

    // DELETE /students/:id
    if (method === "DELETE") {
      if (index === -1) {
        return sendJson(res, 404, { error: "Student not found" });
      }

      students.splice(index, 1);
      return sendJson(res, 200, { message: "Student deleted" });
    }
  }

  // Unknown route
  return sendJson(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
