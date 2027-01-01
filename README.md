
# EMS Pro | Employee Management System

A RESTful Employee Management System built using Node.js, Express.js, MongoDB, Mongoose and Zod. This project provides APIs to manage employee records with complete CRUD functionality.

## 🚀 Project Overview

EMS Pro is a backend application designed to manage employee information efficiently. It allows users to register employees, retrieve employee records, update employee details and delete employee data through REST APIs.

## ✨ Key Features

- Employee Registration
- Get All Employees
- Get Employee by ID
- Update Employee Details
- Delete Employee
- MongoDB Database Integration
- Zod Schema Validation
- Custom Error Handling
- RESTful API Architecture
- Postman API Testing

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend Runtime |
| Express.js | Backend Framework |
| MongoDB | Database |
| Mongoose | Database Management |
| Zod | Data Validation |
| Postman | API Testing |
| JavaScript | Programming Language |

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
│   ├── Screenshot 2027-01-01 170617.webp
│   ├── Screenshot 2027-01-01 170647.webp
│   ├── Screenshot 2027-01-01 170939.webp
│   ├── Screenshot 2027-01-01 171016.webp
│   └── Screenshot 2027-01-01 170558.webp
│
├── .env
├── package.json
└── server.js
```

## 🔗 API Endpoints

| No. | Method | Endpoint | Description |
|---|---|---|---|
| 1 | POST | `/emp/register` | Register new employee |
| 2 | GET | `/emp/allEmp` | Get all employees |
| 3 | GET | `/emp/:id` | Get employee by ID |
| 4 | PATCH | `/emp/:id` | Update employee |
| 5 | DELETE | `/emp/:id` | Delete employee |

---

# 📸 Postman API Testing & Screenshots

All five CRUD operations were tested successfully using Postman.

## 1. Employee Registration API

**Method:** POST  
**Endpoint:** `/emp/register`  
**Status:** 201 Created

### Screenshot

![Employee Registration API](screenshots/Screenshot%202027-01-01%20170617.webp)

### Description

This API is used to register a new employee in the Employee Management System.

- Sends employee details in JSON format.
- Validates employee information.
- Saves employee data in MongoDB.
- Generates an employee ID.
- Returns a successful response with employee details.

**Response:** Employee added successfully.

---

## 2. Get All Employees API

**Method:** GET  
**Endpoint:** `/emp/allEmp`  
**Status:** 200 OK

### Screenshot

![Get All Employees API](screenshots/Screenshot%202027-01-01%20170647.webp)

### Description

This API retrieves all employee records stored in the MongoDB database.

- Fetches all employee records.
- Displays employee information.
- Returns the employee list in JSON format.
- Provides a successful response when employee data is available.

**Response:** Employee data fetched successfully.

---

## 3. Get Employee By ID API

**Method:** GET  
**Endpoint:** `/emp/:id`  
**Status:** 200 OK

### Screenshot

![Get Employee By ID API](screenshots/Screenshot%202027-01-01%20170939.webp)

### Description

This API retrieves a specific employee using their unique MongoDB document ID.

- Accepts employee ID as a URL parameter.
- Searches for the employee in MongoDB.
- Returns the matching employee details.
- Handles cases where employee data is not found.

**Response:** Employee data found with this ID.

---

## 4. Update Employee API

**Method:** PATCH  
**Endpoint:** `/emp/:id`  
**Status:** 200 OK

### Screenshot

![Update Employee API](screenshots/Screenshot%202027-01-01%20171016.webp)

### Description

This API updates existing employee information using the employee's MongoDB ID.

- Accepts employee ID through URL parameters.
- Updates specific employee fields.
- Validates the requested update fields.
- Saves updated information in MongoDB.
- Returns the updated employee details.

**Response:** Employee updated successfully.

---

## 5. Delete Employee API

**Method:** DELETE  
**Endpoint:** `/emp/:id`  
**Status:** 200 OK

### Screenshot

![Delete Employee API](screenshots/Screenshot%202027-01-01%20170558.webp)

### Description

This API permanently deletes an employee record from the MongoDB database.

- Accepts employee ID through URL parameters.
- Finds the employee record.
- Deletes the selected employee.
- Returns a confirmation message after successful deletion.

**Response:** Employee deleted successfully.

---

## 🧪 API Testing Summary

| API Operation | HTTP Method | Status |
|---|---|---|
| Employee Registration | POST | 201 Created |
| Get All Employees | GET | 200 OK |
| Get Employee By ID | GET | 200 OK |
| Update Employee | PATCH | 200 OK |
| Delete Employee | DELETE | 200 OK |

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/dishamehta1431/ems-pro.git
```

### 2. Navigate to Project

```bash
cd ems-pro
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
DNS_SERVERS=8.8.8.8,1.1.1.1
```

### 5. Start Server

```bash
npm start
```

Or use your configured development script:

```bash
npm run dev
```

Server URL:

```text
http://localhost:5000
```

## 🎯 Learning Outcomes

Through this project, I practised:

- Building RESTful APIs using Express.js.
- Performing CRUD operations.
- Connecting MongoDB with Mongoose.
- Implementing Zod validation.
- Creating reusable middleware.
- Handling API errors.
- Testing APIs using Postman.
- Understanding backend application architecture.

## 👩‍💻 Developer

**Disha Mehta**

GitHub: [dishamehta1431](https://github.com/dishamehta1431)

Project Repository: [EMS Pro](https://github.com/dishamehta1431/ems-pro)

---

⭐ If you find this project useful, feel free to explore the repository!

**EMS Pro – Simplifying Employee Management Through REST APIs.**
