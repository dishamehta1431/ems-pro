# EMS Pro --- Employee Management System

A clean REST API for managing employee records, built with **Node.js,
Express.js, MongoDB, Mongoose, and Zod**. EMS Pro supports the core
employee lifecycle: create, view, update, and delete employee records
through RESTful endpoints.

> **Project focus:** a practical backend project demonstrating API
> routing, request validation, database operations, and centralized
> error handling.

## Features

-   **Register employees** with name, email, designation, salary, and
    phone number.
-   **List employees** to retrieve all stored employee records.
-   **Find an employee by ID** using the MongoDB document ID.
-   **Update employee details** using a partial `PATCH` request.
-   **Delete employee records** by ID.
-   **Validate request bodies** with Zod before controller logic runs.
-   **Store data in MongoDB** through Mongoose.
-   **Return JSON responses** with success messages and HTTP status
    codes.
-   **Handle errors centrally** with a custom `HttpError` middleware.

## Technology Stack

  Technology   Purpose
  ------------ --------------------------
  Node.js      JavaScript runtime
  Express.js   REST API and routing
  MongoDB      Database
  Mongoose     MongoDB object modelling
  Zod          Request data validation
  Postman      API testing

## Project Structure

``` text
ems-pro/
├── config/
│   └── connectDB.js
├── controller/
│   └── emp.controller.js
├── middleware/
│   ├── HttpError.js
│   └── validate.js
├── model/
│   └── emp.model.js
├── routes/
│   └── emp.routes.js
├── validation/
│   └── registerSchema.js
├── .env
├── package.json
└── server.js
```

## API Endpoints

The examples below assume the server runs locally on port `5000` and the
employee router is mounted at `/emp`.

  -----------------------------------------------------------------------
  Feature           Method            Endpoint          Description
  ----------------- ----------------- ----------------- -----------------
  Register employee `POST`            `/emp/register`   Creates a new
                                                        employee

  Get all employees `GET`             `/emp/allEmp`     Returns the
                                                        employee list

  Get employee by   `GET`             `/emp/:id`        Finds one
  ID                                                    employee by
                                                        MongoDB ID

  Update employee   `PATCH`           `/emp/:id`        Updates allowed
                                                        employee fields

  Delete employee   `DELETE`          `/emp/:id`        Deletes an
                                                        employee by
                                                        MongoDB ID
  -----------------------------------------------------------------------

## Request Examples

### 1. Register an employee

**POST** `/emp/register`

``` json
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

A successful request returns `201 Created` with a success message and
the created employee document.

**Validation notes:** - `name` must contain at least 2 characters. -
`email` must be a valid email address. - `designation` must be one of
`HR`, `Employee`, `Manager`, or `CEO`. - `salary` must be a number and
at least `1000`. - `phoneNumber` must be a 10-digit Indian mobile number
beginning with 6, 7, 8, or 9. - `empID`, email, and phone number should
be unique.

### 2. Get all employees

**GET** `/emp/allEmp`

Returns all employee records saved in the database.

### 3. Get employee by ID

**GET** `/emp/:id`

Replace `:id` with the employee's MongoDB `_id`, for example:

``` text
/emp/6b35f7fa1d6d145929d179e7
```

### 4. Update an employee

**PATCH** `/emp/:id`

Example body:

``` json
{
  "name": "Viru"
}
```

The update validation allows the fields `name`, `empID`, `email`,
`designation`, `salary`, and `phoneNumber`.

### 5. Delete an employee

**DELETE** `/emp/:id`

Replace `:id` with the employee's MongoDB `_id`. A successful deletion
returns a `200 OK` response with the message `employee deleted`.

## Environment Configuration

Create a `.env` file in the project root:

``` env
MONGO_URI=your_mongodb_connection_string
DNS_SERVERS=8.8.8.8,1.1.1.1
```

Keep your real database connection string private. Do not commit `.env`
to GitHub.

## Installation and Setup

1.  Clone the repository:

    ``` bash
    git clone https://github.com/dishamehta1431/ems-pro.git
    ```

2.  Move into the project directory:

    ``` bash
    cd ems-pro
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Add your MongoDB connection string to `.env`.

5.  Start the server using the script configured in `package.json`. For
    example, if the project has a `start` script:

    ``` bash
    npm start
    ```

    Or, if it has a `dev` script:

    ``` bash
    npm run dev
    ```

6.  The API is configured to listen on:

    ``` text
    http://localhost:5000
    ```

## Postman Testing --- Screenshot Guide

The following screenshots document the API tests performed in Postman.
They show the main CRUD operations and their successful responses.

  -------------------------------------------------------------------------
  Screenshot                            What it shows
  ------------------------------------- -----------------------------------
  `Screenshot 2027-01-01 170558.webp`   **Delete Employee API** --- a
                                        `DELETE` request using an employee
                                        MongoDB ID. Postman shows `200 OK`
                                        and the response message
                                        `employee deleted`.

  `Screenshot 2027-01-01 170617.webp`   **Register Employee API** --- a
                                        `POST` request to `/emp/register`
                                        with JSON employee details. Postman
                                        shows `201 Created` and
                                        `employee added successfully`.

  `Screenshot 2027-01-01 170647.webp`   **Get All Employees API** --- a
                                        `GET` request to `/emp/allEmp`.
                                        Postman shows `200 OK` and returns
                                        the employee list.

  `Screenshot 2027-01-01 170939.webp`   **Get Employee by ID API** --- a
                                        `GET` request with a MongoDB
                                        document ID. Postman shows `200 OK`
                                        and returns the matching employee.

  `Screenshot 2027-01-01 171016.webp`   **Update Employee API** --- a
                                        `PATCH` request that changes the
                                        employee name to `viru`. Postman
                                        shows `200 OK` and the updated
                                        employee data.
  -------------------------------------------------------------------------

### CRUD test summary

  CRUD operation   Endpoint               Screenshot result
  ---------------- ---------------------- -------------------
  Create           `POST /emp/register`   `201 Created`
  Read all         `GET /emp/allEmp`      `200 OK`
  Read one         `GET /emp/:id`         `200 OK`
  Update           `PATCH /emp/:id`       `200 OK`
  Delete           `DELETE /emp/:id`      `200 OK`

## Learning Outcomes

This project provides hands-on practice with:

-   Designing RESTful API endpoints.
-   Connecting an Express application to MongoDB.
-   Creating and using Mongoose schemas and models.
-   Validating incoming data with Zod.
-   Building reusable Express middleware.
-   Handling asynchronous database operations.
-   Testing CRUD APIs with Postman.

## Repository

**GitHub:**
[dishamehta1431/ems-pro](https://github.com/dishamehta1431/ems-pro)

------------------------------------------------------------------------

**EMS Pro --- Manage employee records through a simple, structured REST
API.**
