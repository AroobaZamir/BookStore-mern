BookStore MERN App

A full-stack BookStore web application built using the MERN stack (MongoDB, Express, React, Node.js).
Users can view, add, update, and delete books, with a fully functional frontend and backend.

Features

Full CRUD operations for books

RESTful API built with Express and MongoDB

React frontend with routing and reusable components

Axios for API communication

Tailwind CSS for UI styling

Project Structure
BookStore-project-mern/
│
├── frontend/        # React application
├── backend/         # Node.js + Express server
└── doc/             # Documentation folder
       ├── frontend-doc.md
       └── backend-doc.md

Documentation

Inside the doc folder, you will find two files with complete explanations:

frontend-doc.md – detailed documentation of the React app

backend-doc.md – detailed documentation of the Express/MongoDB API

Technologies Used

React

Node.js

Express

MongoDB

Axios

React Router

Tailwind CSS

How to Run the Project
1. Clone the Repository
git clone https://github.com/yourusername/BookStore-project-mern.git

2. Install Dependencies

For frontend:

cd frontend
npm install


For backend:

cd backend
npm install

3. Start the Servers

Backend:

npm run dev


Frontend:

npm run dev

Notes

Make sure you have MongoDB running locally or provide your own MongoDB URI in environment variables.

node_modules is excluded using .gitignore
