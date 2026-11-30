// Sweetshop.com - Main JavaScript File

// Product Database
const products = {
    sweets: [
        { id: 'sweet-a', name: 'Premium Sweet A', price: 200, image: 'chavan/sweet/a.png' },
        { id: 'sweet-b', name: 'Premium Sweet B', price: 300, image: 'chavan/sweet/b.png' },
        { id: 'sweet-c', name: 'Premium Sweet C', price: 250, image: 'chavan/sweet/c.png' },
        { id: 'sweet-d', name: 'Premium Sweet D', price: 150, image: 'chavan/sweet/d.png' },
        { id: 'sweet-e', name: 'Premium Sweet E', price: 180, image: 'chavan/sweet/e.jpg' },
        { id: 'sweet-f', name: 'Premium Sweet F', price: 220, image: 'chavan/sweet/f.jpg' },
        { id: 'sweet-g', name: 'Premium Sweet G', price: 280, image: 'chavan/sweet/g.png' },
        { id: 'sweet-h', name: 'Premium Sweet H', price: 320, image: 'chavan/sweet/h.png' },
        { id: 'sweet-i', name: 'Premium Sweet I', price: 190, image: 'chavan/sweet/i.png' },
        { id: 'sweet-j', name: 'Premium Sweet J', price: 210, image: 'chavan/sweet/j.png' },
        { id: 'sweet-k', name: 'Premium Sweet K', price: 170, image: 'chavan/sweet/k.jpg' },
        { id: 'sweet-l', name: 'Premium Sweet L', price: 240, image: 'chavan/sweet/l.png' },
        { id: 'sweet-m', name: 'Premium Sweet M', price: 260, image: 'chavan/sweet/m.png' },
        { id: 'sweet-n', name: 'Premium Sweet N', price: 200, image: 'chavan/sweet/n.jpg' },
        { id: 'sweet-o', name: 'Premium Sweet O', price: 230, image: 'chavan/sweet/o.png' },
        { id: 'sweet-p', name: 'Premium Sweet P', price: 350, image: 'chavan/sweet/p.png' },
        { id: 'sweet-q', name: 'Premium Sweet Q', price: 290, image: 'chavan/sweet/q.png' },
        { id: 'sweet-s', name: 'Premium Sweet S', price: 180, image: 'chavan/sweet/s.jpg' },
        { id: 'sweet-t', name: 'Premium Sweet T', price: 220, image: 'chavan/sweet/t.png' },
        { id: 'sweet-u', name: 'Premium Sweet U', price: 160, image: 'chavan/sweet/u.jpeg' },
        { id: 'sweet-w', name: 'Premium Sweet W', price: 190, image: 'chavan/sweet/w.jpeg' },
        { id: 'sweet-x', name: 'Premium Sweet X', price: 210, image: 'chavan/sweet/x.jpeg' },
        { id: 'sweet-y', name: 'Premium Sweet Y', price: 175, image: 'chavan/sweet/y.jpeg' },
        { id: 'sweet-z', name: 'Premium Sweet Z', price: 195, image: 'chavan/sweet/z.jpeg' },
        { id: 'sweet-1', name: 'Premium Sweet 1', price: 205, image: 'chavan/sweet/1.jpeg' },
        { id: 'sweet-2', name: 'Premium Sweet 2', price: 215, image: 'chavan/sweet/2.jpeg' },
        { id: 'sweet-3', name: 'Premium Sweet 3', price: 225, image: 'chavan/sweet/3.jpeg' },
        { id: 'sweet-4', name: 'Premium Sweet 4', price: 235, image: 'chavan/sweet/4.jpeg' },
        { id: 'sweet-5', name: 'Premium Sweet 5', price: 245, image: 'chavan/sweet/5.jpeg' },
        { id: 'sweet-6', name: 'Premium Sweet 6', price: 255, image: 'chavan/sweet/6.jpeg' }
    ],
    bakeries: [
        { id: 'bakery-a', name: 'Bakery Item A', price: 150, image: 'chavan/bakerie/a.png' },
        { id: 'bakery-b', name: 'Bakery Item B', price: 200, image: 'chavan/bakerie/b.jpg' },
        { id: 'bakery-c', name: 'Bakery Item C', price: 180, image: 'chavan/bakerie/c.png' },
        { id: 'bakery-d', name: 'Bakery Item D', price: 220, image: 'chavan/bakerie/d.jpeg' },
        { id: 'bakery-e', name: 'Bakery Item E', price: 160, image: 'chavan/bakerie/e.png' },
        { id: 'bakery-f', name: 'Bakery Item F', price: 190, image: 'chavan/bakerie/f.png' },
        { id: 'bakery-g', name: 'Bakery Item G', price: 210, image: 'chavan/bakerie/g.png' },
        { id: 'bakery-h', name: 'Bakery Item H', price: 230, image: 'chavan/bakerie/h.png' },
        { id: 'bakery-i', name: 'Bakery Item I', price: 170, image: 'chavan/bakerie/i.png' },
        { id: 'bakery-j', name: 'Bakery Item J', price: 240, image: 'chavan/bakerie/j.png' },
        { id: 'bakery-k', name: 'Bakery Item K', price: 185, image: 'chavan/bakerie/k.jpeg' },
        { id: 'bakery-l', name: 'Bakery Item L', price: 195, image: 'chavan/bakerie/l.jpeg' },
        { id: 'bakery-m', name: 'Bakery Item M', price: 205, image: 'chavan/bakerie/m.jpeg' },
        { id: 'bakery-n', name: 'Bakery Item N', price: 215, image: 'chavan/bakerie/n.jpeg' },
        { id: 'bakery-o', name: 'Bakery Item O', price: 225, image: 'chavan/bakerie/o.jpeg' },
        { id: 'bakery-p', name: 'Bakery Item P', price: 235, image: 'chavan/bakerie/p.jpeg' },
        { id: 'bakery-q', name: 'Bakery Item Q', price: 245, image: 'chavan/bakerie/q.jpeg' },
        { id: 'bakery-s', name: 'Bakery Item S', price: 255, image: 'chavan/bakerie/s.jpeg' },
        { id: 'bakery-t', name: 'Bakery Item T', price: 265, image: 'chavan/bakerie/t.jpeg' },
        { id: 'bakery-u', name: 'Bakery Item U', price: 275, image: 'chavan/bakerie/u.jpeg' },
        { id: 'bakery-w', name: 'Bakery Item W', price: 285, image: 'chavan/bakerie/w.jpeg' },
        { id: 'bakery-x', name: 'Bakery Item X', price: 295, image: 'chavan/bakerie/x.jpeg' },
        { id: 'bakery-y', name: 'Bakery Item Y', price: 305, image: 'chavan/bakerie/y.jpeg' },
        { id: 'bakery-z', name: 'Bakery Item Z', price: 315, image: 'chavan/bakerie/z.jpeg' },
        { id: 'bakery-1', name: 'Bakery Item 1', price: 325, image: 'chavan/bakerie/1.jpeg' },
        { id: 'bakery-2', name: 'Bakery Item 2', price: 335, image: 'chavan/bakerie/2.jpeg' },
        { id: 'bakery-3', name: 'Bakery Item 3', price: 345, image: 'chavan/bakerie/3.jpeg' },
        { id: 'bakery-4', name: 'Bakery Item 4', price: 355, image: 'chavan/bakerie/4.jpeg' },
        { id: 'bakery-5', name: 'Bakery Item 5', price: 365, image: 'chavan/bakerie/5.jpeg' },
        { id: 'bakery-6', name: 'Bakery Item 6', price: 375, image: 'chavan/bakerie/6.jpeg' }
    ]
};

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('sweetshopCart')) || [];

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    initializeSearch();
    updateCartDisplay();
    Sweetshop.ready.then(function() {
        initializeBuyButtons();
        initializeOrderForm();
    });
});

// Cart Functions
function initializeCart() {
    const nav = document.querySelector('nav');
    if (nav && !document.querySelector('.cart-icon')) {
        const cartIcon = document.createElement('div');
        cartIcon.className = 'cart-icon';
        cartIcon.innerHTML = `
            <button onclick="toggleCart()" style="background: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 4px; font-weight: bold;">
                🛒 Cart (<span id="cart-count">0</span>)
            </button>
        `;
        nav.appendChild(cartIcon);
    }
}

function addToCart(productId, quantity = 1) {
    const allProducts = [...products.sweets, ...products.bakeries];
    const product = allProducts.find(p => p.id === productId);

    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart();
    updateCartDisplay();
    showNotification(product.name + ' added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    renderCartModal();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartDisplay();
            renderCartModal();
        }
    }
}

function saveCart() {
    localStorage.setItem('sweetshopCart', JSON.stringify(cart));
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function toggleCart() {
    const existingModal = document.getElementById('cart-modal');
    if (existingModal) {
        existingModal.remove();
        return;
    }
    renderCartModal();
}

function renderCartModal() {
    const existingModal = document.getElementById('cart-modal');
    if (existingModal) existingModal.remove();

    const modal = document.createElement('div');
    modal.id = 'cart-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        right: 0;
        width: 400px;
        max-width: 90%;
        height: 100vh;
        background: white;
        box-shadow: -5px 0 15px rgba(0,0,0,0.3);
        z-index: 1000;
        padding: 20px;
        overflow-y: auto;
    `;

    let cartHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h2 style="color: #0066cc;">Shopping Cart</h2>
            <button onclick="document.getElementById('cart-modal').remove()" style="background: none; border: none; font-size: 24px; cursor: pointer;">×</button>
        </div>
    `;

    if (cart.length === 0) {
        cartHTML += `<p style="text-align: center; color: #666; margin-top: 50px;">Your cart is empty</p>`;
    } else {
        cartHTML += `<div class="cart-items">`;
        cart.forEach(item => {
            cartHTML += `
                <div style="display: flex; gap: 15px; padding: 15px 0; border-bottom: 1px solid #eee;">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;"/>
                    <div style="flex: 1;">
                        <h4 style="margin: 0 0 5px 0; color: #0066cc;">${item.name}</h4>
                        <p style="margin: 0; color: #333;">₹${item.price}/kg</p>
                        <div style="display: flex; align-items: center; gap: 10px; margin-top: 10px;">
                            <button onclick="updateQuantity('${item.id}', -1)" style="width: 30px; height: 30px; border: 1px solid #ccc; background: white; cursor: pointer; border-radius: 4px;">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="updateQuantity('${item.id}', 1)" style="width: 30px; height: 30px; border: 1px solid #ccc; background: white; cursor: pointer; border-radius: 4px;">+</button>
                            <button onclick="removeFromCart('${item.id}')" style="margin-left: auto; background: #dc3545; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Remove</button>
                        </div>
                    </div>
                </div>
            `;
        });
        cartHTML += `</div>`;

        const subtotal = getCartTotal();
        cartHTML += `
            <div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #0066cc;">
                <div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: bold; margin-bottom: 15px;">
                    <span>Subtotal:</span>
                    <span>₹${subtotal}</span>
                </div>
                <button onclick="checkout()" style="width: 100%; padding: 15px; background: #0066cc; color: white; border: none; border-radius: 4px; font-size: 16px; font-weight: bold; cursor: pointer;">Proceed to Checkout</button>
            </div>
        `;
    }

    modal.innerHTML = cartHTML;
    document.body.appendChild(modal);
}

function checkout() {
    document.getElementById('cart-modal').remove();
    window.location.href = 'home index.html#frm_box';
}

// Search Functionality
function initializeSearch() {
    const searchForm = document.querySelector('.search-container');
    const searchInput = document.getElementById('search');

    if (searchForm && searchInput) {
        let searchStatus = document.getElementById('search-status');
        if (!searchStatus) {
            searchStatus = document.createElement('span');
            searchStatus.id = 'search-status';
            searchStatus.className = 'search-status';
            searchStatus.setAttribute('aria-live', 'polite');
            searchStatus.hidden = true;
            searchForm.appendChild(searchStatus);
        }

        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value.toLowerCase().trim();
            filterProducts(searchTerm, searchStatus);
        });

        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            filterProducts(searchTerm, searchStatus);
        });
    }
}

function filterProducts(searchTerm, searchStatus = document.getElementById('search-status')) {
    const productCards = document.querySelectorAll('.product-card');
    let visibleCount = 0;

    productCards.forEach(card => {
        const productName = card.querySelector('.product-name')?.textContent.toLowerCase() || '';
        const matches = searchTerm === '' || productName.includes(searchTerm);
        card.hidden = !matches;
        if (matches) visibleCount++;
    });

    if (searchStatus) {
        searchStatus.hidden = searchTerm === '';
        searchStatus.textContent = searchTerm === ''
            ? ''
            : (visibleCount > 0 ? `Found ${visibleCount} sweet${visibleCount === 1 ? '' : 's'}` : 'No sweets found');
    }
}

// Buy Now Buttons
function initializeBuyButtons() {
    const buyButtons = document.querySelectorAll('#by_btn');

    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const productCard = this.closest('.product-card');
            if (!productCard) return;

            const productName = productCard.querySelector('.product-name')?.textContent || '';
            const productPriceText = productCard.querySelector('.product-price')?.textContent || '₹0';
            const price = parseInt(productPriceText.replace(/[^\d]/g, '')) || 0;

            const allProducts = [...products.sweets, ...products.bakeries];
            const product = allProducts.find(p => p.name === productName);
            const productId = product ? product.id : ('temp-' + Date.now());

            const pendingOrder = {
                items: [{
                    product_name: productName,
                    product_id: productId,
                    price: price,
                    quantity: 1
                }]
            };
            Sweetshop.setPendingOrder(pendingOrder);

            addToCart(productId, 1);

            const user = Sweetshop.getUser();
            if (!user) {
                showNotification('Please login to continue your order', 'error');
                setTimeout(() => Sweetshop.redirectToLogin('home index.html#frm_box'), 700);
                return;
            }

            const isHome = window.location.pathname.includes('home index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/');
            if (isHome) {
                const orderForm = document.getElementById('frm_box');
                const sweetInput = document.getElementById('order_sweet');
                const quantityInput = document.getElementById('order_quantity');

                if (orderForm) {
                    orderForm.scrollIntoView({ behavior: 'smooth' });
                    if (sweetInput) sweetInput.value = productName;
                    if (quantityInput) quantityInput.value = '1';
                }
            } else {
                window.location.href = 'home index.html#frm_box';
            }
        });
    });
}

// Order Form Validation & Submission
function initializeOrderForm() {
    const orderForm = document.getElementById('Order_online');
    if (!orderForm) return;

    const fields = {
        order_name: { el: document.getElementById('order_name'), validate: v => v.trim() ? '' : 'Please enter your name' },
        order_mobile: { el: document.getElementById('order_mobile'), validate: v => !v.trim() ? 'Please enter your mobile number' : (!/^\d{10}$/.test(v.trim()) ? 'Please enter a valid 10-digit mobile number' : '') },
        order_sweet: { el: document.getElementById('order_sweet'), validate: v => v.trim() ? '' : 'Please enter the sweet name' },
        order_quantity: { el: document.getElementById('order_quantity'), validate: v => !v.trim() ? 'Please enter quantity' : (isNaN(v) || parseInt(v) <= 0 ? 'Quantity must be greater than zero' : '') },
        order_address: { el: document.getElementById('order_address'), validate: v => v.trim() ? '' : 'Please enter your delivery address' },
        payment_method: { el: document.getElementById('payment_method'), validate: v => v ? '' : 'Please select a payment method' }
    };

    function setFieldError(key, msg) {
        const errEl = orderForm.querySelector(`[data-error="${key}"]`);
        if (errEl) errEl.textContent = msg;
        if (fields[key] && fields[key].el) fields[key].el.classList.toggle('invalid', !!msg);
    }

    function validateField(key) {
        const f = fields[key];
        if (!f || !f.el) return true;
        const msg = f.validate(f.el.value);
        setFieldError(key, msg);
        return !msg;
    }

    function validateAll() {
        let valid = true;
        Object.keys(fields).forEach(key => {
            if (!validateField(key)) valid = false;
        });
        return valid;
    }

    Object.keys(fields).forEach(key => {
        const f = fields[key];
        if (f && f.el) {
            f.el.addEventListener('input', () => validateField(key));
            f.el.addEventListener('change', () => validateField(key));
        }
    });

    let submitting = false;

    orderForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        if (submitting) return;

        if (!validateAll()) {
            showNotification('Please fix the errors in the form', 'error');
            return;
        }

        const user = Sweetshop.getUser();
        if (!user) {
            const pending = collectOrderData();
            Sweetshop.setPendingOrder(pending);
            showNotification('Please login to continue your order', 'error');
            setTimeout(() => Sweetshop.redirectToLogin('home index.html#frm_box'), 800);
            return;
        }

        submitting = true;
        const submitBtn = document.getElementById('submit_btn');
        submitBtn.disabled = true;
        submitBtn.value = 'Processing...';

        try {
            const orderData = collectOrderData();
            const data = await Sweetshop.api('/api/orders', {
                method: 'POST',
                body: orderData
            });

            cart = [];
            saveCart();
            updateCartDisplay();
            orderForm.reset();
            Sweetshop.clearPendingOrder();

            showNotification('Order placed successfully!', 'success');
            setTimeout(() => {
                window.location.href = 'order-success.html?order_id=' + encodeURIComponent(data.order.order_id);
            }, 600);
        } catch (err) {
            showNotification(err.message || 'Failed to place order. Please try again.', 'error');
            submitBtn.disabled = false;
            submitBtn.value = 'Order Now!';
            submitting = false;
        }
    });

    function collectOrderData() {
        const name = fields.order_name.el.value.trim();
        const mobile = fields.order_mobile.el.value.trim();
        const sweet = fields.order_sweet.el.value.trim();
        const quantity = parseInt(fields.order_quantity.el.value, 10) || 0;
        const address = fields.order_address.el.value.trim();
        const payment_method = fields.payment_method.el.value;

        const allProducts = [...products.sweets, ...products.bakeries];
        const product = allProducts.find(p => p.name === sweet);
        const price = product ? product.price : 0;

        return {
            customer_name: name,
            mobile: mobile,
            delivery_address: address,
            payment_method: payment_method,
            items: [{
                product_name: sweet,
                product_id: product ? product.id : null,
                price: price,
                quantity: quantity
            }]
        };
    }

    const pending = Sweetshop.getPendingOrder();
    if (pending && pending.items && pending.items.length) {
        const item = pending.items[0];
        if (fields.order_sweet.el) fields.order_sweet.el.value = item.product_name || '';
        if (fields.order_quantity.el) fields.order_quantity.el.value = item.quantity || 1;
        if (pending.customer_name && fields.order_name.el) fields.order_name.el.value = pending.customer_name;
        if (pending.mobile && fields.order_mobile.el) fields.order_mobile.el.value = pending.mobile;
        if (pending.delivery_address && fields.order_address.el) fields.order_address.el.value = pending.delivery_address;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const productParam = urlParams.get('product');
    if (productParam && fields.order_sweet.el) {
        fields.order_sweet.el.value = decodeURIComponent(productParam);
    }
}

// Notification System
function showNotification(message, type = 'success') {
    const old = document.querySelector('.sweetshop-notification');
    if (old) old.remove();
    const notification = document.createElement('div');
    notification.className = 'sweetshop-notification';
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'error' ? '#dc3545' : '#28a745'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        max-width: 360px;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;

    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
