# EMS Pro — Backend API

Node.js + Express + MongoDB Atlas REST API for the **Employee Management System (EMS Pro)**.

## ✨ Features

- **JWT Authentication** (`register`, `login`, `me`, `logout`) with `bcryptjs` password hashing
- **Role-Based Access Control** (`admin` & `employee`)
- **Employee CRUD** (Create, Read, Update, Delete) with search, department/status filtering, and pagination
- **Employee Self-Service** (`GET /api/employees/me` & `PUT /api/employees/me`)
- **Admin Dashboard Analytics** (`GET /api/dashboard/stats` — total, active, inactive, department breakdown, recent employees)
- **Security & Validation**: `helmet`, `cors`, `express-rate-limit`, `express-validator`, centralized error handling

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express 5
- **Database**: MongoDB Atlas + Mongoose 9
- **Auth**: `jsonwebtoken`, `bcryptjs`
- **Security**: `helmet`, `cors`, `express-rate-limit`, `express-validator`

---

## ⚙️ Environment Variables

Create a `.env` file in `backend/` (see `.env.example`):

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/ems_db?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Seed Admin + Sample Employees into MongoDB Atlas
npm run seed

# Start development server (nodemon)
npm run dev

# Or start in production mode
npm start
```

Server runs on `http://localhost:5001`.

### Default Seeded Accounts
- **Admin**: `admin@ems.com` / `admin123`
- **Employee**: `rahul@ems.com` / `emp123`

---

## 📡 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Health check |
| `POST` | `/api/auth/register` | Public | Register user |
| `POST` | `/api/auth/login` | Public | Login & get JWT |
| `GET` | `/api/auth/me` | Private | Current user info |
| `GET` | `/api/dashboard/stats` | Admin | Workforce & department stats |
| `GET` | `/api/employees` | Admin | List employees (search/filter/paginate) |
| `POST` | `/api/employees` | Admin | Create employee (+ optional login account) |
| `GET` | `/api/employees/:id` | Admin | Get employee by ID |
| `PUT` | `/api/employees/:id` | Admin | Update employee |
| `DELETE` | `/api/employees/:id` | Admin | Delete employee |
| `GET` | `/api/employees/me` | Employee | Get own employee profile |
| `PUT` | `/api/employees/me` | Employee | Update own phone & address |

---

## ☁️ Deployment (Render)

Configured via [`render.yaml`](./render.yaml):
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Health Check Path**: `/api/health`
- Set `MONGODB_URI` and `FRONTEND_URL` in Render Environment Variables.
