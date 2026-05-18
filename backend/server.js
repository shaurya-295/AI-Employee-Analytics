require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');

// --- Import Routes ---
const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const aiRoutes = require('./routes/aiRoutes');

// --- App Initialization ---
const app = express();
const PORT = process.env.PORT || 5000;

// --- Connect to MongoDB ---
connectDB();

// --- Core Middleware ---
app.use(
  cors({
    origin: [
      'http://localhost:5173', 
      'http://localhost:5174', 
      'http://localhost:3000',
      process.env.FRONTEND_URL // <-- Add this to your Render Environment Variables!
    ].filter(Boolean),
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// --- API Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/ai', aiRoutes);

// --- Health Check ---
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '🚀 AI Employee Analytics API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// --- 404 Handler ---
app.use(notFound);

// --- Global Error Handler ---
app.use(errorHandler);

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`📡 API URL: http://localhost:${PORT}/api`);
  console.log(`💊 Health: http://localhost:${PORT}/api/health`);
});

module.exports = app;
