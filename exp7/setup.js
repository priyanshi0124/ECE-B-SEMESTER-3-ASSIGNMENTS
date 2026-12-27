@@ -0,0 +1,38 @@
// Experiment 7: MongoDB Database and Collection Setup
// Run with: mongosh setup.js
// Interactive mongosh equivalent for switching database: use studentDB

// 1. Switch to the studentDB database
db = db.getSiblingDB("studentDB");
print("switched to db " + db.getName());

// 2. Create the "students" collection (skip if it already exists)
if (!db.getCollectionNames().includes("students")) {
  const createResult = db.createCollection("students");
  printjson(createResult);
} else {
  print('Collection "students" already exists.');
}

// 3. Insert one sample student document so the database is persisted and visible
const insertResult = db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE",
});
print("\nInserted sample document:");
printjson(insertResult);

// 4. Display available databases (interactive equivalent: show dbs)
print("\nAvailable databases:");
const dbList = db.adminCommand({ listDatabases: 1 });
printjson(dbList.databases.map((item) => item.name));

// 5. Display collections in studentDB (interactive equivalent: show collections)
print("\nCollections in studentDB:");
printjson(db.getCollectionNames());

// 6. Display all documents in the students collection
print("\nDocuments in students collection:");
printjson(db.students.find().toArray());
