# MT2-LABEXAM — Company Employee Directory Application

This project implements **MT2 Lab Examination, Set F**.

## Requirements
- Node.js and npm
- Postman (or another API client)
- MongoDB Community Server with `mongosh`, or MongoDB Compass
- Git (for the GitHub submission)

## Part A — Express API

### Install and run
```bash
npm install
npm start
```
The server runs at `http://localhost:5000`.

### Browser routes
- `GET /` — company welcome page
- `GET /contact` — company contact information

### API endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | `/employees` | Get all employees |
| GET | `/employees?department=IT` | Filter by department |
| GET | `/employees/1` | Get employee with ID 1 |
| POST | `/employees` | Add an employee |
| PUT | `/employees/1` | Update employee 1 |
| DELETE | `/employees/1` | Delete employee 1 |

### Sample POST body
Choose **Body → raw → JSON** in Postman:
```json
{
  "id": 4,
  "name": "Arjun Bose",
  "department": "IT",
  "designation": "Developer",
  "salary": 58000,
  "leavesLeft": 14
}
```

### Sample PUT body
```json
{
  "department": "HR",
  "designation": "Senior Developer",
  "salary": 62000,
  "leavesLeft": 16
}
```
The employee ID is taken from the URL and is not changed.

## Part B — MongoDB

Open `mongosh`, then run the commands in `employees.mongodb.js` in order. Run the starter `insertMany()` setup only once. The file is written in mongosh syntax (`use companyDB`), so it is not run with Node.js.

If using MongoDB Compass:
1. Connect to your local MongoDB deployment.
2. Open the `companyDB` database (it will be created when the setup is run).
3. Open the `employees` collection.
4. Use the embedded mongosh shell if available, or run each query in the appropriate query/update interface.

## Screenshots to capture
Save screenshots in the `screenshots/` folder:
1. Server running in terminal
2. `/` welcome page
3. `/contact` page
4. Postman GET all employees
5. Postman GET by department
6. Postman GET by ID
7. Postman POST success
8. Postman PUT success
9. Postman DELETE success
10. One error response (for example, missing employee or invalid JSON)
11. Output of each MongoDB question Q5–Q9

## GitHub submission
Create an empty GitHub repository named `MT2-LABEXAM`, then replace `<username>` below with your GitHub username.

```bash
git init
git add .gitignore package.json package-lock.json
git commit -m "Initial project setup"

git add expressApp.js
git commit -m "Add Express employee directory API"

git add employees.mongodb.js
git commit -m "Add MongoDB queries"

git add README.md screenshots
git commit -m "Add documentation and screenshots"

git branch -M main
git remote add origin https://github.com/<username>/MT2-LABEXAM.git
git push -u origin main
```

If Git says `remote origin already exists`, use:
```bash
git remote set-url origin https://github.com/<username>/MT2-LABEXAM.git
```
