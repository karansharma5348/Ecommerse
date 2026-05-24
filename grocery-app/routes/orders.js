const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory orders storage
const orders = [];
let orderCounter = 1000;

// ─── POST /api/orders ───────────────────────────────────
// Place a new order
router.post('/', (req, res) => {
  try {
    const { customer, items, subtotal, deliveryFee, total } = req.body;

    // Validate customer info
    if (!customer || !customer.name || !customer.email || !customer.phone || !customer.address) {
      return res.status(400).json({
        success: false,
        message: 'Customer name, email, phone, and address are required'
      });
    }

    // Validate items
    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item'
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customer.email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    orderCounter++;
    const order = {
      id: `ORD-${orderCounter}`,
      trackingId: uuidv4().split('-')[0].toUpperCase(),
      customer: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        deliveryNotes: customer.deliveryNotes || ''
      },
      items: items.map(item => ({
        productId: item.productId,
        name: item.product?.name || 'Unknown',
        emoji: item.product?.emoji || '📦',
        price: item.product?.price || 0,
        quantity: item.quantity,
        subtotal: item.subtotal
      })),
      subtotal: subtotal || 0,
      deliveryFee: deliveryFee || 0,
      total: total || 0,
      status: 'confirmed',
      estimatedDelivery: getEstimatedDelivery(),
      createdAt: new Date().toISOString()
    };

    orders.push(order);

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      data: order
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── GET /api/orders ────────────────────────────────────
// List all orders
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      data: orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
      total: orders.length
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── GET /api/orders/:id ────────────────────────────────
// Get a single order
router.get('/:id', (req, res) => {
  try {
    const order = orders.find(o => o.id === req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── Helper: estimate delivery time ────────────────────
function getEstimatedDelivery() {
  const now = new Date();
  const delivery = new Date(now.getTime() + 2 * 60 * 60 * 1000); // +2 hours
  const options = { weekday: 'long', hour: '2-digit', minute: '2-digit' };
  return `Today, ${delivery.toLocaleTimeString('en-US', options)}`;
}

module.exports = router;
