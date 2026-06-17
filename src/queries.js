// 1. Display all students
db.students.find();

// 2. Update Ravi's status to Completed using updateOne with $set
db.students.updateOne({ name: "Ravi" }, { $set: { status: "Completed" } });

// 3. Insert new student Deepak using insertOne
db.students.insertOne({ name: "Deepak", age: 22, course: "MERN Stack", status: "Enrolled" });

// 4. Delete student Meena using deleteOne
db.students.deleteOne({ name: "Meena" });

// 5. Find students with age greater than 21 using $gt
db.students.find({ age: { $gt: 21 } });

// 6. Find students with age less than 22 using $lt
db.students.find({ age: { $lt: 22 } });

// 7. Find students with course MERN Stack or Python using $in
db.students.find({ course: { $in: ["MERN Stack", "Python"] } });

// 8. Find students with age > 20 and course MERN Stack using $and
db.students.find({ $and: [{ age: { $gt: 20 } }, { course: "MERN Stack" }] });

// 9. Find students with course Java or Python using $or
db.students.find({ $or: [{ course: "Java" }, { course: "Python" }] });

// 10. Find students where status field exists using $exists
db.students.find({ status: { $exists: true } });