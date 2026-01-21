const express = require('express');
const router = express.Router();
const { db } = require('../app');

// Get all products
router.get('/', (req, res) => {
  res.json(db.products);
});

// Get product by ID
router.get('/:id', (req, res) => {
  const product = db.products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

module.exports = router;
