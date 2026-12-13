# Expense Management System

A full-stack web application to manage and track daily expenses, built using the MERN stack.

## Technologies Used

- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend library
- Node.js – Runtime environment
- CSS – Styling

## Features

- Add new expenses
- View all expenses
- Edit existing expenses
- Delete expenses
- View total expenses
- View total transaction count
- Categorize expenses
- Record expense dates and descriptions
- Input validation and error handling
- Responsive user interface

## Project Structure

Expense Management System/
- BackEnd/
  - models/
  - routes/
  - server.js
- FrontEnd/
  - src/
    - components/
    - App.jsx
    - App.css
- .gitignore
- README.md

## Prerequisites

- Node.js and npm
- MongoDB Community Server

## Installation and Setup

### 1. Clone the repository

git clone https://github.com/Venkata-Sai-Yerubandi/Expense-Management-System.git

### 2. Set up the backend

cd BackEnd
npm install

Create a `.env` file inside the BackEnd folder:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expenseDB

Start the backend:

npm run dev

### 3. Set up the frontend

Open another terminal:

cd FrontEnd
npm install
npm run dev

### 4. Open the application

Visit:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/expenses | Add an expense |
| GET | /api/expenses | Get all expenses |
| GET | /api/expenses/:id | Get an expense by ID |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Database

The application uses MongoDB to store expense records.

---

Developed as a full-stack development project.

## Application Screenshots

### Expense Management Dashboard


![Expense Management Dashboard](screenshot/dashboard.png)

## Application Architecture

The application follows a client-server architecture using the MERN stack.

1. **React.js (Frontend):** Provides the user interface and handles user interactions.
2. **Node.js and Express.js (Backend):** Handle HTTP requests and provide RESTful APIs for expense operations.
3. **Mongoose:** Connects the backend to MongoDB and manages expense data through schemas and models.
4. **MongoDB (Database):** Stores expense records persistently.

### Application Workflow

1. Users interact with the React frontend.
2. React sends HTTP requests to the Express.js REST APIs.
3. Express.js processes requests and uses Mongoose to communicate with MongoDB.
4. MongoDB stores or retrieves expense records.
5. The backend returns responses to React, which updates the interface.

## Known Limitations

- The application does not currently include user authentication.
- The application is configured to use a local MongoDB database.
- Public deployment has not yet been completed.
- Automated testing has not been implemented; major CRUD workflows and API validations were tested manually.

## AI Development Tool Experience

The assessment recommended using the Code0 VS Code extension during development.

I attempted to install and initialize Code0, but the extension did not complete initialization successfully. Therefore, I could not use it for actual code generation, debugging, refactoring, or testing activities.

The application was developed and tested through hands-on implementation and independent verification. I have not claimed any Code0-assisted development activities that I could not verify.