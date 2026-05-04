# 🚀 TaskVault – Backend Intern Assignment

A **full-stack REST API application** demonstrating secure authentication, role-based access control, and CRUD operations with a clean, production-ready frontend.

---

## 🌐 Live Demo

* **Frontend:** https://taskvaultfrontend.onrender.com
* **Backend API:** https://taskvaultbackend.onrender.com
* **API Docs:** https://taskvaultbackend.onrender.com/api-docs

---

## 📌 Features

### 🔹 Backend (Primary Focus)

* User Registration & Login
* Password hashing using **bcrypt**
* JWT Authentication
* Role-Based Access Control (**User / Admin**)
* CRUD APIs for Tasks
* API Versioning (`/api/v1`)
* Global Error Handling
* Input Validation
* MongoDB Database Integration
* API Documentation with **Swagger**

---

### 🔹 Frontend

* Built with **React (Vite)**
* Authentication (Register / Login)
* Protected Routes (JWT-based)
* Dashboard UI
* Task Management (Create, Read, Update, Delete)
* Clean and responsive UI design

---

### 🔐 Security Features

* JWT token-based authentication
* Secure password hashing
* Protected routes middleware
* Role-based authorization
* Input validation

---

## 🏗️ Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT (jsonwebtoken)
* bcrypt
* Swagger

### Frontend

* React (Vite)
* Axios
* React Router

---

## 📂 Project Structure

```bash
TaskVault/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── docs/
│   │   ├── middleware/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── tasks/
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
```

---

## ⚙️ Setup Instructions

### 🔹 Backend

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Run server:

```bash
npm run dev
```

---

### 🔹 Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 📬 API Endpoints

### Auth

* `POST /api/v1/auth/register`
* `POST /api/v1/auth/login`

### Tasks

* `GET /api/v1/tasks`
* `POST /api/v1/tasks`
* `PUT /api/v1/tasks/:id`
* `DELETE /api/v1/tasks/:id`

---

## 📖 API Documentation

Swagger available at:

```bash
/api-docs
```

---

## 🚀 Deployment

Deployed on **Render**

### Backend

* Web Service
* Node Environment

### Frontend

* Static Site (Vite)
* Publish Directory: `dist`

---

## 📈 Scalability Notes

* Modular architecture for easy expansion
* API versioning (`v1`)
* Can be extended to microservices
* Ready for:

  * Redis caching
  * Load balancing
  * Docker containerization
  * CI/CD pipelines

---

## ✅ Evaluation Criteria Covered

✔ RESTful API design
✔ Database schema (MongoDB)
✔ JWT Authentication & Security
✔ Role-based Access Control
✔ Functional Frontend Integration
✔ Scalable Architecture

---

## 👨‍💻 Author

**Utkurs Raj**

---

## ⭐ Final Note

This project demonstrates a **production-ready backend system** with a clean frontend interface, built with scalability, security, and maintainability in mind.
