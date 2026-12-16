
# Mini Task Management API

A simple REST API built using Node.js, Express.js and MongoDB.

## Features

- User registration and login
- JWT authentication
- Password hashing using bcrypt
- Create, read, update and delete tasks
- Users can access only their own tasks
- Pagination and status filtering
- Input validation
- Centralized error handling

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Installation

1. Clone the repository.

2. Install dependencies:

   npm install

3. Create a .env file:

   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key

4. Start the server:

   npm run dev

Server runs at http://localhost:5000

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### Tasks

POST /api/tasks

GET /api/tasks

GET /api/tasks/:id

PUT /api/tasks/:id

DELETE /api/tasks/:id

## Authentication

All task endpoints require a JWT token.

Add this header:

Authorization: Bearer YOUR_TOKEN

## Pagination and Filtering

Example:

GET /api/tasks?page=1&limit=5&status=Pending

Supported statuses:

- Pending
- In Progress
- Completed

Supported priorities:

- Low
- Medium
- High
