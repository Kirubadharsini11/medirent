# MediRent

**Connecting Hospitals. Maximizing Healthcare Resources.**

MediRent is a MERN (MongoDB, Express, React, Node) medical equipment rental & resource management platform that connects Hospitals/Clinics, Equipment Suppliers, and Admins in a single portal — plus a unique **Healthcare Equipment Exchange Network (HEEN)** letting hospitals rent idle equipment directly to other hospitals.

---

## Tech Stack

- **Frontend:** React 18 (JavaScript), React Router v6, Axios, plain CSS (no framework)
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Auth:** JWT + bcrypt, role-based access control
- **Uploads:** Multer (local `server/uploads/`)

---

## Project Structure

```
medirent/
├── server/                # Express + MongoDB API
│   ├── config/            # db connection
│   ├── controllers/       # route handlers
│   ├── middleware/        # auth, error, upload
│   ├── models/            # Mongoose schemas
│   ├── routes/            # REST endpoints
│   ├── utils/             # helpers (jwt, seed)
│   ├── uploads/           # uploaded images
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── client/                # React frontend
    ├── public/
    ├── src/
    │   ├── components/    # reusable UI
    │   ├── context/       # AuthContext
    │   ├── hooks/
    │   ├── layouts/       # role dashboards shell
    │   ├── pages/         # auth, hospital, supplier, admin, heen
    │   ├── services/      # axios api
    │   ├── css/           # plain CSS
    │   └── utils/
    └── package.json
```

---

## Quick Start

### 1. Prerequisites
- Node.js 18+
- MongoDB 6+ running locally (or a MongoDB Atlas URI)

### 2. Backend

```bash
cd server
cp .env.example .env       # edit MONGO_URI / JWT_SECRET
npm install
npm run seed               # optional: creates admin + sample data
npm run dev                # starts on http://localhost:5000
```

Default seeded users:
| Role     | Email                  | Password    |
|----------|------------------------|-------------|
| Admin    | admin@medirent.io      | Admin@123   |
| Hospital | hospital@medirent.io   | Hospital@1  |
| Supplier | supplier@medirent.io   | Supplier@1  |

### 3. Frontend

```bash
cd client
npm install
npm start                  # http://localhost:3000
```

The React dev server proxies `/api/*` to `http://localhost:5000`.

---

## User Roles

1. **Hospital / Clinic** — search & rent equipment, track rentals, list idle equipment on HEEN, return / extend.
2. **Supplier** — manage inventory, approve/reject rental requests, invoices, maintenance.
3. **Admin** — approve users, manage categories, view analytics, moderate everything.

---

## Feature Coverage

- JWT auth (register / login / forgot / reset / change password / profile)
- Role-based protected routes (frontend + backend middleware)
- Equipment CRUD, search, filters (category, price, condition, location, availability)
- Rental request lifecycle: Pending → Approved/Rejected → Out for Delivery → Delivered → Active → Return Requested → Completed
- Invoices (auto-generated on approval)
- Maintenance scheduling & history
- Reviews & ratings
- Notifications (in-app)
- **HEEN**: hospital-listed idle equipment, hospital-to-hospital rental workflow
- Admin analytics dashboard (revenue, utilization, top suppliers, most rented)

---

## REST API (summary)

Base URL: `http://localhost:5000/api`

| Group          | Route                                    |
|----------------|------------------------------------------|
| Auth           | `POST /auth/register` `POST /auth/login` `POST /auth/forgot` `POST /auth/reset` `PUT /auth/change-password` `GET/PUT /auth/me` |
| Users (admin)  | `GET/PATCH/DELETE /users` `PATCH /users/:id/status` |
| Categories     | `GET /categories` `POST/PUT/DELETE /categories/:id` (admin) |
| Equipment      | `GET /equipment` `GET /equipment/:id` `POST/PUT/DELETE /equipment` (supplier) |
| Rentals        | `POST /rentals` `GET /rentals` `PATCH /rentals/:id/status` `POST /rentals/:id/return` `POST /rentals/:id/extend` |
| Exchange (HEEN)| `GET/POST /exchange` `POST /exchange/:id/request` `PATCH /exchange/:id/approve` |
| Invoices       | `GET /invoices` `GET /invoices/:id` |
| Maintenance    | `GET/POST /maintenance` `PATCH /maintenance/:id` |
| Reviews        | `POST /reviews` `GET /reviews/equipment/:id` |
| Notifications  | `GET /notifications` `PATCH /notifications/:id/read` |
| Analytics      | `GET /analytics/admin` `GET /analytics/supplier` `GET /analytics/hospital` |

Every mutating endpoint requires `Authorization: Bearer <jwt>`.

---

## Security

- Passwords hashed with bcrypt (10 rounds)
- JWT signed with `JWT_SECRET`, 7-day expiry
- Role guard middleware (`requireRole('admin' | 'supplier' | 'hospital')`)
- Server-side input validation (express-validator)
- CORS restricted to `CLIENT_ORIGIN`
- Helmet enabled

---

## Notes

- File uploads land in `server/uploads/` and are served at `/uploads/*`.
- The frontend uses plain CSS with CSS variables in `client/src/css/theme.css` — teal + slate palette.
- No CSS frameworks, no Redux, no TypeScript — as specified.

---

## License

MIT
