@@ -0,0 +1,61 @@
# Experiment 3: Creating a Basic HTTP Server Using Node.js

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO3 | **Knowledge Level:** K3
- **Manual Reference:** Page 14

## Problem Statement
Create a basic HTTP server using `http.createServer()`, respond with `"Hello World"`, and return appropriate response headers and status code.

## Files
- `package.json` — CommonJS package config (`"main": "server.js"`, `"start": "node server.js"`, no external dependencies)
- `server.js` — Basic Node.js HTTP server using built-in `http` module on port `3000`
- `.gitignore` — Standard ignore rules

## How to Run
No external packages need to be installed; `server.js` uses only the built-in `http` module.

```bash
cd exp-3
node server.js
```
You can also run:
```bash
npm start
```

Open `http://localhost:3000` in a browser or API client (e.g., Postman), or test from another terminal:
```bash
curl -i http://localhost:3000
```

Stop the server with `Ctrl+C`.

## Sample Output

**Terminal:**
```text
Server running at http://localhost:3000
```

**Browser / Postman / `curl -i`:**
```text
Response body: Hello World
Status: 200 OK
Content-Type: text/plain; charset=utf-8
X-Workshop: FSD-Workshop-I
```

## Verification Checklist
- [ ] Server listens on `http://localhost:3000`
- [ ] Returns status `200 OK`
- [ ] Sets `Content-Type: text/plain; charset=utf-8` and custom `X-Workshop: FSD-Workshop-I` header
- [ ] Returns body `Hello World`
- [ ] Verified in browser / Postman with screenshots

## Push to GitHub
```bash
git add exp-3
git commit -m "Add Experiment 3: Basic Node.js HTTP server"
git push
```
