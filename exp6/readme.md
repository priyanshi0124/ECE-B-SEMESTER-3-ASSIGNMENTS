@@ -0,0 +1,53 @@
# Experiment 6: Express Server Serving Multiple HTML Pages

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO3 | **Knowledge Level:** K3
- **Manual Reference:** Pages 19–20

## Problem Statement
Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the `fs` module.

## Files
- `package.json` (`"type": "module"`, `"main": "server.js"`, `express`)
- `package-lock.json`
- `server.js`
- `public/index.html`
- `public/about.html`
- `public/contact.html`

## Setup & Run
```bash
cd exp-6
npm install
npm start
```
You can also run it directly with:
```bash
node server.js
```

## Sample Output
Terminal:
```text
Open http://localhost:3000
```

Browser results:
- `http://localhost:3000/` → `Home Page` (`200 OK`)
- `http://localhost:3000/about` → `About Page` (`200 OK`)
- `http://localhost:3000/contact` → `Contact Page` (`200 OK`)
- `http://localhost:3000/services` → `Page not found` (`404 Not Found`)

## Verification Checklist
- [ ] `GET /` serves `public/index.html`
- [ ] `GET /about` serves `public/about.html`
- [ ] `GET /contact` serves `public/contact.html`
- [ ] Unknown route returns `404` (`Page not found`)
- [ ] File read errors handled with `500`

## Push to GitHub
```bash
git add exp-6
git commit -m "Add Experiment 6: Express server serving HTML pages"
git push
```
