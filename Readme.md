
# 📘 School Management System (MERN Stack)

## 📌 Project Overview

This is a full-stack **School Management System** built using the MERN stack (MongoDB, Express, React, Node.js).

The system allows:

* Admin to manage students and teachers
* Teachers to mark attendance
* Role-based login (Admin / Teacher)
* Secure access using JWT authentication
* Dashboard with statistics

This project shows how a real school management platform can be built using modern web technologies.

---

##  Features

###  Authentication

* Admin and Teacher login
* JWT based authentication
* Protected routes
* Role-based access control

---

###  Student Management

* Add student
* Edit student
* Delete student
* Search and filter students
* View students in a clean table



###  Teacher Management

* Admin can create teachers
* Admin can delete teachers
* Teacher login supported
* Secure password hashing


###  Attendance Module

* Teacher can mark attendance
* Present / Absent toggle
* Date selection
* Duplicate attendance prevention
* Admin can view attendance records


###  Dashboard

* Total students count
* Students per class chart
* Clean analytics layout



##  Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* React Router
* Axios
* Chart.js

### Backend

* Node.js
* Express.js
* MongoDB (Atlas)
* Mongoose
* JWT (jsonwebtoken)
* bcryptjs


## 📂 Project Structure

### Backend (/server)

server/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── server.js
└── .env



### Frontend (/client)

client/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx



##  Login Credentials (Demo)

### Admin

Email: admin@gmail.com
Password: admin123


### Teacher


Email: rahul@school.com
Password: teacher123


##  How To Run This Project

###  Clone the project

git clone <your-repo-link>


###  Backend Setup

Go to server folder:
cd server
npm install
Create .env file:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
Run backend
npm run dev

###  Frontend Setup

Go to client folder:
cd client
npm install
npm run dev
Open in browser:
http://localhost:5173

##  Important Concepts Used

* REST APIs
* JWT Authentication
* Role-based access control
* Password hashing
* Protected routes
* MongoDB references
* Unique compound indexes
* Clean UI using Tailwind


##  What I Learned From This Project

* How to build a full-stack application
* How authentication works
* How to manage roles (Admin / Teacher)
* How to design backend properly
* How to structure a real project
* How frontend and backend connect together

##  Future Improvements

* Fee management module
* Student profile page
* Attendance history page
* Pagination
* Dark mode
* Deployment on cloud

##  Author

Harshit Bhardwaj
CSE Student | MERN Stack Developer


