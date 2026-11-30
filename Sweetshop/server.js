// Sweetshop.com - Backend Server
// Real authentication + order storage with SQLite, bcrypt, JWT

const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'sweetshop_dev_secret_change_in_production';

const dataDir = path.join(__dirname, 'data');
require('fs').mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, 'sweetshop.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ---------- Schema ----------
db.exec(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    mobile TEXT,
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    label TEXT DEFAULT 'Home',
    full_address TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT UNIQUE NOT NULL,
    user_id INTEGER NOT NULL,
    customer_name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    delivery_address TEXT NOT NULL,
    payment_method TEXT NOT NULL,
    total_amount REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'Pending',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT NOT NULL,
    product_name TEXT NOT NULL,
    product_id TEXT,
    price REAL NOT NULL,
    quantity INTEGER NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);

CREATE TABLE IF NOT EXISTS password_resets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    used INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
);
`);

// ---------- Middleware ----------
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use(express.static(__dirname));

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { error: 'Too many login attempts. Please try again after 15 minutes.' }
});

function signToken(user, remember) {
    const expiresIn = remember ? '7d' : '1d';
    return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn });
}

function authRequired(req, res, next) {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: 'Authentication required' });
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (e) {
        res.clearCookie('token');
        return res.status(401).json({ error: 'Invalid or expired session' });
    }
}

// ---------- Helpers ----------
function generateOrderId() {
    const seq = (db.prepare('SELECT COUNT(*) AS c FROM orders').get().c || 0) + 1;
    return 'SW-' + new Date().getFullYear() + '-' + String(seq).padStart(6, '0');
}

// ---------- Auth Routes ----------
app.post('/api/signup', (req, res) => {
    const { full_name, email, mobile, password } = req.body || {};
    const errors = [];
    if (!full_name || !full_name.trim()) errors.push('Full name is required');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Valid email is required');
    if (!mobile || !/^\d{10}$/.test(mobile)) errors.push('10-digit mobile number is required');
    if (!password || password.length < 6) errors.push('Password must be at least 6 characters');

    if (errors.length) return res.status(400).json({ error: errors.join('. ') });

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
    if (existing) return res.status(409).json({ error: 'An account with this email already exists' });

    const hash = bcrypt.hashSync(password, 10);
    const info = db.prepare(
        'INSERT INTO users (full_name, email, mobile, password_hash) VALUES (?, ?, ?, ?)'
    ).run(full_name.trim(), email.toLowerCase(), mobile, hash);

    const user = db.prepare('SELECT id, full_name, email, mobile, created_at FROM users WHERE id = ?').get(info.lastInsertRowid);
    const token = signToken(user, false);
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    });
    res.status(201).json({ message: 'Account created successfully', user });
});

app.post('/api/login', loginLimiter, (req, res) => {
    const { email, password, remember } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get((email || '').toLowerCase());
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    const ok = bcrypt.compareSync(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: 'Invalid email or password' });

    const token = signToken(user, !!remember);
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: (remember ? 7 : 1) * 24 * 60 * 60 * 1000
    });
    res.json({
        message: 'Login successful',
        user: { id: user.id, full_name: user.full_name, email: user.email, mobile: user.mobile }
    });
});

app.post('/api/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ message: 'Logged out successfully' });
});

app.get('/api/me', authRequired, (req, res) => {
    const user = db.prepare('SELECT id, full_name, email, mobile, created_at FROM users WHERE id = ?').get(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
});

// Forgot password: generates a reset code. Without an email service configured,
// the code is returned in the response for local demonstration only.
// In production, this must be sent via email (e.g., Nodemailer + SMTP).
app.post('/api/forgot-password', (req, res) => {
    const { email } = req.body || {};
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const user = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
    if (!user) {
        // Don't reveal whether email exists
        return res.json({ message: 'If an account exists, a password reset code has been sent.' });
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const tokenHash = bcrypt.hashSync(code, 10);
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
    db.prepare('INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?, ?, ?)')
        .run(user.id, tokenHash, expiresAt);

    res.json({
        message: 'If an account exists, a password reset code has been sent.',
        // DEV ONLY: expose the code so the flow can be tested without an email service.
        // Remove this in production and email the code instead.
        dev_reset_code: code
    });
});

app.post('/api/reset-password', (req, res) => {
    const { email, code, new_password } = req.body || {};
    if (!email || !code || !new_password) return res.status(400).json({ error: 'Email, code, and new password are required' });
    if (new_password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });

    const user = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
    if (!user) return res.status(400).json({ error: 'Invalid reset code' });

    const reset = db.prepare(
        "SELECT * FROM password_resets WHERE user_id = ? AND used = 0 AND expires_at > datetime('now') ORDER BY id DESC LIMIT 1"
    ).get(user.id);
    if (!reset) return res.status(400).json({ error: 'Invalid or expired reset code' });

    const ok = bcrypt.compareSync(code, reset.token_hash);
    if (!ok) return res.status(400).json({ error: 'Invalid reset code' });

    const hash = bcrypt.hashSync(new_password, 10);
    db.prepare('UPDATE users SET password_hash = ?, updated_at = datetime(\'now\') WHERE id = ?').run(hash, user.id);
    db.prepare('UPDATE password_resets SET used = 1 WHERE id = ?').run(reset.id);
    res.json({ message: 'Password reset successfully. Please log in.' });
});

// ---------- Profile Routes ----------
app.get('/api/profile', authRequired, (req, res) => {
    const user = db.prepare('SELECT id, full_name, email, mobile, created_at FROM users WHERE id = ?').get(req.user.id);
    const addresses = db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY id').all(req.user.id);
    res.json({ user, addresses });
});

app.put('/api/profile', authRequired, (req, res) => {
    const { full_name, email, mobile } = req.body || {};
    const errors = [];
    if (!full_name || !full_name.trim()) errors.push('Full name is required');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Valid email is required');
    if (!mobile || !/^\d{10}$/.test(mobile)) errors.push('10-digit mobile number is required');
    if (errors.length) return res.status(400).json({ error: errors.join('. ') });

    const existing = db.prepare('SELECT id FROM users WHERE email = ? AND id != ?').get(email.toLowerCase(), req.user.id);
    if (existing) return res.status(409).json({ error: 'Email is already in use' });

    db.prepare('UPDATE users SET full_name = ?, email = ?, mobile = ?, updated_at = datetime(\'now\') WHERE id = ?')
        .run(full_name.trim(), email.toLowerCase(), mobile, req.user.id);

    const user = db.prepare('SELECT id, full_name, email, mobile, created_at FROM users WHERE id = ?').get(req.user.id);
    res.json({ message: 'Profile updated successfully', user });
});

app.put('/api/change-password', authRequired, (req, res) => {
    const { current_password, new_password } = req.body || {};
    if (!current_password || !new_password) return res.status(400).json({ error: 'Current and new password are required' });
    if (new_password.length < 6) return res.status(400).json({ error: 'New password must be at least 6 characters' });

    const user = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(req.user.id);
    const ok = bcrypt.compareSync(current_password, user.password_hash);
    if (!ok) return res.status(400).json({ error: 'Current password is incorrect' });

    const hash = bcrypt.hashSync(new_password, 10);
    db.prepare('UPDATE users SET password_hash = ?, updated_at = datetime(\'now\') WHERE id = ?').run(hash, req.user.id);
    res.json({ message: 'Password changed successfully' });
});

app.get('/api/addresses', authRequired, (req, res) => {
    const addresses = db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY id').all(req.user.id);
    res.json({ addresses });
});

app.post('/api/addresses', authRequired, (req, res) => {
    const { label, full_address } = req.body || {};
    if (!full_address || !full_address.trim()) return res.status(400).json({ error: 'Address is required' });
    const info = db.prepare('INSERT INTO addresses (user_id, label, full_address) VALUES (?, ?, ?)')
        .run(req.user.id, (label || 'Home').trim(), full_address.trim());
    const address = db.prepare('SELECT * FROM addresses WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json({ message: 'Address added', address });
});

app.put('/api/addresses/:id', authRequired, (req, res) => {
    const { label, full_address } = req.body || {};
    const addr = db.prepare('SELECT * FROM addresses WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
    if (!addr) return res.status(404).json({ error: 'Address not found' });
    if (!full_address || !full_address.trim()) return res.status(400).json({ error: 'Address is required' });
    db.prepare('UPDATE addresses SET label = ?, full_address = ? WHERE id = ?')
        .run((label || 'Home').trim(), full_address.trim(), req.params.id);
    const address = db.prepare('SELECT * FROM addresses WHERE id = ?').get(req.params.id);
    res.json({ message: 'Address updated', address });
});

app.delete('/api/addresses/:id', authRequired, (req, res) => {
    const info = db.prepare('DELETE FROM addresses WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Address not found' });
    res.json({ message: 'Address deleted' });
});

// ---------- Orders Routes ----------
app.post('/api/orders', authRequired, (req, res) => {
    const { customer_name, mobile, delivery_address, payment_method, items } = req.body || {};
    const errors = [];
    if (!customer_name || !customer_name.trim()) errors.push('Customer name is required');
    if (!mobile || !/^\d{10}$/.test(mobile)) errors.push('Valid 10-digit mobile number is required');
    if (!delivery_address || !delivery_address.trim()) errors.push('Delivery address is required');
    const validPayments = ['Cash on Delivery', 'UPI', 'Credit/Debit Card'];
    if (!validPayments.includes(payment_method)) errors.push('Please select a valid payment method');
    if (!Array.isArray(items) || items.length === 0) errors.push('At least one product is required');
    if (errors.length) return res.status(400).json({ error: errors.join('. ') });

    const cleanItems = items.map(it => ({
        product_name: String(it.product_name || '').trim(),
        product_id: it.product_id || null,
        price: Number(it.price) || 0,
        quantity: parseInt(it.quantity, 10) || 0
    })).filter(it => it.product_name && it.quantity > 0);

    if (cleanItems.length === 0) return res.status(400).json({ error: 'Invalid product items' });

    const totalAmount = cleanItems.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const orderId = generateOrderId();

    const insertOrder = db.transaction(() => {
        db.prepare(
            `INSERT INTO orders (order_id, user_id, customer_name, mobile, delivery_address, payment_method, total_amount, status)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending')`
        ).run(orderId, req.user.id, customer_name.trim(), mobile, delivery_address.trim(), payment_method, totalAmount);

        const insertItem = db.prepare(
            'INSERT INTO order_items (order_id, product_name, product_id, price, quantity) VALUES (?, ?, ?, ?, ?)'
        );
        for (const it of cleanItems) {
            insertItem.run(orderId, it.product_name, it.product_id, it.price, it.quantity);
        }
    });
    insertOrder();

    const order = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId);
    const orderItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
    res.status(201).json({ message: 'Order created successfully', order: { ...order, items: orderItems } });
});

app.get('/api/orders', authRequired, (req, res) => {
    const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC').all(req.user.id);
    const ordersWithItems = orders.map(o => ({
        ...o,
        items: db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.order_id)
    }));
    res.json({ orders: ordersWithItems });
});

app.get('/api/orders/:id', authRequired, (req, res) => {
    const order = db.prepare('SELECT * FROM orders WHERE order_id = ? AND user_id = ?').get(req.params.id, req.user.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.order_id);
    res.json({ order: { ...order, items } });
});

// ---------- Fallback to index for SPA-ish routing ----------
app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(__dirname, 'home index.html'));
});

app.listen(PORT, () => {
    console.log(`Sweetshop server running at http://localhost:${PORT}`);
});
