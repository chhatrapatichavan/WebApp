# Sweetshop.com – Order Management & Authentication Implementation Plan

## Repository Research

**Current state of the project:**

- **Stack:** Pure static frontend — HTML5 (inline CSS in `<style>`), Vanilla JavaScript (ES6+). No frameworks, no build tools.
- **Backend:** **None.** No Node/Express, no PHP, no Python, no API server.
- **Database:** **None.** Only `localStorage` is used for the shopping cart (`sweetshopCart` key).
- **Authentication:** **None.** No user accounts, no sessions.
- **Existing files:**
  - [home index.html](file:///c:/Users/CHHATRAPATI/Downloads/SweetshopPROJECT1/home%20index.html) — homepage with product grid, rate list, and the `#Order_online` order form inside `#frm_box`.
  - [sweets.html](file:///c:/Users/CHHATRAPATI/Downloads/SweetshopPROJECT1/sweets.html) — sweets catalog.
  - [bakeries.html](file:///c:/Users/CHHATRAPATI/Downloads/SweetshopPROJECT1/bakeries.html) — bakeries catalog.
  - [script.js](file:///c:/Users/CHHATRAPATI/Downloads/SweetshopPROJECT1/script.js) — product DB, cart, search, Buy-Now buttons, basic order-form validation (uses a single notification, not per-field errors), and a demo order-confirmation modal.
  - `chavan/` — product images.
- **Theme:** Blue (`#0066cc`, `#004499`), white, black. Must be preserved.
- **Environment:** Node.js v22.14.0 + npm 10.9.2 available.

**Key constraint (from the user):** No dummy authentication, no pretending orders are saved. Since no backend exists, a real backend must be set up before any real auth/order feature can be claimed as working.

## Architecture Decision

To satisfy "real auth + real order storage + no plain-text passwords + backend validation + user-specific data access" without relying on external paid services, we will add a **local Node.js + Express backend** with **SQLite** (`better-sqlite3`) as the real database, **bcryptjs** for password hashing, and **JWT** for sessions. The frontend will call the backend via `fetch`.

- Backend serves the static frontend files too (single origin → no CORS issues in production).
- Passwords are hashed with bcrypt and stored in SQLite — never in localStorage.
- Sessions use a JWT stored in `httpOnly` cookies (secure flag on HTTPS) — not exposed to JS.
- All sensitive operations (create order, update profile, change password, list orders) validate the JWT on the backend and enforce `user_id` ownership.
- Payment methods offered: Cash on Delivery (COD), UPI, Credit/Debit Card. No real payment gateway is integrated (that requires a real merchant account with Razorpay/Stripe); the chosen method is stored with the order, and COD is the only "actually fulfilled" path without third-party credentials. This is clearly communicated.

## Files and Modules

### New backend files
- `server.js` — Express app, static file serving, API routes, JWT cookie middleware, SQLite init.
- `package.json` — dependencies: express, better-sqlite3, bcryptjs, jsonwebtoken, cookie-parser.
- `data/` — SQLite database file (gitignored conceptually) created at runtime.

### New frontend pages (blue/white/black theme, matching existing style)
- `login.html` — email + password, show/hide password, remember-me, forgot password, link to signup.
- `signup.html` — full name, email, mobile, password, confirm password; validation + strength meter.
- `profile.html` — view/edit name/email/mobile, manage delivery addresses, change password, logout.
- `orders.html` — My Orders table (order id, date, products, qty, total, payment, status) filtered to logged-in user.
- `order-success.html` — order confirmation page with order id and details.

### Modified frontend files
- `script.js` — rewrite order flow: Buy Now → save pending order to sessionStorage → auth check → redirect to login if needed (with return URL) → delivery details → order summary → payment → POST to backend → order-success page. Add per-field validation, duplicate-submit guard, processing state. Add auth-state helpers (get current user from `/api/me`). Update header rendering based on auth state.
- `home index.html` — inject per-field error spans in the order form; add a hidden/dynamic auth-aware header area; keep all existing content/images/prices intact.
- `sweets.html` & `bakeries.html` — same header/auth updates; Buy Now buttons route through the new flow.

### Shared frontend helpers
- A small `auth.js` (loaded on every page) that fetches `/api/me` on load and renders the correct header (Login/Sign Up vs My Account/My Orders/Logout).

## Implementation Steps (dependency-ordered)

1. **Backend scaffolding** — `package.json`, install deps, `server.js` with static serving + SQLite schema (`users`, `addresses`, `orders`, `order_items`) and JWT secret from env.
2. **Auth API** — `POST /api/signup` (validate, hash pw, create user), `POST /api/login` (verify, set httpOnly JWT cookie), `POST /api/logout` (clear cookie), `GET /api/me` (return current user from JWT), `POST /api/forgot-password` (returns a reset code/token; stored hashed, with expiry — emailed only if an email service is configured, otherwise returned for local demo only after noting the limitation).
3. **Profile API** — `GET /api/profile` (user + addresses), `PUT /api/profile` (name/email/mobile, enforce unique email), `PUT /api/change-password` (verify old, hash new), `POST /api/addresses`, `PUT /api/addresses/:id`, `DELETE /api/addresses/:id` (all scoped to user).
4. **Orders API** — `POST /api/orders` (validate, create order + items, generate unique order id, status `Pending`), `GET /api/orders` (user's orders only), `GET /api/orders/:id` (user's order only).
5. **Shared auth header** — `auth.js` renders header nav; load in all pages.
6. **Phase 1 — Order form validation** — per-field error spans, 10-digit Indian mobile regex, quantity > 0, real-time error clearing, disable submit while processing, duplicate-submit guard, success/error messages.
7. **Phase 2 — Order flow** — Buy Now stores pending order; auth gate; after login resume from sessionStorage; delivery details → summary → payment → `POST /api/orders` → redirect to `order-success.html`.
8. **Phase 3 — Signup page** — form with all validations, password strength, match check, duplicate-email check (backend enforces uniqueness), success/error messages, redirect to login.
9. **Phase 4 — Login page** — email/password, show/hide toggle, remember-me (longer JWT expiry), forgot password flow, error handling, redirect to `returnUrl` or home.
10. **Phase 5 — Profile page** — view/edit details, address CRUD, change password, logout.
11. **Phase 6 — My Orders page** — fetch `/api/orders`, render table with all statuses; users see only their own.
12. **Phase 7 — Header/nav** — Login/Sign Up when out; My Account (→ profile), My Orders, Logout when in; keep responsive design.
13. **Phase 8 — Security hardening** — bcrypt hashing, httpOnly cookies, backend validation on all write endpoints, ownership checks, no secrets in frontend, rate-limit login (express-rate-limit).
14. **Phase 9 — Testing** — run backend, test each flow manually + via curl/fetch: empty form, invalid mobile, valid order, signup, duplicate signup, login valid/invalid, logout, profile update, forgot password, my orders, login-to-order continuation, responsive behavior.

## Dependencies and Considerations

- `express`, `better-sqlite3`, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `express-rate-limit`. Install via npm.
- `better-sqlite3` is a native module; it must compile on Windows. If it fails, fallback to `sql.js` (pure-WASM SQLite) — but try `better-sqlite3` first as it's synchronous and simpler.
- JWT secret loaded from `process.env.JWT_SECRET` with a dev fallback (clearly marked as dev-only).
- The frontend is served from the same Express server (`express.static`), so fetch calls use relative URLs (`/api/...`) — no CORS.
- Existing `localStorage` cart is kept for the guest cart; once an order is created via the backend, the relevant cart items are cleared.
- The original `script.js` order-confirmation modal is replaced by the real `order-success.html` page, but the cart/notification helpers remain.
- Color theme (`#0066cc` / white / black) and all existing product images, prices, and content are preserved exactly.

## Validation

- Start backend: `node server.js`, open `http://localhost:3000/`.
- Smoke tests:
  - Empty order form → per-field errors shown.
  - Invalid mobile (e.g., `123`) → "Please enter a valid 10-digit mobile number".
  - Valid form → order created, unique order id, success page.
  - Signup with existing email → duplicate error.
  - Login with wrong password → error; correct → session set, header changes.
  - Logout → cookie cleared, header reverts.
  - Profile update → reflects on reload.
  - Change password with wrong old password → error; correct → success.
  - My Orders → only current user's orders.
  - Buy Now while logged out → redirect to login, then continue to order with product preserved.
  - Responsive: resize to mobile widths, header wraps, forms stack.
- Run `GetDiagnostics` / `node --check server.js` for syntax.

## Risks

- **`better-sqlite3` native build failure on Windows:** fallback to `sql.js` (pure JS) with a JSON-persisted database, or `node:sqlite` built-in (Node 22 has experimental `node:sqlite`). Use `node:sqlite` as primary since Node 22 is available.
- **Forgot-password email:** without a configured SMTP/email API, the reset token cannot be emailed. Mitigation: the endpoint generates and (in dev only) returns the reset code in the response, with a clear note that production requires an email service (e.g., Nodemailer + SMTP, or Resend/SendGrid). Never hardcode email credentials.
- **Payment gateway:** no real payment processor is integrated. Payment method is recorded; COD is the only no-credential option. Document this clearly; integrating Razorpay/Stripe requires merchant credentials and is out of scope without them.
- **JWT secret in dev fallback:** must be overridden in production via env var. Not committed with a real value.
- **Session persistence across pages:** using httpOnly cookies set by the same-origin server works; if the user opens `file://` pages directly, cookies won't be set — they must use the Express server URL.
