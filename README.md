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