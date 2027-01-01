
# EMS Pro | Employee Management System

A RESTful Employee Management System developed using Node.js, Express.js, MongoDB, Mongoose and Zod.

EMS Pro is a backend application designed to manage employee records efficiently through REST APIs. It supports employee registration, retrieving employee information, updating employee details and deleting employee records.

---

## 🚀 Project Overview

The main objective of this project is to develop a structured backend system that manages employee information using RESTful APIs and MongoDB.

## Render Url

https://ems-pro-2486.onrender.com


## 📷 Video Link Here!!

https://drive.google.com/file/d/1sChkqkVDBTKSDEjJLSegPFEWCk_J4_yE/view?usp=sharing

## ✨ Key Features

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

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| MongoDB | NoSQL Database |
| Mongoose | Database Management |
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

**Employee Registration – Postman Screenshot**

<!-- PASTE YOUR REGISTER EMPLOYEE SCREENSHOT HERE -->

<img width="1233" height="669" alt="Screenshot 2027-01-01 170558" src="https://github.com/user-attachments/assets/31e2d40c-81d5-45e0-a83b-06efaeef7a4e" />

<br><br><br><br><br><br>

### Description

This API is used to register a new employee in the Employee Management System.

- Accepts employee details in JSON format.
- Validates employee information using Zod.
- Generates an employee ID.
- Saves employee information in MongoDB.
- Returns newly created employee details.

**Response:** Employee added successfully.

---

## 2. Get All Employees API

**HTTP Method:** GET

**Endpoint:** `/emp/allEmp`

**Response Status:** 200 OK

### Screenshot

**Get All Employees – Postman Screenshot**

<!-- PASTE YOUR GET ALL EMPLOYEES SCREENSHOT HERE -->

<img width="1133" height="711" alt="Screenshot 2027-01-01 170617" src="https://github.com/user-attachments/assets/d991e2db-11e0-4584-8fc3-cb72a4cacc0a" />


<br><br><br><br><br><br>

### Description

This API retrieves all employee records stored in the MongoDB database.

- Fetches all employee records.
- Displays employee information.
- Returns employee details in JSON format.
- Helps retrieve the complete employee list.

**Response:** Employee data fetched successfully.

---

## 3. Get Employee By ID API

**HTTP Method:** GET

**Endpoint:** `/emp/:id`

**Response Status:** 200 OK

### Screenshot

**Get Employee By ID – Postman Screenshot**

<!-- PASTE YOUR GET EMPLOYEE BY ID SCREENSHOT HERE -->

<img width="1043" height="704" alt="Screenshot 2027-01-01 170647" src="https://github.com/user-attachments/assets/37779de5-3047-4232-b1a8-9fc4bda61d26" />


<br><br><br><br><br><br>

### Description

This API retrieves a particular employee using their unique MongoDB document ID.

- Accepts employee ID through URL parameters.
- Searches for the employee in MongoDB.
- Retrieves the matching employee record.
- Returns employee details in JSON format.

**Response:** Employee data found with this ID.

---

## 4. Update Employee API

**HTTP Method:** PATCH

**Endpoint:** `/emp/:id`

**Response Status:** 200 OK

### Screenshot

**Update Employee – Postman Screenshot**

<!-- PASTE YOUR UPDATE EMPLOYEE SCREENSHOT HERE -->

<img width="1030" height="699" alt="Screenshot 2027-01-01 170939" src="https://github.com/user-attachments/assets/2ca389b6-a4fd-4616-9573-e1967d486e0a" />


<br><br><br><br><br><br>

### Description

This API updates existing employee information using the employee's MongoDB ID.

- Accepts employee ID through URL parameters.
- Updates specific employee information.
- Validates requested update fields.
- Saves updated information in MongoDB.
- Returns updated employee details.

**Response:** Employee updated successfully.

---

## 5. Delete Employee API

**HTTP Method:** DELETE

**Endpoint:** `/emp/:id`

**Response Status:** 200 OK

### Screenshot

**Delete Employee – Postman Screenshot**

<!-- PASTE YOUR DELETE EMPLOYEE SCREENSHOT HERE -->

<img width="1124" height="702" alt="Screenshot 2027-01-01 171016" src="https://github.com/user-attachments/assets/fb4af6ed-473f-413b-9efe-a60417411500" />


<br><br><br><br><br><br>

### Description

This API deletes an employee record from the MongoDB database.

- Accepts employee ID through URL parameters.
- Finds the employee record.
- Deletes the selected employee.
- Returns a confirmation message.

**Response:** Employee deleted.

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

### Step 5: Start Server

```bash
npm start
```

Or:

```bash
npm run dev
```

**Local Server:**

```text
http://localhost:5000
```

---

## 🎯 Learning Outcomes

Through this project, I learned and practised:

- REST API development using Express.js.
- CRUD operations with MongoDB.
- Database connectivity using Mongoose.
- Request validation using Zod.
- Custom middleware implementation.
- Error handling in Express.js.
- API testing using Postman.
- Backend project architecture.

---

## 👩‍💻 Developer Information

**Developed By:** Disha Mehta

**GitHub:** [dishamehta1431](https://github.com/dishamehta1431)

**Project Repository:** [EMS Pro](https://github.com/dishamehta1431/ems-pro)

---

## ⭐ Project Conclusion

EMS Pro demonstrates a complete Employee Management REST API with database integration, validation, error handling and CRUD functionality.

**EMS Pro – Simplifying Employee Management Through REST APIs.**
