# Task Management API Documentation

## 1. Project Overview

The Task Management API is a backend application developed using Node.js, Express, and MongoDB. The main objective of this project is to provide a system where users can register, authenticate, and manage their tasks efficiently.

The application supports full CRUD operations (Create, Read, Update, Delete) on tasks and ensures that each task is associated with a specific authenticated user. The system also includes features like pagination and filtering for better data handling.

---

## 2. MongoDB Setup

MongoDB Atlas is used as the cloud database service.

Steps followed:

1. Created a MongoDB Atlas account.
2. Set up a free cluster.
3. Created a database user with username and password.
4. Allowed network access using IP address (0.0.0.0/0).
5. Generated a connection string.
6. Connected the Node.js application using Mongoose.

Connection is established using:

* Mongoose library
* Environment variable (MONGO_URI)

---

## 3. Mongoose Schemas

### User Schema

The User schema defines the structure for storing user information.

Fields:

* name: String
* email: String (unique)
* password: String (hashed)

Purpose:

* Stores registered user data
* Used for authentication

---

### Task Schema

The Task schema defines how tasks are stored in the database.

Fields:

* title: String (required)
* description: String
* completed: Boolean (default: false)
* priority: Enum (low, medium, high)
* dueDate: Date
* user: ObjectId (reference to User)

Purpose:

* Stores task details
* Links each task to a specific user

---

## 4. Authentication Implementation

Authentication is implemented using:

* JSON Web Token (JWT)
* bcrypt for password hashing

### Registration:

* User provides name, email, password
* Password is hashed using bcrypt
* User is stored in database

### Login:

* User provides email and password
* Password is verified using bcrypt.compare()
* JWT token is generated

### Middleware:

* Token is sent in request headers
* Middleware verifies token
* Extracts user ID and attaches it to request

---

## 5. Database Relationships

Relationship Type: One-to-Many

* One user can have multiple tasks
* Each task belongs to one user

Implementation:

* Task schema contains a "user" field referencing User ID
* Queries filter tasks using user ID

---

## 6. API Features

### Authentication APIs

* POST /api/register → Register new user
* POST /api/login → Login user and generate token

### Task APIs

* POST /api/tasks → Create task
* GET /api/tasks → Get all tasks (with pagination and filters)
* GET /api/tasks/:id → Get single task
* PUT /api/tasks/:id → Update task
* DELETE /api/tasks/:id → Delete task

### Additional Features

* Pagination using page and limit
* Filtering using completed and priority
* Sorting by creation date

---

## 7. Setup Instructions

1. Clone the repository:
   git clone <repository_url>

2. Navigate to project folder:
   cd task-api

3. Install dependencies:
   npm install

4. Create .env file:
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key

5. Run the server:
   npm run dev

Server will run on:
http://localhost:5000

---

## 8. Code Structure

task-api/
│
├── server.js
├── .env
├── src/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── controllers/
│   │   ├── userController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── auth.js

The project follows a modular structure separating configuration, models, controllers, and middleware.

---

## 9. Technical Details

* Backend Framework: Express.js
* Database: MongoDB Atlas
* ODM: Mongoose
* Authentication: JWT
* Password Security: bcrypt

### Architecture:

* RESTful API architecture
* MVC pattern (Model-Controller structure)

### Data Handling:

* JSON format for requests and responses
* Middleware used for authentication and request validation

---

## 10. Testing Evidence

Testing was performed using Postman.

Test cases:

1. User registration with valid data
2. User login with correct credentials
3. Create task with authentication
4. Retrieve all tasks
5. Update task details
6. Delete task

Each API returned correct status codes and responses.

---

## 11. Visual Documentation

Screenshots included:

* User registration response
* Login response with token
* Task creation response
* Task retrieval
* Task update
* Task deletion
* MongoDB Atlas database view

---

## 12. Database Schema (ER Description)

Entities:

1. User
2. Task

Relationship:

* One User → Many Tasks

Representation:

* User (_id) → Task (user field referencing User ID)

This ensures that tasks are securely associated with the authenticated user.

---

## 13. Conclusion

This project demonstrates the implementation of a complete backend system with authentication, database integration, and RESTful APIs. It provides practical experience in building scalable and secure web applications.
