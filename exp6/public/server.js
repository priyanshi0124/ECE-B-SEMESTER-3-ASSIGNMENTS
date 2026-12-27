@@ -0,0 +1,45 @@
import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

// Recreate __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");

// Helper to read and send an HTML file from public/
async function sendHtmlPage(fileName, res) {
  try {
    const filePath = path.join(publicDir, fileName);
    const html = await readFile(filePath, "utf-8");
    res.status(200).set("Content-Type", "text/html; charset=utf-8").send(html);
  } catch (error) {
    console.error(`Error reading ${fileName}:`, error.message);
    res.status(500).set("Content-Type", "text/plain; charset=utf-8").send("Internal Server Error");
  }
}

app.get("/", (req, res) => {
  sendHtmlPage("index.html", res);
});

app.get("/about", (req, res) => {
  sendHtmlPage("about.html", res);
});

app.get("/contact", (req, res) => {
  sendHtmlPage("contact.html", res);
});

// Fallback handler for unknown routes
app.use((req, res) => {
  res.status(404).set("Content-Type", "text/plain; charset=utf-8").send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT}`);
});
