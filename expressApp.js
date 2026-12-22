import express from "express";

const app = express();
const PORT = 5000;

// Initial employee records (Part A uses a JavaScript array, not MongoDB).
let employees = [
  {
    id: 1,
    name: "Anil Kumar",
    department: "HR",
    designation: "Manager",
    salary: 55000,
    leavesLeft: 12
  },
  {
    id: 2,
    name: "Pooja Sharma",
    department: "IT",
    designation: "Developer",
    salary: 60000,
    leavesLeft: 8
  },
  {
    id: 3,
    name: "Rahul Verma",
    department: "IT",
    designation: "Tester",
    salary: 45000,
    leavesLeft: 0
  }
];

// 1. Logging middleware: runs for every incoming request.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// 2. Parse incoming JSON request bodies.
app.use(express.json());

// Q1. HTML routes.
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Company Home</title></head>
      <body>
        <h1>Welcome to ABC Company</h1>
        <p>Welcome to the Company Employee Directory.</p>
      </body>
    </html>
  `);
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Contact Us</title></head>
      <body>
        <h1>ABC Company - Contact Details</h1>
        <p><strong>Office Address:</strong> 123, Business Park, New Delhi, India</p>
        <p><strong>Working Hours:</strong> Monday to Friday, 9:00 AM to 5:00 PM</p>
      </body>
    </html>
  `);
});

// Q2. Get all employees, optionally filtered by department.
app.get("/employees", (req, res) => {
  const { department } = req.query;

  if (department) {
    const filteredEmployees = employees.filter(
      employee =>
        employee.department.toLowerCase() === String(department).toLowerCase()
    );
    return res.status(200).json(filteredEmployees);
  }

  return res.status(200).json(employees);
});

// Q2. Get one employee using the route parameter :id.
app.get("/employees/:id", (req, res) => {
  const employeeId = Number(req.params.id);
  const employee = employees.find(item => item.id === employeeId);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  return res.status(200).json(employee);
});

// Q3. Add a new employee.
app.post("/employees", (req, res) => {
  const { id, name, department, designation, salary, leavesLeft } = req.body;

  if (
    id === undefined ||
    !name ||
    !department ||
    !designation ||
    salary === undefined ||
    leavesLeft === undefined
  ) {
    return res.status(400).json({ message: "All employee fields are required" });
  }

  if (
    typeof salary !== "number" ||
    !Number.isFinite(salary) ||
    salary <= 0
  ) {
    return res.status(400).json({ message: "Salary must be a positive number" });
  }

  if (!Number.isInteger(Number(id))) {
    return res.status(400).json({ message: "Employee id must be a number" });
  }

  const numericId = Number(id);
  const existingEmployee = employees.find(item => item.id === numericId);

  if (existingEmployee) {
    return res.status(409).json({ message: "Employee id already exists" });
  }

  const newEmployee = {
    id: numericId,
    name,
    department,
    designation,
    salary,
    leavesLeft
  };

  employees.push(newEmployee);

  return res.status(201).json({
    message: "Employee added successfully",
    employee: newEmployee
  });
});

// Q3. Update employee details. The id in the URL cannot be changed.
app.put("/employees/:id", (req, res) => {
  const employeeId = Number(req.params.id);
  const employeeIndex = employees.findIndex(item => item.id === employeeId);

  if (employeeIndex === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const { id, ...updatedFields } = req.body;
  employees[employeeIndex] = {
    ...employees[employeeIndex],
    ...updatedFields,
    id: employeeId
  };

  return res.status(200).json({
    message: "Employee updated successfully",
    employee: employees[employeeIndex]
  });
});

// Q3. Delete an employee.
app.delete("/employees/:id", (req, res) => {
  const employeeId = Number(req.params.id);
  const employeeIndex = employees.findIndex(item => item.id === employeeId);

  if (employeeIndex === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const deletedEmployee = employees.splice(employeeIndex, 1)[0];

  return res.status(200).json({
    message: "Employee deleted successfully",
    employee: deletedEmployee
  });
});

// Q4. Unknown routes: return JSON 404.
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Q4. Error-handling middleware must be after routes and unknown-route handler.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err.stack || err);
  return res.status(500).json({ message: "Internal server error" });
});

// Start the server.
app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
