
# EMS Pro | Employee Management System

A RESTful Employee Management System developed using Node.js, Express.js, MongoDB, Mongoose and Zod.

EMS Pro is a backend application that helps manage employee records through REST APIs. It supports employee registration, retrieving employee information, updating employee details and deleting employee records.

---

## 🚀 Project Overview

The main purpose of this project is to develop a structured backend system that performs employee management operations efficiently using RESTful APIs and MongoDB.

## ✨ Features

- Employee Registration
- Get All Employees
- Get Employee by ID
- Update Employee Details
- Delete Employee
- MongoDB Database Integration
- Mongoose Schema and Models
- Zod Data Validation
- Custom Error Handling
- RESTful API Architecture
- Postman API Testing

## 🛠️ Technologies Used

| Technology | Description |
|---|---|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| MongoDB | NoSQL Database |
| Mongoose | MongoDB ODM |
| Zod | Data Validation |
| Postman | API Testing |
| JavaScript | Programming Language |

---

## 📂 Project Structure

```text
ems-pro/
│
├── config/
│   └── connectDB.js
│
├── controller/
│   └── emp.controller.js
│
├── middleware/
│   ├── HttpError.js
│   └── validate.js
│
├── model/
│   └── emp.model.js
│
├── routes/
│   └── emp.routes.js
│
├── validation/
│   └── registerSchema.js
│
├── screenshots/
│   ├── register.webp
│   ├── all-employee.webp
│   ├── get-by-id.webp
│   ├── update.webp
│   └── delete.webp
│
├── .env
├── package.json
└── server.js
```

---

# 📸 Postman API Testing

All five CRUD operations have been tested using Postman.

## 1. Employee Registration API

**HTTP Method:** POST

**Endpoint:** `/emp/register`

**Response Status:** 201 Created

### Screenshot

![Employee Registration](screenshots/register.webp)

### Description

This API registers a new employee in the Employee Management System.

- Accepts employee details in JSON format.
- Validates employee information using Zod.
- Generates an employee ID.
- Saves employee information in MongoDB.
- Returns the newly created employee details.

**Expected Response:** Employee added successfully.

---

## 2. Get All Employees API

**HTTP Method:** GET

**Endpoint:** `/emp/allEmp`

**Response Status:** 200 OK

### Screenshot

![Get All Employees](screenshots/all-employee.webp)

### Description

This API retrieves all employee records stored in the MongoDB database.

- Fetches all employee records.
- Displays employee information.
- Returns employee details in JSON format.
- Helps retrieve the complete employee list.

**Expected Response:** Employee data fetched successfully.

---

## 3. Get Employee By ID API

**HTTP Method:** GET

**Endpoint:** `/emp/:id`

**Response Status:** 200 OK

### Screenshot

![Get Employee By ID](screenshots/get-by-id.webp)

### Description

This API retrieves a particular employee using their unique MongoDB document ID.

- Accepts employee ID through URL parameters.
- Searches for the employee in MongoDB.
- Retrieves the matching employee record.
- Returns employee details in JSON format.

**Expected Response:** Employee data found with this ID.

---

## 4. Update Employee API

**HTTP Method:** PATCH

**Endpoint:** `/emp/:id`

**Response Status:** 200 OK

### Screenshot

![Update Employee](screenshots/update.webp)

### Description

This API updates existing employee information using the employee's MongoDB ID.

- Accepts employee ID through URL parameters.
- Updates specific employee information.
- Validates the requested update fields.
- Saves updated information in MongoDB.
- Returns the updated employee details.

**Expected Response:** Employee updated successfully.

---

## 5. Delete Employee API

**HTTP Method:** DELETE

**Endpoint:** `/emp/:id`

**Response Status:** 200 OK

### Screenshot

![Delete Employee](screenshots/delete.webp)

### Description

This API deletes an employee record from the MongoDB database.

- Accepts employee ID through URL parameters.
- Finds the employee record.
- Deletes the selected employee.
- Returns a confirmation message.

**Expected Response:** Employee deleted.

---

## 📊 API Testing Summary

| No. | API Operation | Method | Status |
|---|---|---|---|
| 1 | Employee Registration | POST | 201 Created |
| 2 | Get All Employees | GET | 200 OK |
| 3 | Get Employee By ID | GET | 200 OK |
| 4 | Update Employee | PATCH | 200 OK |
| 5 | Delete Employee | DELETE | 200 OK |

---

## ⚙️ Installation & Setup

### Step 1: Clone Repository

```bash
git clone https://github.com/dishamehta1431/ems-pro.git
```

### Step 2: Navigate to Project

```bash
cd ems-pro
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory.

```env
MONGO_URI=your_mongodb_connection_string
DNS_SERVERS=8.8.8.8,1.1.1.1
```

### Step 5: Start the Server

```bash
npm start
```

Or use the development script configured in package.json:

```bash
npm run dev
```

**Local Server:**

```text
http://localhost:5000
```

---

## 🧪 Sample Employee JSON

```json
{
  "name": "Anushka Kohli",
  "empID": "EMP003",
  "email": "anushka.kohli3@gmail.com",
  "designation": "Employee",
  "salary": 20066,
  "phoneNumber": "9345678906",
  "isActive": true
}
```

---

## 🎯 Learning Outcomes

Through this project, I learned and practised:

- REST API development using Express.js.
- CRUD operations in MongoDB.
- Database connectivity using Mongoose.
- Request validation using Zod.
- Custom middleware implementation.
- Error handling in Express.js.
- API testing using Postman.
- Backend project structure and organization.

---

## 👩‍💻 Developer Information

**Developed By:** Disha Mehta

**GitHub:**  
https://github.com/dishamehta1431

**Project Repository:**  
https://github.com/dishamehta1431/ems-pro

---

## ⭐ Project Conclusion

EMS Pro demonstrates the implementation of a complete Employee Management REST API with database integration, validation, error handling and CRUD functionality.

**EMS Pro – Simplifying Employee Management Through REST APIs.**
