const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
const productsRoutes = require('./routes/products.routes');
const ordersRoutes = require('./routes/orders.routes');
const analyticsRoutes = require('./routes/analytics.routes');

app.use('/products', productsRoutes);
app.use('/orders', ordersRoutes);
app.use('/analytics', analyticsRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
