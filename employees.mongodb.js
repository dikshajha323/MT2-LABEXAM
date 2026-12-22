// Run this file in mongosh, not with "node employees.mongodb.js".
// Run the setup section only once. If you rerun it, the same IDs may be inserted again.

// Select/create the database.
use companyDB

// SETUP: insert the six starter employees once.
db.employees.insertMany([
  { id: 1, name: "Anil Kumar", department: "HR", designation: "Manager", salary: 55000, leavesLeft: 12 },
  { id: 2, name: "Pooja Sharma", department: "IT", designation: "Developer", salary: 60000, leavesLeft: 8 },
  { id: 3, name: "Rahul Verma", department: "IT", designation: "Tester", salary: 45000, leavesLeft: 0 },
  { id: 4, name: "Sneha Nair", department: "Finance", designation: "Accountant", salary: 48000, leavesLeft: 5 },
  { id: 5, name: "Karan Malhotra", department: "HR", designation: "Executive", salary: 35000, leavesLeft: 10 },
  { id: 6, name: "Divya Reddy", department: "Finance", designation: "Analyst", salary: 52000, leavesLeft: 0 }
]);

// Q5. New joining: insert Meera, then display all IT employees.
db.employees.insertOne({
  id: 7,
  name: "Meera Joshi",
  department: "IT",
  designation: "Developer",
  salary: 58000,
  leavesLeft: 15
});

db.employees.find({ department: "IT" });

// Q6. Salary search: inclusive range 45000 to 55000; show only name and salary.
db.employees.find(
  { salary: { $gte: 45000, $lte: 55000 } },
  { _id: 0, name: 1, salary: 1 }
);

// Q7. HR and Finance employees with at least one leave, salary high to low.
db.employees.find({
  department: { $in: ["HR", "Finance"] },
  leavesLeft: { $gte: 1 }
}).sort({ salary: -1 });

// Q8. Increase salary of every IT employee by 4000.
db.employees.updateMany(
  { department: "IT" },
  { $inc: { salary: 4000 } }
);

// Add "team-lead" to employee 2 without duplicates.
// $addToSet creates the skills array if it does not exist and avoids duplicate values.
db.employees.updateOne(
  { id: 2 },
  { $addToSet: { skills: "team-lead" } }
);

// Q9. One ordered bulkWrite call: operations execute in the listed order.
db.employees.bulkWrite(
  [
    {
      insertOne: {
        document: {
          id: 8,
          name: "Aarav Mehta",
          department: "Operations",
          designation: "Coordinator",
          salary: 42000,
          leavesLeft: 9
        }
      }
    },
    {
      updateOne: {
        filter: { id: 1 },
        update: { $inc: { leavesLeft: -2 } }
      }
    },
    {
      updateOne: {
        filter: { id: 25 },
        update: { $set: { salary: 40000 } },
        upsert: true
      }
    },
    {
      deleteMany: {
        filter: { leavesLeft: 0 }
      }
    }
  ],
  { ordered: true }
);

// Optional final check: display all remaining documents.
db.employees.find();
