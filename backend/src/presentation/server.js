const express = require('express');
const cors = require('cors');
const app = express();
const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const orderRoutes = require('./routes/order.routes');

// ✅ ORDEN CORRECTO: JSON primero, luego CORS
app.use(express.json());

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://final-3ef78.web.app",
    "https://final-3ef78.firebaseapp.com"
  ],
  methods: "GET,POST,PUT,DELETE,OPTIONS",
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"]
}));

// ✅ Manejar explícitamente preflight OPTIONS
app.options('*', cors());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(400).json({ error: err.message || 'Error' });
});

module.exports = app;