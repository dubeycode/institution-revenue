#  Coaching Institute Fee Management System

A full-stack web application for managing student fees, payments, and analytics for coaching institutes. Built with **Next.js** on the frontend and **Express.js + MongoDB** on the backend.

---

##  Features

- **Admin Authentication** — Secure login with JWT-based auth
- **Student Management** — Add, view, edit, and delete student records
- **Fee & Payment Tracking** — Record payments and track outstanding balances
- **Dashboard & Analytics** — Visual charts and metrics for an at-a-glance overview
- **Responsive UI** — Clean, modern interface built with ShadCN UI and Tailwind CSS

---

## Tech Stack

| Layer      | Technology                                              |
| ---------- | ------------------------------------------------------- |
| Frontend   | Next.js 16, React 19, TypeScript, Tailwind CSS, ShadCN UI |
| Backend    | Node.js, Express.js                                     |
| Database   | MongoDB (Mongoose ODM)                                  |
| Auth       | JSON Web Tokens (JWT), bcryptjs                         |
| Validation | Zod                                                     |
| Charts     | Recharts                                                |

---

##  Project Structure

```
fee_managment/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Route handlers (auth, students, payments, dashboard)
│   ├── middleware/       # Auth guard, error handler, request validation
│   ├── models/          # Mongoose schemas (Admin, Student, Payment)
│   ├── routes/          # API route definitions
│   ├── utils/           # Validators & admin seeder
│   └── server.js        # App entry point
│
└── frontend/
    └── src/
        ├── app/         # Next.js pages (login, dashboard, students)
        ├── components/  # UI & feature components (ShadCN-based)
        ├── hooks/       # Custom React hooks
        ├── lib/         # Utility functions
        ├── services/    # API service layer (Axios)
        └── types/       # TypeScript type definitions
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **MongoDB** — local instance or [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

### 1. Clone the repository

```bash
git clone https://github.com/your-username/fee_managment.git
cd fee_managment
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

Seed the default admin account:

```bash
npm run seed
```

Start the server:

```bash
npm run dev
```

The API will be available at `http://localhost:5000`.

### 3. Set up the Frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file in the `frontend/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

---

##  API Endpoints

| Method | Endpoint               | Description            | Auth |
| ------ | ---------------------- | ---------------------- | ---- |
| POST   | `/api/auth/login`      | Admin login            | No   |
| POST   | `/api/auth/register`   | Register new admin     | No   |
| GET    | `/api/students`        | List all students      | Yes  |
| POST   | `/api/students`        | Add a new student      | Yes  |
| GET    | `/api/students/:id`    | Get student details    | Yes  |
| PUT    | `/api/students/:id`    | Update student         | Yes  |
| DELETE | `/api/students/:id`    | Delete student         | Yes  |
| GET    | `/api/payments`        | List all payments      | Yes  |
| POST   | `/api/payments`        | Record a payment       | Yes  |
| GET    | `/api/dashboard`       | Dashboard analytics    | Yes  |
| GET    | `/api/health`          | API health check       | No   |

---

## Live Link

https://institution-revenue.vercel.app/login


---

## 📄 License

This project is licensed under the **ISC License**.
