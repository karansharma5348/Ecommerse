/**
 * FreshCart — Main Application Logic
 * Handles views, rendering, user interactions, and state management
 */

// ═══════════════════ STATE ═══════════════════
let state = {
  currentView: 'home',
  products: [],
  categories: [],
  cart: { items: [], itemCount: 0, subtotal: 0, deliveryFee: 0, total: 0 },
  filters: { category: 'all', search: '', sort: '' },
  cartSidebarOpen: false,
  lastOrder: null
};

// ═══════════════════ INITIALIZATION ═══════════════════
document.addEventListener('DOMContentLoaded', init);

async function init() {
  setupHeaderScroll();
  setupSearchInput();
  await Promise.all([loadCategories(), loadProducts(), loadCart()]);
}

// ─── Header scroll effect ───────────────────────────────
function setupHeaderScroll() {
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });
}

// ─── Search input ───────────────────────────────────────
function setupSearchInput() {
  const input = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear');
  let debounceTimer;

  input.addEventListener('input', () => {
    clearBtn.style.display = input.value ? 'flex' : 'none';
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      state.filters.search = input.value;
      loadProducts();
    }, 300);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      clearSearch();
      input.blur();
    }
  });
}

function clearSearch() {
  const input = document.getElementById('search-input');
  input.value = '';
  document.getElementById('search-clear').style.display = 'none';
  state.filters.search = '';
  loadProducts();
}

// ═══════════════════ NAVIGATION ═══════════════════
function navigateTo(view) {
  state.currentView = view;

  // Hide all views
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

  // Show target view
  const target = document.getElementById(`${view}-view`);
  if (target) {
    target.classList.add('active');
  }

  // Close cart sidebar if open
  if (state.cartSidebarOpen) toggleCartSidebar();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Trigger view-specific rendering
  if (view === 'cart') renderCartPage();
  if (view === 'checkout') renderCheckoutSummary();
  if (view === 'orders') renderOrdersPage();
}

function scrollToProducts() {
  const el = document.getElementById('products-section');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ═══════════════════ CATEGORIES ═══════════════════
async function loadCategories() {
  try {
    const res = await API.getCategories();
    if (res.success) {
      state.categories = res.data;
      renderCategories();
    }
  } catch (err) {
    console.error('Failed to load categories:', err);
  }
}

function renderCategories() {
  const bar = document.getElementById('categories-bar');
  const allActive = state.filters.category === 'all' ? 'active' : '';

  let html = `<button class="category-pill ${allActive}" onclick="filterCategory('all')">
    <span class="cat-emoji">🛍️</span> All <span class="cat-count">(${state.products.length || ''})</span>
  </button>`;

  state.categories.forEach(cat => {
    const active = state.filters.category === cat.slug ? 'active' : '';
    html += `<button class="category-pill ${active}" onclick="filterCategory('${cat.slug}')">
      <span class="cat-emoji">${cat.emoji}</span> ${cat.label} <span class="cat-count">(${cat.count})</span>
    </button>`;
  });

  bar.innerHTML = html;
}

function filterCategory(slug) {
  state.filters.category = slug;
  navigateTo('home');
  loadProducts();
  renderCategories();

  // Update products title
  if (slug === 'all') {
    document.getElementById('products-title').textContent = 'All Products';
  } else {
    const cat = state.categories.find(c => c.slug === slug);
    document.getElementById('products-title').textContent = cat ? cat.label : 'Products';
  }

  // Scroll to products
  setTimeout(() => scrollToProducts(), 100);
}

// ═══════════════════ PRODUCTS ═══════════════════
async function loadProducts() {
  try {
    showProductsSkeleton();
    const res = await API.getProducts(state.filters);
    if (res.success) {
      state.products = res.data;
      renderProducts();
    }
  } catch (err) {
    console.error('Failed to load products:', err);
  }
}

function showProductsSkeleton() {
  const grid = document.getElementById('products-grid');
  let html = '';
  for (let i = 0; i < 8; i++) {
    html += `<div class="skeleton-card">
      <div class="skeleton-image skeleton"></div>
      <div class="skeleton-body">
        <div class="skeleton-line skeleton"></div>
        <div class="skeleton-line skeleton"></div>
        <div class="skeleton-line skeleton"></div>
        <div class="skeleton-line skeleton"></div>
      </div>
    </div>`;
  }
  grid.innerHTML = html;
  document.getElementById('products-empty').style.display = 'none';
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const empty = document.getElementById('products-empty');
  const count = document.getElementById('products-count');

  if (state.products.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    count.textContent = '0 products';
    return;
  }

  empty.style.display = 'none';
  count.textContent = `${state.products.length} product${state.products.length !== 1 ? 's' : ''}`;

  grid.innerHTML = state.products.map(product => {
    const cartItem = state.cart.items.find(i => i.productId === product.id);
    const inCart = cartItem && cartItem.quantity > 0;
    const bgClass = `bg-${product.category}`;

    return `<div class="product-card" id="product-${product.id}">
      <div class="product-card-image ${bgClass}">
        <span class="product-emoji">${product.emoji}</span>
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-card-body">
        <div class="product-category">${product.categoryLabel}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-description">${product.description}</div>
        <div class="product-meta">
          <span class="product-rating">
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            ${product.rating}
          </span>
          <span class="product-unit">${product.unit}</span>
        </div>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          ${inCart
            ? `<div class="quantity-inline">
                <button class="qty-btn" onclick="updateProductQty(${product.id}, ${cartItem.quantity - 1})">−</button>
                <span class="qty-value">${cartItem.quantity}</span>
                <button class="qty-btn" onclick="updateProductQty(${product.id}, ${cartItem.quantity + 1})">+</button>
              </div>`
            : `<button class="add-to-cart-btn" id="add-btn-${product.id}" onclick="addToCart(${product.id})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                <span>Add</span>
              </button>`
          }
        </div>
      </div>
    </div>`;
  }).join('');
}

function handleSort() {
  state.filters.sort = document.getElementById('sort-select').value;
  loadProducts();
}

function resetFilters() {
  state.filters = { category: 'all', search: '', sort: '' };
  document.getElementById('search-input').value = '';
  document.getElementById('search-clear').style.display = 'none';
  document.getElementById('sort-select').value = '';
  document.getElementById('products-title').textContent = 'All Products';
  loadProducts();
  renderCategories();
}

// ═══════════════════ CART OPERATIONS ═══════════════════
async function loadCart() {
  try {
    const res = await API.getCart();
    if (res.success) {
      state.cart = res.data;
      updateCartBadge();
    }
  } catch (err) {
    console.error('Failed to load cart:', err);
  }
}

async function addToCart(productId) {
  try {
    const btn = document.getElementById(`add-btn-${productId}`);
    if (btn) btn.classList.add('added');

    const res = await API.addToCart(productId);
    if (res.success) {
      state.cart = res.data;
      updateCartBadge(true);
      renderProducts();
      renderCartSidebar();
      showToast(res.message, '✅');
    } else {
      showToast(res.message || 'Failed to add', '❌', true);
    }
  } catch (err) {
    showToast('Failed to add item', '❌', true);
  }
}

async function updateProductQty(productId, newQty) {
  try {
    let res;
    if (newQty <= 0) {
      res = await API.removeFromCart(productId);
    } else {
      res = await API.updateCartItem(productId, newQty);
    }
    if (res.success) {
      state.cart = res.data;
      updateCartBadge();
      renderProducts();
      renderCartSidebar();
      if (state.currentView === 'cart') renderCartPage();
    }
  } catch (err) {
    showToast('Failed to update', '❌', true);
  }
}

async function removeFromCart(productId) {
  try {
    const res = await API.removeFromCart(productId);
    if (res.success) {
      state.cart = res.data;
      updateCartBadge();
      renderProducts();
      renderCartSidebar();
      if (state.currentView === 'cart') renderCartPage();
      showToast('Item removed', '🗑️');
    }
  } catch (err) {
    showToast('Failed to remove', '❌', true);
  }
}

function updateCartBadge(bounce = false) {
  const badge = document.getElementById('cart-badge');
  badge.textContent = state.cart.itemCount;
  if (bounce) {
    badge.classList.remove('bounce');
    void badge.offsetWidth; // trigger reflow
    badge.classList.add('bounce');
  }
}

// ═══════════════════ CART SIDEBAR ═══════════════════
function toggleCartSidebar() {
  state.cartSidebarOpen = !state.cartSidebarOpen;
  document.getElementById('cart-sidebar').classList.toggle('open', state.cartSidebarOpen);
  document.getElementById('cart-overlay').classList.toggle('open', state.cartSidebarOpen);
  document.body.style.overflow = state.cartSidebarOpen ? 'hidden' : '';
  if (state.cartSidebarOpen) renderCartSidebar();
}

function renderCartSidebar() {
  const body = document.getElementById('cart-sidebar-body');
  const footer = document.getElementById('cart-sidebar-footer');

  if (state.cart.items.length === 0) {
    body.innerHTML = `<div class="cart-sidebar-empty">
      <span class="empty-emoji">🛒</span>
      <p>Your cart is empty</p>
    </div>`;
    footer.innerHTML = '';
    return;
  }

  body.innerHTML = state.cart.items.map(item => {
    const bgClass = item.product ? `bg-${item.product.category}` : '';
    return `<div class="cart-item">
      <div class="cart-item-emoji ${bgClass}">${item.product?.emoji || '📦'}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.product?.name || 'Unknown'}</div>
        <div class="cart-item-price">$${item.product?.price.toFixed(2) || '0.00'} × ${item.quantity}</div>
        <div class="cart-item-controls">
          <button class="cart-item-qty-btn ${item.quantity <= 1 ? 'delete' : ''}" 
            onclick="updateProductQty(${item.productId}, ${item.quantity - 1})">
            ${item.quantity <= 1 ? '🗑' : '−'}
          </button>
          <span class="cart-item-qty">${item.quantity}</span>
          <button class="cart-item-qty-btn" onclick="updateProductQty(${item.productId}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <div class="cart-item-subtotal">$${item.subtotal.toFixed(2)}</div>
    </div>`;
  }).join('');

  const deliveryNote = state.cart.subtotal >= state.cart.freeDeliveryThreshold
    ? `<div class="free-delivery-note">🎉 You've unlocked free delivery!</div>`
    : `<div class="free-delivery-note">🚚 Add $${(state.cart.freeDeliveryThreshold - state.cart.subtotal).toFixed(2)} more for free delivery</div>`;

  footer.innerHTML = `
    <div class="cart-totals">
      <div class="cart-total-row"><span>Subtotal</span><strong>$${state.cart.subtotal.toFixed(2)}</strong></div>
      <div class="cart-total-row"><span>Delivery</span><strong>${state.cart.deliveryFee === 0 ? 'Free' : '$' + state.cart.deliveryFee.toFixed(2)}</strong></div>
      <div class="cart-total-row total"><span>Total</span><strong>$${state.cart.total.toFixed(2)}</strong></div>
    </div>
    ${deliveryNote}
    <div class="cart-sidebar-actions">
      <button class="btn btn-primary" onclick="toggleCartSidebar(); navigateTo('cart')">View Cart</button>
      <button class="btn btn-outline" onclick="toggleCartSidebar(); navigateTo('checkout')">Checkout</button>
    </div>`;
}

// ═══════════════════ FULL CART PAGE ═══════════════════
function renderCartPage() {
  const layout = document.getElementById('cart-layout');
  const emptyPage = document.getElementById('cart-empty-page');

  if (state.cart.items.length === 0) {
    layout.style.display = 'none';
    emptyPage.style.display = 'block';
    return;
  }

  layout.style.display = 'grid';
  emptyPage.style.display = 'none';

  const itemsHtml = state.cart.items.map(item => {
    const bgClass = item.product ? `bg-${item.product.category}` : '';
    return `<div class="cart-page-item">
      <div class="cart-page-emoji ${bgClass}">${item.product?.emoji || '📦'}</div>
      <div class="cart-page-info">
        <div class="cart-page-name">${item.product?.name || 'Unknown'}</div>
        <div class="cart-page-unit">${item.product?.unit || ''}</div>
        <div class="cart-page-price">$${item.product?.price.toFixed(2) || '0.00'} each</div>
      </div>
      <div class="cart-page-qty">
        <button class="cart-page-qty-btn" onclick="updateProductQty(${item.productId}, ${item.quantity - 1})">−</button>
        <span class="cart-page-qty-val">${item.quantity}</span>
        <button class="cart-page-qty-btn" onclick="updateProductQty(${item.productId}, ${item.quantity + 1})">+</button>
      </div>
      <div class="cart-page-subtotal">$${item.subtotal.toFixed(2)}</div>
      <button class="cart-page-remove" onclick="removeFromCart(${item.productId})" title="Remove">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
        </svg>
      </button>
    </div>`;
  }).join('');

  const deliveryNote = state.cart.subtotal >= state.cart.freeDeliveryThreshold
    ? '🎉 Free delivery applied!'
    : `Add $${(state.cart.freeDeliveryThreshold - state.cart.subtotal).toFixed(2)} more for free delivery`;

  layout.innerHTML = `
    <div class="cart-items-list">${itemsHtml}</div>
    <div class="cart-summary-card">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal (${state.cart.itemCount} items)</span><strong>$${state.cart.subtotal.toFixed(2)}</strong></div>
      <div class="summary-row"><span>Delivery</span><strong>${state.cart.deliveryFee === 0 ? 'Free' : '$' + state.cart.deliveryFee.toFixed(2)}</strong></div>
      <div class="summary-row total"><span>Total</span><strong>$${state.cart.total.toFixed(2)}</strong></div>
      <div class="summary-actions">
        <button class="btn btn-primary btn-lg" onclick="navigateTo('checkout')">Proceed to Checkout</button>
        <button class="btn btn-outline" onclick="navigateTo('home')">Continue Shopping</button>
      </div>
      <div class="delivery-badge">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 18H3a1 1 0 01-1-1V7a1 1 0 011-1h10l5 5v5h-2m-8 0h6"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
        ${deliveryNote}
      </div>
    </div>`;
}

// ═══════════════════ CHECKOUT ═══════════════════
function renderCheckoutSummary() {
  const el = document.getElementById('checkout-summary');
  if (state.cart.items.length === 0) {
    navigateTo('home');
    showToast('Your cart is empty', '🛒');
    return;
  }

  const itemsHtml = state.cart.items.map(item => `
    <div class="checkout-item">
      <span class="checkout-item-emoji">${item.product?.emoji || '📦'}</span>
      <div class="checkout-item-info">
        <div class="checkout-item-name">${item.product?.name || 'Unknown'}</div>
        <div class="checkout-item-qty">Qty: ${item.quantity}</div>
      </div>
      <span class="checkout-item-price">$${item.subtotal.toFixed(2)}</span>
    </div>
  `).join('');

  el.innerHTML = `
    <h3>Order Summary</h3>
    ${itemsHtml}
    <div style="margin-top:16px">
      <div class="summary-row"><span>Subtotal</span><strong>$${state.cart.subtotal.toFixed(2)}</strong></div>
      <div class="summary-row"><span>Delivery</span><strong>${state.cart.deliveryFee === 0 ? 'Free' : '$' + state.cart.deliveryFee.toFixed(2)}</strong></div>
      <div class="summary-row total"><span>Total</span><strong>$${state.cart.total.toFixed(2)}</strong></div>
    </div>`;
}

async function handleCheckout(event) {
  event.preventDefault();

  const form = document.getElementById('checkout-form');
  const btn = document.getElementById('place-order-btn');

  const customer = {
    name: document.getElementById('customer-name').value.trim(),
    email: document.getElementById('customer-email').value.trim(),
    phone: document.getElementById('customer-phone').value.trim(),
    address: document.getElementById('customer-address').value.trim(),
    deliveryNotes: document.getElementById('customer-notes').value.trim()
  };

  // Basic frontend validations
  if (!customer.name || !customer.email || !customer.phone || !customer.address) {
    showToast('Please fill in all required fields', '⚠️', true);
    return;
  }

  btn.disabled = true;
  btn.innerHTML = `<span class="spinner"></span> Placing Order...`;

  try {
    const orderData = {
      customer,
      items: state.cart.items,
      subtotal: state.cart.subtotal,
      deliveryFee: state.cart.deliveryFee,
      total: state.cart.total
    };

    const res = await API.placeOrder(orderData);

    if (res.success) {
      state.lastOrder = res.data;

      // Clear the cart
      await API.clearCart();
      state.cart = { items: [], itemCount: 0, subtotal: 0, deliveryFee: 0, total: 0 };
      updateCartBadge();

      // Show confirmation
      renderConfirmation(res.data);
      navigateTo('confirmation');
      showConfetti();
      form.reset();
    } else {
      showToast(res.message || 'Failed to place order', '❌', true);
    }
  } catch (err) {
    showToast('Something went wrong. Please try again.', '❌', true);
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M5 13l4 4L19 7"/></svg> Place Order`;
  }
}

// ═══════════════════ ORDER CONFIRMATION ═══════════════════
function renderConfirmation(order) {
  const el = document.getElementById('confirmation-card');

  const itemsList = order.items.map(item =>
    `<div class="conf-detail-row"><span>${item.emoji} ${item.name} × ${item.quantity}</span><strong>$${item.subtotal.toFixed(2)}</strong></div>`
  ).join('');

  el.innerHTML = `
    <div class="confirmation-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 13l4 4L19 7"/></svg>
    </div>
    <h2>Order Confirmed! 🎉</h2>
    <p class="conf-message">Thank you, ${order.customer.name}! Your order has been placed successfully.</p>
    <div class="confirmation-details">
      <div class="conf-detail-row"><span>Order ID</span><strong>${order.id}</strong></div>
      <div class="conf-detail-row"><span>Tracking</span><strong>#${order.trackingId}</strong></div>
      <div class="conf-detail-row"><span>Estimated Delivery</span><strong>${order.estimatedDelivery}</strong></div>
      <div style="margin: 12px 0 4px; font-size:13px; font-weight:600; color:var(--text-secondary)">Items</div>
      ${itemsList}
      <div class="conf-detail-row" style="border-top:2px solid var(--border); margin-top:8px; padding-top:8px;">
        <span>Delivery</span><strong>${order.deliveryFee === 0 ? 'Free' : '$' + order.deliveryFee.toFixed(2)}</strong>
      </div>
      <div class="conf-detail-row" style="font-size:18px;"><span>Total</span><strong>$${order.total.toFixed(2)}</strong></div>
    </div>
    <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
      <button class="btn btn-primary" onclick="navigateTo('home')">Continue Shopping</button>
      <button class="btn btn-outline" onclick="navigateTo('orders')">View Orders</button>
    </div>`;
}

// ═══════════════════ ORDERS PAGE ═══════════════════
async function renderOrdersPage() {
  const list = document.getElementById('orders-list');
  const empty = document.getElementById('orders-empty');

  try {
    const res = await API.getOrders();
    if (res.success && res.data.length > 0) {
      empty.style.display = 'none';
      list.innerHTML = res.data.map(order => {
        const itemChips = order.items.map(i =>
          `<span class="order-item-chip">${i.emoji} ${i.name} ×${i.quantity}</span>`
        ).join('');

        const date = new Date(order.createdAt).toLocaleString('en-US', {
          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });

        return `<div class="order-card">
          <div class="order-card-header">
            <span class="order-id">${order.id}</span>
            <span class="order-status">${order.status}</span>
          </div>
          <div class="order-card-body">
            <div class="order-items-preview">${itemChips}</div>
            <div class="order-card-footer">
              <span>${date}</span>
              <span class="order-total">$${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>`;
      }).join('');
    } else {
      list.innerHTML = '';
      empty.style.display = 'block';
    }
  } catch (err) {
    list.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:32px;">Failed to load orders.</p>';
  }
}

// ═══════════════════ TOAST NOTIFICATIONS ═══════════════════
function showToast(message, icon = '✅', isError = false) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast${isError ? ' toast-error' : ''}`;
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.classList.add('removing'); setTimeout(() => this.parentElement.remove(), 300)">✕</button>`;

  container.appendChild(toast);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ═══════════════════ CONFETTI ═══════════════════
function showConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);

  const colors = ['#059669', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6'];

  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = Math.random() * 1.5 + 's';
    confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
    confetti.style.width = (6 + Math.random() * 8) + 'px';
    confetti.style.height = (6 + Math.random() * 8) + 'px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    container.appendChild(confetti);
  }

  setTimeout(() => container.remove(), 4000);
}
