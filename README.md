# 🎓 Student Authentication Portal

A full-stack student authentication system built with **React.js + Node.js + Express.js**.

---

## ✨ Features

| Feature | Status |
|---|---|
| Student Registration | ✅ |
| Student Login (email or register number) | ✅ |
| Forgot Password | ✅ |
| OTP Verification (6-digit input) | ✅ |
| Password Reset + Strength Meter | ✅ |
| Student Dashboard | ✅ |
| Remember Me | ✅ |
| 10 Sample Students | ✅ |
| Responsive UI | ✅ |
| Glassmorphism Dark Theme | ✅ |

---

## 🗂️ Project Structure

```
student-portal/
├── backend/
│   ├── controllers/
│   │   └── authController.js   # Business logic for all auth flows
│   ├── models/
│   │   └── Student.js          # In-memory store + 10 sample students
│   ├── routes/
│   │   └── authRoutes.js       # Express route definitions
│   ├── server.js               # Entry point
│   ├── .env                    # PORT config
│   └── package.json
│
└── frontend/
    └── src/
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── ForgotPassword.jsx
        │   ├── VerifyOtp.jsx
        │   ├── ResetPassword.jsx
        │   └── Dashboard.jsx
        ├── css/
        │   ├── global.css      # Design system (variables, layout, forms, buttons)
        │   └── Dashboard.css   # Dashboard-specific styles
        ├── App.jsx             # Router
        └── main.jsx
```

---

## 🚀 Getting Started

### 1. Start the Backend

```bash
cd backend
npm install
node server.js
# ✅ Server running on http://localhost:3000
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
# ✅ http://localhost:5173
```

---

## 🔑 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new student |
| POST | `/login` | Login with email/registerNo + password |
| POST | `/forgot-password` | Request OTP (returns devOtp in dev mode) |
| POST | `/verify-otp` | Verify the 6-digit OTP |
| POST | `/reset-password` | Reset password after OTP verify |
| GET | `/student/:id` | Get student profile by ID |

### Request / Response examples

**POST /login**
```json
// Request
{ "identifier": "siva@gmail.com", "password": "siva123" }

// Response
{ "success": true, "message": "Welcome back, Sivaranjani!", "student": { ... } }
```

**POST /forgot-password**
```json
// Request
{ "identifier": "siva@gmail.com" }

// Response (dev mode)
{ "success": true, "devOtp": "482913", "email": "siva@gmail.com" }
```

---

## 👥 Sample Student Credentials

| Name | Email | Password | Register No. |
|---|---|---|---|
| Sivaranjani Sivaraj | siva@gmail.com | siva123 | IT2026001 |
| Arjun Kumar | arjun@gmail.com | arjun123 | CSE2026002 |
| Priya Ramesh | priya@gmail.com | priya123 | AIDS2026003 |
| Karthik Selvam | karthik@gmail.com | karthik123 | ECE2026004 |
| Deepika Nair | deepika@gmail.com | deepika123 | EEE2026005 |
| Rahul Venkatesh | rahul@gmail.com | rahul123 | MECH2026006 |
| Ananya Krishnan | ananya@gmail.com | ananya123 | BT2026007 |
| Vikram Subramaniam | vikram@gmail.com | vikram123 | CIVIL2026008 |
| Meera Pillai | meera@gmail.com | meera123 | MBA2026009 |
| Aditya Balasubramaniam | aditya@gmail.com | aditya123 | MCA2026010 |

---

## 🛣️ Complete User Flows

```
Register → Login → Dashboard
Login → Dashboard
Login → Forgot Password → OTP → Reset Password → Login → Dashboard
```

---

## 🔮 Future Enhancements (MongoDB-Ready)

When you're ready to add persistence, swap the in-memory model with:

```bash
npm install mongoose bcryptjs jsonwebtoken nodemailer
```

The `Student.js` model follows the same interface so the controller needs zero changes — just swap `students[]` for `mongoose.model(...)`.

---

## 🎨 Tech Stack

- **Frontend**: React 18, React Router DOM v6, CSS3 (custom design system)
- **Backend**: Node.js, Express.js, CORS, dotenv
- **Future**: MongoDB, Mongoose, JWT, bcrypt, Nodemailer
