
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');

// Configurations
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const { apiLimiter } = require('./middlewares/rateLimiter');
const routes = require('./routes');

// Load environment variables
dotenv.config({
  path: path.resolve(__dirname, '.env'),
});

// Initialize Express
const app = express();

// Connect MongoDB
connectDB();

// Allowed Frontend Origins
const envOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  ...envOrigins,
];

// Security Middleware
app.use(helmet());

// CORS Configuration
app.use(
  cors({
    origin: function (origin, callback) {
      const isLocalhost = origin && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
      // Allow requests without origin, any localhost port, configured FRONTEND_URL, or Vercel domains
      if (!origin || isLocalhost || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Handle JSON and Form Data
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// API Rate Limiting
app.use('/api', apiLimiter);

// Health Check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'EMS API is running',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api', routes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// Global Error Handler
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log('\n================================');
  console.log('Employee Management System API');
  console.log('================================');
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`API: http://localhost:${PORT}/api`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
  console.log('Allowed Frontend Origins:');
  allowedOrigins.forEach((origin) => console.log(`- ${origin}`));
  console.log('================================\n');
});
