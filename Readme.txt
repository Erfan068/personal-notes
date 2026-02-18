A full-stack backend application built with Node.js, Express, and MongoDB that provides secure user authentication and complete note management functionality.

This project demonstrates clean architecture, authentication handling, protected routing, and scalable backend structure following best development practices.

📌 Overview

This application allows users to:

Register and securely create an account

Log in using encrypted credentials

Access a protected dashboard

Create, edit, delete, and manage personal notes

Filter notes by tags

Search through notes

Update profile information

All sensitive routes are protected using session-based authentication.

🛠 Tech Stack

Node.js

Express.js

MongoDB

Mongoose

bcryptjs (password hashing)

express-session

connect-mongo

dotenv

EJS (server-side rendering)

Bootstrap (UI styling)


🔐 Authentication

Passwords are hashed using bcrypt before being stored.

Sessions are securely stored in MongoDB.

Protected routes require authentication.

Logout destroys the active session.