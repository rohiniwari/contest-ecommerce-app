const express = require('express');
const router = express.Router();
const { db, saveDb } = require('../db');

// Helper to get current date in YYYY-MM-DD
function getCurrentDate() {
  return new Date().toISOString().split('T')[0];
}

// Create Order
router.post('/', (req, res) => {
  const { productId, quantity } = req.body;
  const product = db.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  if (product.stock === 0 || quantity > product.stock) {
    return res.status(400).json({ error: 'Insufficient stock' });
  }
  const totalAmount = product.price * quantity;
  const newOrder = {
    id: db.orders.length + 1,
    productId,
    quantity,
    totalAmount,
    status: 'placed',
    createdAt: getCurrentDate()
  };
  db.orders.push(newOrder);
  product.stock -= quantity;
  saveDb();
  res.status(201).json(newOrder);
});

// Get All Orders
router.get('/', (req, res) => {
  res.json(db.orders);
});

// Cancel Order
router.delete('/:orderId', (req, res) => {
  const orderId = parseInt(req.params.orderId);
  const order = db.orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  if (order.status === 'cancelled') {
    return res.status(400).json({ error: 'Order already cancelled' });
  }
  if (order.createdAt !== getCurrentDate()) {
    return res.status(400).json({ error: 'Cancellation allowed only on the same day' });
  }
  order.status = 'cancelled';
  const product = db.products.find(p => p.id === order.productId);
  product.stock += order.quantity;
  saveDb();
  res.json(order);
});

// Change Order Status
router.patch('/change-status/:orderId', (req, res) => {
  const orderId = parseInt(req.params.orderId);
  const { status } = req.body;
  const order = db.orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  if (order.status === 'cancelled' || order.status === 'delivered') {
    return res.status(400).json({ error: 'Cannot change status of cancelled or delivered orders' });
  }
  const validFlows = {
    'placed': 'shipped',
    'shipped': 'delivered'
  };
  if (validFlows[order.status] !== status) {
    return res.status(400).json({ error: 'Invalid status transition' });
  }
  order.status = status;
  saveDb();
  res.json(order);
});

module.exports = router;
