@@ -0,0 +1,60 @@
// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run with: mongosh crud.js
// Or interactively in mongosh: use studentDB

// Select studentDB (equivalent to `use studentDB` in interactive mongosh)
db = db.getSiblingDB("studentDB");

// 1. Insert five student documents using insertMany()
const insertResult = db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
]);
print(
  "After insertMany(): " +
    Object.keys(insertResult.insertedIds).length +
    " documents inserted."
);
printjson(insertResult);

// 2. Display all student records
print("\nAll students:");
printjson(db.students.find().toArray());

// 3. Query students older than 20 using $gt
print("\nQuery: db.students.find({ age: { $gt: 20 } })");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 4. Select one student using a unique roll number
print("\nSelected student (CSE102):");
printjson(db.students.findOne({ rollNo: "CSE102" }));

// 5. Update CSE102's age to 22 using updateOne() and $set
const updateResult = db.students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
);
print("\nAfter updateOne():");
printjson(updateResult);

// 6. Verify the updated document
print("\nUpdated document:");
printjson(db.students.findOne({ rollNo: "CSE102" }));

// 7. Select another student (CSE104) before deleting
print("\nStudent to delete (CSE104):");
printjson(db.students.findOne({ rollNo: "CSE104" }));

// 8. Delete CSE104 using deleteOne()
const deleteResult = db.students.deleteOne({ rollNo: "CSE104" });
print("\nAfter deleteOne():");
printjson(deleteResult);

// 9. Display remaining student records
print("\nRemaining students:");
const remainingStudents = db.students.find().toArray();
printjson(remainingStudents);
print("Total documents in collection: " + remainingStudents.length);
