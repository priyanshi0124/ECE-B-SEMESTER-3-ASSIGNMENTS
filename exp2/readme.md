@@ -0,0 +1,66 @@
# Experiment 2: File and Directory CRUD Operations Using the Node.js `fs` Module

- **Course:** FSD Workshop-I (`25VA351`) — B.Tech ECE, Sem III (2026–27)
- **Course Outcome:** CO2 | **Knowledge Level:** K3
- **Manual Reference:** Pages 12–13

## Problem Statement
Perform create, read, update, and delete operations on files (and directories) using the Node.js `fs` module with asynchronous promise-based methods and `try/catch` error handling.

## Project Structure
- `package.json` — CommonJS package config (`"main": "file-crud.js"`, no external dependencies)
- `file-crud.js` — Creates, reads, appends, deletes, and verifies removal of `notes.txt` using `fs/promises`
- `dir-crud.js` — Creates, reads, renames, and removes a temporary directory (`demo-folder` → `renamed-folder`) using `fs/promises`
- `.gitignore` — Standard ignore rules

## Setup & Run
No external packages need to be installed; both scripts use Node.js built-in modules (`fs/promises` and `path`).

```bash
cd exp-2

# Run file CRUD demo (either command)
node file-crud.js
npm start

# Run directory CRUD demo
node dir-crud.js
```

> **Note:** `notes.txt` is created and deleted during execution. To inspect it manually, temporarily comment out the `await fs.unlink(filePath);` line in `file-crud.js`.

## Sample Output

### `node file-crud.js` / `npm start`
```text
File created.
Original content:
FSD Workshop-I
Updated content:
FSD Workshop-I
Learning Node.js file system module.
File deleted.
Verification: notes.txt is no longer present after the program completes.
```

### `node dir-crud.js`
```text
Directory created: demo-folder
Directory contents: [ 'sample.txt' ]
Directory renamed to: renamed-folder
Directory removed: renamed-folder
```

## Verification Checklist
- [ ] Creates `notes.txt` using `writeFile()`
- [ ] Reads initial content using `readFile()`
- [ ] Appends content using `appendFile()` and reads updated content
- [ ] Deletes `notes.txt` using `unlink()` and confirms removal
- [ ] Run with `node file-crud.js` and capture screenshot

## Push to GitHub
```bash
git add exp-2
git commit -m "Add Experiment 2: Node.js fs CRUD operations"
git push
```
