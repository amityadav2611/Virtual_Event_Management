# 🚀 Virtual Event Management Backend API

A scalable backend system for managing virtual events with secure authentication, role-based access control (RBAC), centralized routing, and production-ready middleware architecture.

Built using modern backend engineering practices with clean functional MVC design.

---

## 📌 Overview

This project implements a virtual event management platform backend where:

- Secure user registration & authentication
- Role-based access control (Organizer / Attendee)
- Event creation and management
- Participant registration
- Email notification on successful event registration
- Centralized routing and middleware structure

---

## 🧠 Architecture Principles

- Functional MVC architecture
- Service Layer abstraction
- Centralized routing
- Global middleware pattern
- Role-Based Access Control (RBAC)
- Separation of concerns
- Asynchronous operations handling

---

## ⚡ Tech Stack

- Node.js
- Express.js
- JWT (jsonwebtoken)
- bcryptjs
- Joi Validation
- Tap testing framework
- Supertest


# 📦 Installation
## ⚙️ Setup


Clone repository:

git clone https://github.com/amityadav2611/Virtual_Event_Management.git
cd project-folder

### Install dependencies:
```bash
npm install
```


 ### 🔑Environment Variables

Create `.env` file:

```
PORT=5002

JWT_ACCESS_SECRET=your_jwt_access_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret

JWT_ACCESS_EXPIRE=your_jwt_access_expire
JWT_REFRESH_EXPIRE=your_refresh_expire

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password



 ▶️ Run Server

Development mode:
npm run dev

Production:
npm start

Health check:
GET /health

## 🏗 Architecture Structure

project-root/
│
├── src/
│   ├── controllers/          → HTTP request handlers
│   ├── models/               → In-memory data storage
│   ├── routes/                → Feature route definitions
│   ├── serverRoutes/         👈 CommonRoutes (central route loader)
│   ├── services/              → Business logic layer
│   ├── middleware/            
│   ├── utils/
│   ├── validators/             → Joi schemas
│   ├── emails/                 → emails services and notifications
│
├── tests/                   👈 API test cases (tap + supertest)
│   └── server.test.js
│
├── app.js                   👈 Application bootstrap (Express setup)
├── package.json
├── .env
└── README.md




---

## 🔥 Centralized Routing System

Instead of directly mounting routes in `app.js`, a centralized router manages all feature modules.

```js
router.use("/users", userRoute);
router.use("/events", eventRoute);
```

### Benefits:

- Cleaner app.js
- Scalable structure
- Feature modularity

---

## 🔐 Authentication Strategy

- JWT-based authentication
- bcrypt password hashing
- Global authentication middleware
- Token validation on protected routes

Request Header:  Authorization: Bearer <access_token>


---

## 🛡 Role-Based Access Control (RBAC)

| Action | Organizer | Attendee |
|-------|----------|---------|
| Create Event | ✅ | ❌ |
| Update Event | ✅ | ❌ |
| Delete Event | ✅ | ❌ |
| Add Participants | ✅ | ❌ |
| View Events | ✅ | ✅ (Own only) |

RBAC enforced via centralized auth middleware.

---

## 📧 Email Notification System

When a participant successfully registers for an event:

- An email notification is sent
- Implemented using `nodemailer`
- Handled asynchronously using async/await
- Implemented inside service layer (not controller)

src/emails/email.service.js
Uses:

- Nodemailer
- Gmail SMTP
- Environment-based configuration

---


## ⚡ Middleware Stack

Applied globally:

- helmet → security headers
- cors → cross-origin support
- requestLogger → request tracing
- express-rate-limit → rate protection
- authMiddleware → authentication & authorization
- errorHandler → centralized error handling

---

## 🎯 API Endpoints

---

### 👤 User APIs

#### Register

```
POST /users/register
```

#### Login

```
POST /users/login
```

---

### 🎉 Event APIs

#### Create Event (Organizer)

```
POST /events
```

#### Get Events

```
GET /events
```

#### Update Event

```
PUT /events/:id
```

#### Delete Event

```
DELETE /events/:id
```

#### Add Participant (Organizer)

```
POST /events/:id/add-participant
```
On successful registration:
- Participant added to event
- Email notification sent asynchronously

---

## 🧪 Testing

Implemented using:

- tap
- supertest

Run:

```bash
npm run test
```

Test coverage includes:

- Authentication
- RBAC validation
- Event lifecycle
- Participant management

---

## 📊 Request Flow

```

Client → Express Server
↓
Global Middleware Stack
↓
Auth Middleware (JWT + RBAC)
↓
Central Router
↓
Controller
↓
Service Layer
↓
Email Service (Async)
↓
In-memory Data Store

```

---

## 📌 Design Decisions

- Database intentionally avoided (assignment requirement)
- In-memory storage for simplicity
- Central auth middleware for consistency
- Functional architecture for testability

---

## 🚀 Future Enhancements

- Database integration (MongoDB/Postgres)
- Refresh token rotation
- Permission-based RBAC
- API versioning
- Swagger documentation
- Event search/filtering
- Background job queue

---

## 👨‍💻 Author

Amit Yadav

