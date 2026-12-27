@@ -0,0 +1,43 @@
const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

async function runFileCrud() {
  try {
    // Create file
    await fs.writeFile(filePath, "FSD Workshop-I", "utf-8");
    console.log("File created.");

    // Read original content
    const originalContent = await fs.readFile(filePath, "utf-8");
    console.log(`Original content:\n${originalContent}`);

    // Update (append) file
    await fs.appendFile(filePath, "\nLearning Node.js file system module.", "utf-8");

    // Read updated content
    const updatedContent = await fs.readFile(filePath, "utf-8");
    console.log(`Updated content:\n${updatedContent}`);

    // Delete file
    await fs.unlink(filePath);
    console.log("File deleted.");

    // Verify file is gone
    try {
      await fs.access(filePath);
      console.log("Verification: notes.txt still exists.");
    } catch (verifyError) {
      if (verifyError.code === "ENOENT") {
        console.log("Verification: notes.txt is no longer present after the program completes.");
      } else {
        throw verifyError;
      }
    }
  } catch (error) {
    console.error("File CRUD error:", error.message);
  }
}

runFileCrud();
