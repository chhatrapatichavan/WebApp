// Sweetshop.com - Shared Auth & UI Helpers
// Loaded on every page. Manages auth state, header nav, notifications, and pending order.

const Sweetshop = (function () {
    let currentUser = null;
    const pendingOrderKey = 'sweetshopPendingOrder';
    let readyResolve;
    const ready = new Promise(resolve => { readyResolve = resolve; });

    async function api(url, options = {}) {
        const res = await fetch(url, {
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
            ...options,
            body: options.body ? (typeof options.body === 'string' ? options.body : JSON.stringify(options.body)) : undefined
        });
        let data = null;
        try { data = await res.json(); } catch (e) { data = null; }
        if (!res.ok) {
            const err = new Error((data && data.error) || 'Request failed');
            err.status = res.status;
            err.data = data;
            throw err;
        }
        return data;
    }

    async function loadUser() {
        try {
            const data = await api('/api/me');
            currentUser = data.user;
        } catch (e) {
            currentUser = null;
        }
        renderHeader();
        readyResolve(currentUser);
        return currentUser;
    }

    function getUser() { return currentUser; }
    function isLoggedIn() { return !!currentUser; }

    function renderHeader() {
        const nav = document.querySelector('#menu');
        if (!nav) return;
        const existingAuth = nav.querySelector('.auth-nav-group');
        if (existingAuth) existingAuth.remove();

        const group = document.createElement('div');
        group.className = 'auth-nav-group';
        group.style.cssText = 'display:flex;align-items:center;gap:0;';

        if (currentUser) {
            const account = document.createElement('li');
            account.innerHTML = `<a href="profile.html" title="${escapeHtml(currentUser.full_name)}">My Account</a>`;
            const orders = document.createElement('li');
            orders.innerHTML = '<a href="orders.html">My Orders</a>';
            const logout = document.createElement('li');
            logout.innerHTML = '<a href="#" id="nav-logout">Logout</a>';
            group.appendChild(account);
            group.appendChild(orders);
            group.appendChild(logout);
            nav.appendChild(group);
            document.getElementById('nav-logout').addEventListener('click', async (e) => {
                e.preventDefault();
                try { await api('/api/logout', { method: 'POST' }); } catch (err) {}
                currentUser = null;
                renderHeader();
                window.location.href = 'home index.html';
            });
        } else {
            const login = document.createElement('li');
            login.innerHTML = '<a href="login.html">Login</a>';
            const signup = document.createElement('li');
            signup.innerHTML = '<a href="signup.html">Sign Up</a>';
            group.appendChild(login);
            group.appendChild(signup);
            nav.appendChild(group);
        }
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    function showNotification(message, type = 'success') {
        const old = document.querySelector('.sweetshop-notification');
        if (old) old.remove();
        const n = document.createElement('div');
        n.className = 'sweetshop-notification';
        n.style.cssText = `position:fixed;bottom:20px;right:20px;padding:15px 25px;background:${type === 'error' ? '#dc3545' : '#28a745'};color:white;border-radius:5px;box-shadow:0 5px 15px rgba(0,0,0,0.3);z-index:10000;max-width:360px;`;
        n.textContent = message;
        document.body.appendChild(n);
        setTimeout(() => n.remove(), 4000);
    }

    // Pending order (preserved across login redirect)
    function setPendingOrder(order) {
        sessionStorage.setItem(pendingOrderKey, JSON.stringify(order));
    }
    function getPendingOrder() {
        const raw = sessionStorage.getItem(pendingOrderKey);
        return raw ? JSON.parse(raw) : null;
    }
    function clearPendingOrder() {
        sessionStorage.removeItem(pendingOrderKey);
    }

    function redirectToLogin(returnUrl) {
        const url = 'login.html' + (returnUrl ? '?returnUrl=' + encodeURIComponent(returnUrl) : '');
        window.location.href = url;
    }

    function getReturnUrl() {
        const params = new URLSearchParams(window.location.search);
        return params.get('returnUrl') || '';
    }

    document.addEventListener('DOMContentLoaded', loadUser);

    return {
        api, loadUser, getUser, isLoggedIn, renderHeader, ready,
        showNotification, escapeHtml,
        setPendingOrder, getPendingOrder, clearPendingOrder,
        redirectToLogin, getReturnUrl
    };
})();
