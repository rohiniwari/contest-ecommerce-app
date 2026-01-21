const express = require('express');
const router = express.Router();
const { db } = require('../db');

// All Orders with Count
router.get('/allorders', (req, res) => {
  const orders = db.orders;
  let count = 0;
  orders.forEach(order => count++);
  res.json({ count, orders });
});

// Cancelled Orders with Count
router.get('/cancelled-orders', (req, res) => {
  const cancelledOrders = db.orders.filter(order => order.status === 'cancelled');
  res.json({ count: cancelledOrders.length, orders: cancelledOrders });
});

// Shipped Orders with Count
router.get('/shipped', (req, res) => {
  const shippedOrders = db.orders.filter(order => order.status === 'shipped');
  res.json({ count: shippedOrders.length, orders: shippedOrders });
});

// Total Revenue by Product
router.get('/total-revenue/:productId', (req, res) => {
  const productId = parseInt(req.params.productId);
  const product = db.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const relevantOrders = db.orders.filter(order => order.productId === productId && order.status !== 'cancelled');
  const totalRevenue = relevantOrders.reduce((sum, order) => sum + (order.quantity * product.price), 0);
  res.json({ productId, totalRevenue });
});

// Overall Revenue
router.get('/alltotalrevenue', (req, res) => {
  const nonCancelledOrders = db.orders.filter(order => order.status !== 'cancelled');
  const totalRevenue = nonCancelledOrders.reduce((sum, order) => {
    const product = db.products.find(p => p.id === order.productId);
    return sum + (order.quantity * product.price);
  }, 0);
  res.json({ totalRevenue });
});

module.exports = router;
