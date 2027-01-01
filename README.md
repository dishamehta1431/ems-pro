
All Employee

<img width="1311" height="661" alt="Screenshot 2026-12-31 131314" src="https://github.com/user-attachments/assets/43bb0b86-1036-4003-859e-2f564953e879" />

 
# Employee Management System

A backend-based Employee Management System built using **Node.js, Express.js, MongoDB, and Mongoose**. This project provides RESTful APIs to manage employee records with structured validation and error handling.

## 🚀 Features

- Add new employees
- Get all employees
- Get employee details by ID
- Update employee information
- Delete employee records
- Generate unique Employee IDs
- Validate request data using Zod
- Centralized error handling
- MongoDB database integration
- RESTful API architecture

## 🛠️ Technologies Used

- **Node.js** – JavaScript runtime environment
- **Express.js** – Backend web framework
- **MongoDB** – NoSQL database
- **Mongoose** – MongoDB object modeling
- **Zod** – Request data validation
- **dotenv** – Environment variable management
- **Postman** – API testing

## 📂 Project Structure

```text
08_employee_management_system/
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
│   └── emp.validation.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone <your-repository-url>
```

**2. Navigate to the project folder**

```bash
cd 08_employee_management_system
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

**5. Start the server**

```bash
npm start
```

Or, if using Nodemon:

```bash
npm run dev
```

## 📋 Employee Data Fields

| Field | Description |
|---|---|
| name | Employee name |
| empID | Unique employee ID |
| email | Employee email |
| salary | Employee salary |
| designation | Job designation |
| phoneNumber | Contact number |
| isActive | Employee status |

## 🔗 API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/emp` | Register employee |
| GET | `/emp` | Get all employees |
| GET | `/emp/:id` | Get employee by ID |
| PUT | `/emp/:id` | Update employee |
| DELETE | `/emp/:id` | Delete employee |

*Adjust the endpoints if your actual route names differ.*

## 🧪 API Testing

All API endpoints are tested using **Postman** to verify CRUD operations, request validation, and error responses.

## 🎯 Project Objective

The main objective of this project is to understand backend development concepts, including REST APIs, CRUD operations, MongoDB integration, Mongoose models, middleware, and request validation.

---

**Developed by Disha Mehta**

*Learning and Building Backend Development Projects 🚀*
