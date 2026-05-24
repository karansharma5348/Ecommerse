const express = require('express');
const router = express.Router();
const products = require('../data/products');

// In-memory cart storage
let cart = [];

// ─── Helper: calculate cart totals ──────────────────────
function getCartWithTotals() {
  const items = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      productId: item.productId,
      quantity: item.quantity,
      product: product || null,
      subtotal: product ? +(product.price * item.quantity).toFixed(2) : 0
    };
  }).filter(item => item.product !== null);

  const subtotal = +items.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2);
  const deliveryFee = subtotal > 30 ? 0 : 4.99;
  const total = +(subtotal + deliveryFee).toFixed(2);

  return {
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    deliveryFee,
    freeDeliveryThreshold: 30,
    total
  };
}

// ─── GET /api/cart ──────────────────────────────────────
router.get('/', (req, res) => {
  try {
    res.json({ success: true, data: getCartWithTotals() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── POST /api/cart ─────────────────────────────────────
// Add item to cart: { productId, quantity }
router.post('/', (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'productId is required' });
    }

    const product = products.find(p => p.id === productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (!product.inStock) {
      return res.status(400).json({ success: false, message: 'Product is out of stock' });
    }

    // Check if item is already in cart
    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ productId, quantity });
    }

    res.status(201).json({
      success: true,
      message: `${product.name} added to cart`,
      data: getCartWithTotals()
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── PUT /api/cart/:productId ───────────────────────────
// Update item quantity
router.put('/:productId', (req, res) => {
  try {
    const productId = parseInt(req.params.productId);
    const { quantity } = req.body;

    if (quantity === undefined || quantity < 0) {
      return res.status(400).json({ success: false, message: 'Valid quantity is required' });
    }

    const itemIndex = cart.findIndex(item => item.productId === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    if (quantity === 0) {
      cart.splice(itemIndex, 1);
    } else {
      cart[itemIndex].quantity = quantity;
    }

    res.json({ success: true, data: getCartWithTotals() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── DELETE /api/cart/:productId ────────────────────────
// Remove item from cart
router.delete('/:productId', (req, res) => {
  try {
    const productId = parseInt(req.params.productId);
    const itemIndex = cart.findIndex(item => item.productId === productId);

    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    cart.splice(itemIndex, 1);
    res.json({ success: true, data: getCartWithTotals() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── DELETE /api/cart ───────────────────────────────────
// Clear entire cart
router.delete('/', (req, res) => {
  try {
    cart = [];
    res.json({ success: true, message: 'Cart cleared', data: getCartWithTotals() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
