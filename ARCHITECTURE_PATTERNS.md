# MediRent Architecture Patterns & Conventions

*AI Agent Reference Guide for consistent feature development*

---

## 1. API Structure & Conventions

### Route Organization
- **By Resource** (RESTful): `/api/{resource}` routes
- Pattern: one route file per entity (auth, users, equipment, rentals, invoices, etc.)
- Routes mounted at `app.use('/api/{resource}', require('./routes/{resource}.routes'))`

```
Routes:
/api/auth          → auth.routes.js
/api/equipment     → equipment.routes.js
/api/rentals       → rental.routes.js
/api/invoices      → invoice.routes.js
(+ categories, exchange, notifications, reviews, analytics, maintenance)
```

### Authentication Pattern
- **Token Delivery**: JWT stored in `localStorage` as `medirent_token`
- **Token Format**: `Bearer <token>` in `Authorization` header
- **Middleware Placement**: `requireAuth` applied per-route (not globally on resource)
- **Token Composition**: JWT encodes `{ id: user._id, role: user.role }`, signed with `JWT_SECRET`, expires in `7d`
- **Frontend Interception**: Axios interceptor adds token on every request; auto-logout on 401

Example (auth.routes.js):
```javascript
router.get('/me', requireAuth, c.me);           // protected
router.post('/login', c.login);                 // public
```

### Authorization Pattern
- **Role-Based Access**: `requireRole(...roles)` middleware after `requireAuth`
- **Roles**: `['hospital', 'supplier', 'admin']`
- **Owner Checks**: Hard-coded in controllers (compare `String(eq.owner) === String(req.user._id)`)
- **Status Blocking**: Users with `status === 'suspended'` blocked in auth middleware; checked at login

Example (equipment.controller.js):
```javascript
if (String(eq.owner) !== String(req.user._id) && req.user.role !== 'admin')
  return res.status(403).json({ message: 'Forbidden' });
```

### Error Handling
- **Convention**: All controllers wrap logic in try/catch, call `next(err)`
- **Error Middleware**: Extracts `err.status` or `err.statusCode` (default 500)
- **Response Format**: `{ message: 'string', stack?: 'string (dev only)' }`
- **404 Handling**: Custom `notFound` middleware returns `{ message: 'Route not found: ...' }`
- **Validation**: `express-validator` errors returned as `{ errors: errs.array() }`

Example (auth.controller.js):
```javascript
const errs = validationResult(req);
if (!errs.isEmpty()) return res.status(400).json({ errors: errs.array() });
```

### Naming Conventions
- **Files**: `{entity}.controller.js`, `{entity}.routes.js`, `{Entity}.js` (model)
- **Exports**: Controllers use `exports.actionName = async (req, res, next) => { ... }`
- **Response Keys**: `{ item: {...} }` for single, `{ items: [...], total, page, pages }` for lists
- **Pagination**: Query params `page`, `limit`; response includes `pages = Math.ceil(total / limit)`

### Input Validation
- Uses `express-validator` (body) on routes
- Examples: `body('email').isEmail()`, `body('role').isIn(['hospital', ...])`, `body('password').isLength({ min: 6 })`
- Sanitization: Controllers use allowed-list approach (extract only safe fields before update)

```javascript
const allowed = ['name', 'phone', 'address'];
const patch = {};
for (const k of allowed) if (req.body[k] !== undefined) patch[k] = req.body[k];
```

### Response Status Codes
| Code | Scenario |
|------|----------|
| 200 | Success (GET, PATCH, PUT, POST without creation) |
| 201 | Created (POST with new resource) |
| 400 | Validation error, bad request |
| 401 | Missing/invalid token |
| 403 | Valid token but insufficient permissions (role/owner check) |
| 404 | Resource not found |
| 409 | Conflict (e.g., email already used) |
| 500 | Uncaught error (auto-handled) |

---

## 2. Frontend Patterns

### State Management
- **Approach**: React Context API only (no Redux)
- **Contexts**:
  1. `AuthContext` — user, login, register, logout, loading, updateUser
  2. `ToastContext` — global toast notifications (success, error)
- **Persistence**: User & token stored in `localStorage` (`medirent_user`, `medirent_token`)
- **Initialization**: Auth state hydrated on app mount (API call to `/auth/me` if token exists)

AuthContext pattern:
```javascript
const [user, setUser] = useState(() => {
  const raw = localStorage.getItem('medirent_user');
  return raw ? JSON.parse(raw) : null;
});
```

### Component Organization
- **Functional Only**: All components are React functional components with hooks
- **Hook Usage**: `useState`, `useEffect`, `useContext`, custom hooks like `useAuth`, `useToast`
- **Component Types**:
  - **Pages**: Full page view (mounted via React Router)
  - **Layouts**: Shell/wrapper (e.g., `DashboardLayout` with sidebar)
  - **Components**: Reusable UI pieces (e.g., `ProtectedRoute`)

### API Service Pattern
- **Location**: `src/services/api.js`
- **Engine**: Axios instance with custom configuration
- **Interceptors**: 
  - **Request**: Adds JWT token from localStorage
  - **Response**: Catches 401 and auto-redirects to login if not already there
- **Base URL**: Defaults to `/api` (client proxies to 5000 in dev)
- **Timeout**: 15 seconds

```javascript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('medirent_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

### Routing Structure
- **Role-Based Nesting**: Each role has its own route subtree
- **Dispatch Route**: `/app` routes to role-specific dashboard
- **Protected Routes**: Wrapper component checks `user.role` and redirects if unauthorized
- **Pattern**:
  ```
  /hospital/dashboard
  /hospital/equipment
  /hospital/rentals
  
  /supplier/dashboard
  /supplier/inventory
  /supplier/rentals
  
  /admin/dashboard
  /admin/users
  /admin/categories
  ```

ProtectedRoute implementation:
```javascript
export default function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="center-loader">...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
}
```

### Toast Notifications
- **Pattern**: `useToast()` hook in any component
- **API**: `toast(message, type)`, `success(msg)`, `error(msg)`
- **Auto-Dismiss**: 3.2 seconds
- **Types**: `'success'`, `'error'`, `'default'`

Usage:
```javascript
const { success, error } = useToast();
success('Equipment updated!');
error('Failed to save');
```

### Form Patterns
- **State**: Individual `useState` for each field
- **Submission**: `onSubmit` calls API via `api.post()` or `api.patch()`, handle errors with try/catch
- **Error Display**: Show validation errors in UI or via toast

---

## 3. Database / Mongoose Patterns

### Schema Patterns Observed

#### Timestamps
All primary models include `{ timestamps: true }`:
```javascript
{ timestamps: true }  // adds createdAt, updatedAt
```

#### Reference vs Embedded
- **References (ObjectId)**: Used for one-to-many and many-to-many (Equipment → Category, Rental → Equipment/Renter)
- **Embedded**: Used for single-document arrays (Rental.timeline, Equipment.specifications)

#### Common Fields
| Field | Type | Pattern | Example |
|-------|------|---------|---------|
| status | String enum | Most entities have status field | User: `['pending', 'active', 'suspended']` |
| owner / renter | ObjectId ref | Ownership/relationship | Equipment.owner → User |
| timestamps | Date pair | createdAt, updatedAt | Auto-managed by Mongoose |
| rating | Object | Denormalized rating on item | `{ ratingAvg, ratingCount }` |

#### Enums
```javascript
role: { type: String, enum: ['hospital', 'supplier', 'admin'], required: true }
status: { type: String, enum: ['active', 'inactive'], default: 'active' }
condition: { type: String, enum: ['new', 'excellent', 'good', 'fair'], default: 'good' }
```

### Key Model Examples

**User Schema**:
```javascript
{
  name, email (unique, lowercase, trim), password, role, phone, address, city,
  organizationName, licenseNumber, status, avatar, resetToken, resetTokenExpires,
  timestamps
}
```

**Equipment Schema**:
```javascript
{
  name, category (ref), description, specifications (Map), images (array),
  pricePerDay, quantity, available, condition, location, warranty,
  maintenanceCertificate, owner (ref), ownerType, ratingAvg, ratingCount,
  status, timestamps,
  index: full-text on [name, description, location]
}
```

**Rental Schema**:
```javascript
{
  equipment (ref), renter (ref), owner (ref), ownerType,
  quantity, startDate, endDate, days, pricePerDay, totalAmount,
  emergency, notes, status (multi-state enum), isExchange,
  damageReport, timeline (embedded array of status updates),
  timestamps
}
```

### Populate Patterns
- **Selective Population**: Specify fields to include:
  ```javascript
  .populate('category owner', 'name organizationName city')  // only certain fields
  ```
- **Nested Population**: Not heavily used; single-level is the pattern
- **Post-Query Sanitization**: Controllers remove sensitive fields (e.g., password) after fetch

### Password Hashing
- **Library**: bcryptjs (v2.4.3)
- **Pre-Save Hook**: Automatically hashes password on save if modified
- **Comparison**: `user.comparePassword(plainPassword)` method (Bcrypt)

```javascript
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
```

### Indexes
- **Full-Text Search**: Equipment model has text index on `[name, description, location]`
- **Unique Indexes**: `email` on User (enforced via schema)

---

## 4. Development Workflow

### Build & Run Commands

**Backend**:
```bash
npm run dev    # runs with nodemon (watches for changes)
npm start      # runs once
npm run seed   # populates MongoDB with admin/sample data
```

**Frontend**:
```bash
npm start      # runs on port 3000, proxies /api to localhost:5000
npm build      # creates production bundle
npm test       # runs tests (configured in package.json)
```

### Environment Setup

**.env (Server)**:
```
MONGO_URI=mongodb://localhost:27017/medirent  (or Atlas URI)
JWT_SECRET=your-secret-key
JWT_EXPIRES=7d
CLIENT_ORIGIN=http://localhost:3000
PORT=5000
NODE_ENV=development
```

**.env (Client)**:
```
REACT_APP_API_URL=/api  (or http://localhost:5000/api for external)
```

### Proxy Configuration
- **Client Package.json**: `"proxy": "http://localhost:5000"`
- **Effect**: `/api/*` requests from React dev server redirect to backend at 5000
- **Why**: Avoids CORS headers in development; production uses same origin

### Seed Data
- **Location**: `server/utils/seed.js`
- **Run**: `npm run seed`
- **Creates**: 
  - 1 admin user: `admin@medirent.io` / `Admin@123`
  - 1 hospital user: `hospital@medirent.io` / `Hospital@1`
  - 1 supplier user: `supplier@medirent.io` / `Supplier@1`
  - Sample categories, equipment, rentals

### Database Connection
- **Method**: Mongoose `connectDB()` in `config/db.js`
- **Timing**: Connection established before server starts listening
- **Error Handling**: Logs connection status; app won't start if DB fails

```javascript
connectDB().then(() => {
  app.listen(PORT, () => console.log(`✅ MediRent API on http://localhost:${PORT}`));
});
```

---

## 5. Potential Pitfalls & Patterns to Follow

### Auth/Role-Checking Pitfalls

❌ **Mistake**: Relying only on frontend role checks
✅ **Pattern**: Always verify role in backend middleware; frontend check is UX only

❌ **Mistake**: Comparing Object IDs with `===`
✅ **Pattern**: Convert to string: `String(eq.owner) === String(req.user._id)`

❌ **Mistake**: Blocking based on ownership without admin override
✅ **Pattern**: `if (owner !== current && !admin)` — admins can manage anything

### Validation Pitfalls

❌ **Mistake**: Accepting `req.body` directly in updates
✅ **Pattern**: Use allowed-list to whitelist safe fields:
```javascript
const allowed = ['name', 'phone', 'address'];
const patch = {};
for (const k of allowed) if (req.body[k] !== undefined) patch[k] = req.body[k];
```

❌ **Mistake**: Not validating required fields in POST
✅ **Pattern**: Use `express-validator` on routes; validate at request entry

### Data Validation Patterns

- **Email**: `body('email').isEmail()` and check uniqueness in controller
- **Password**: `body('password').isLength({ min: 6 })`
- **Enums**: `body('role').isIn(['hospital', 'supplier', 'admin'])`
- **Numbers**: `body('quantity').isInt({ min: 1 })`

### State Management Pitfalls

❌ **Mistake**: Mutating Context state directly
✅ **Pattern**: Use setter functions; update localStorage alongside state

❌ **Mistake**: Not handling loading state
✅ **Pattern**: Show loader while hydrating auth on mount

### API Response Pitfalls

❌ **Mistake**: Inconsistent response shape (sometimes `data`, sometimes `item`)
✅ **Pattern**: 
- Single resource: `{ item: {...} }`
- Multiple: `{ items: [...], total, page, pages }`
- Error: `{ message: 'string', errors?: [...] }`

❌ **Mistake**: Sending sensitive data (passwords, tokens)
✅ **Pattern**: Sanitize before response:
```javascript
const sanitize = (u) => {
  const o = u.toObject?.() || u;
  delete o.password;
  delete o.resetToken;
  return o;
};
```

### Rental Status Flow Pitfalls

❌ **Mistake**: Allowing invalid status transitions
✅ **Pattern**: Rental status is strictly ordered:
```
pending → approved/rejected
        → out_for_delivery → delivered → active
        → return_requested → completed
        → cancelled
```

Status updates should validate the current state before transitioning.

### Middleware Ordering Pitfalls

❌ **Mistake**: Placing error handler before routes
✅ **Pattern**: Mount routes first, then error handlers last:
```javascript
app.use(helmet(), cors(), express.json(), morgan('dev'));
app.use('/api/auth', authRoutes);
// ... more routes
app.use(notFound);      // 404
app.use(errorHandler);  // catch all errors
```

### File Upload Pitfalls

❌ **Mistake**: Not validating file types/sizes
✅ **Pattern**: Use Multer middleware (`middleware/upload.js`) on upload routes; verify MIME type and size before saving

❌ **Mistake**: Storing files with original name
✅ **Pattern**: Use Multer's filename generation to avoid collisions; store as `/uploads/{filename}`

### Frontend Form Pitfalls

❌ **Mistake**: Not clearing loading state on error
✅ **Pattern**: Use try/catch/finally; always clear loading regardless of outcome

❌ **Mistake**: Not showing validation errors from API
✅ **Pattern**: Display `error.response?.data?.errors` or `error.response?.data?.message` to user

### Common Feature-Add Mistakes

When adding a new endpoint:
1. ❌ Forget to add `requireAuth` → endpoint is public by accident
2. ❌ Forget role check → any authenticated user can access
3. ❌ Forget to sanitize response → sensitive fields leak
4. ❌ Forget to handle 404 → return 500 instead
5. ❌ Inconsistent response shape → frontend can't parse reliably

When adding a new model:
1. ❌ Forget `timestamps` → createdAt/updatedAt missing
2. ❌ Use wrong ref type → population fails silently
3. ❌ Forget to index searchable fields → queries slow down
4. ❌ Store denormalized data wrong → data gets out of sync

---

## Quick Reference: Adding a New Feature

### Backend New Entity
```javascript
// 1. Create model/Entity.js with schema (include timestamps)
// 2. Create routes/entity.routes.js (apply requireAuth at top)
// 3. Create controllers/entity.controller.js (wrap in try/catch, sanitize response)
// 4. Add to server.js: app.use('/api/entity', require('./routes/entity.routes'));
// 5. Test with Postman; verify auth checks work
```

### Frontend New Page
```javascript
// 1. Create pages/folder/Page.js
// 2. Import in App.js
// 3. Add route: <Route path="/role/page" element={<ProtectedRoute roles={['role']}><Page /></ProtectedRoute>} />
// 4. Use useAuth() to check user context
// 5. Use api service for API calls; handle errors with useToast()
```

---

## Summary Table: Architecture Decisions

| Area | Decision | Rationale |
|------|----------|-----------|
| State Mgmt | Context API | Simple, no extra deps; sufficient for this scale |
| DB | MongoDB + Mongoose | Flexible schema; easy to iterate |
| Auth | JWT + localStorage | Stateless; standard for SPAs |
| API Style | RESTful + try/catch | Familiar; error handling centralized |
| Validation | express-validator | Built-in; composable rules |
| CSS | Plain CSS | No framework bloat; custom theme.css |
| Uploads | Multer + local fs | Simple; prod should use S3 |
| Roles | 3-tier (hospital, supplier, admin) | Clear domain separation; easy to extend |

