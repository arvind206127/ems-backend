# Employee Management System (EMS Pro)

A full-stack **MERN** (MongoDB, Express.js, React, Node.js) Employee Management System featuring role-based JWT authentication, an **Admin Dashboard** for complete workforce CRUD management, and an **Employee Self-Service Portal**.

---

## ✨ Features

### 1. Authentication & Security
- JWT-based authentication (`POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me`)
- Password hashing with `bcryptjs`
- Role-based route protection (`admin` vs `employee`)
- Express security middleware (`helmet`, `cors`, `express-rate-limit`, `express-validator`)

### 2. Admin Dashboard (`/admin`)
- **Overview & Analytics**: Total Employees, Active Employees, Inactive Employees, Active vs Inactive ratio bar, Department breakdown, and Recent Employees
- **All Employees** (`/admin/employees`): Search by name/email/ID, filter by department & status, pagination, and **Export CSV**
- **Active / Inactive Management** (`/admin/status`): Dedicated tabs with 1-click status toggle (`Active` ↔ `Inactive`)
- **Add Employee** (`/admin/employees/add`): Full-page form with optional portal login password creation
- **Edit Employee** (`/admin/employees/:id/edit`): Update employee details in MongoDB
- **View Employee Details** (`/admin/employees/:id`): Complete personal & employment profile
- **Delete Employee**: Confirmation modal with database cleanup

### 3. Employee Dashboard (`/employee`)
- **My Dashboard** (`/employee`): Welcome hero banner, Department, Designation, Joining Date, Employment Status, Company Tenure, and Employment Timeline
- **My Profile** (`/employee/profile`): Account identity + self-service update for Phone Number & Address (`PUT /api/employees/me`)
- **My Details** (`/employee/details`): Complete work, salary, tenure, and contact breakdown

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, React Router 7, Tailwind CSS v4, Axios, Lucide React, React Hot Toast, date-fns
- **Backend**: Node.js, Express 5, Mongoose 9, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `express-validator`
- **Database**: MongoDB Atlas (`ems_db` with `users` and `employees` collections)
- **Deployment**: Render (`backend/render.yaml`) & Vercel (`frontend/vercel.json`)

---

## 📁 Project Structure

```text
EMS/
├── backend/
│   ├── config/db.js              # MongoDB Atlas connection
│   ├── controllers/              # Auth, Employee & Dashboard controllers
│   ├── database/seed.js          # Database seeder (Admin + sample employees)
│   ├── middleware/               # Auth, error handler, validation
│   ├── middlewares/rateLimiter.js
│   ├── models/                   # User & Employee Mongoose schemas
│   ├── routes/                   # REST API routes
│   ├── render.yaml               # Render deployment blueprint
│   ├── server.js                 # Express app entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/           # Sidebar, Header, StatsCard, Modals, Layout
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/                # Admin & Employee panel pages
│   │   ├── services/             # Axios API services
│   │   └── utils/                # Constants & date/currency/tenure helpers
│   ├── vercel.json               # Vercel SPA rewrite & build config
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Local Setup & Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd EMS
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:
```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/ems_db?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

Seed the database with Admin and sample Employee accounts:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```
> Backend runs on `http://localhost:5001`

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
> Frontend runs on `http://localhost:5173`

*(Optional)* Create `frontend/.env` if connecting to a custom backend URL:
```env
VITE_API_URL=http://localhost:5001/api
```

---

## 🔑 Demo Credentials (after running `npm run seed`)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@ems.com` | `admin123` |
| **Employee** | `rahul@ems.com` | `emp123` |

---

## 📡 REST API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | API health check |
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Login & receive JWT |
| `GET` | `/api/auth/me` | Private | Get current authenticated user |
| `GET` | `/api/dashboard/stats` | Admin | Get workforce & department stats |
| `GET` | `/api/employees` | Admin | Get all employees (search, filter, paginate) |
| `POST` | `/api/employees` | Admin | Create new employee |
| `GET` | `/api/employees/:id` | Admin | Get single employee details |
| `PUT` | `/api/employees/:id` | Admin | Update employee record |
| `DELETE` | `/api/employees/:id` | Admin | Delete employee record |
| `GET` | `/api/employees/me` | Employee | Get logged-in employee profile |
| `PUT` | `/api/employees/me` | Employee | Update own phone & address |

---

## 🚀 Deployment

### Backend on Render
1. Push the repository to GitHub.
2. Create a **New Web Service** on Render pointing to `backend/` (uses `backend/render.yaml`).
3. Add environment variables in Render Dashboard: `MONGODB_URI` and `FRONTEND_URL`.

### Frontend on Vercel
1. Import the repository on Vercel with Root Directory set to `frontend` (uses `frontend/vercel.json`).
2. Add environment variable: `VITE_API_URL=https://<your-render-service>.onrender.com/api`.
3. Deploy!
