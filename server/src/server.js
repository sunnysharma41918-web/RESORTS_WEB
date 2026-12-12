const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const mongoSanitize = require('express-mongo-sanitize');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const connectDB = require('./config/db');
const { seedDefaultData } = require('./utils/seeder');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Route imports
const authRoutes = require('./routes/authRoutes');
const inquiryRoutes = require('./routes/inquiryRoutes');
const accommodationRoutes = require('./routes/accommodationRoutes');
const offerRoutes = require('./routes/offerRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const settingRoutes = require('./routes/settingRoutes');
const chatRoutes = require('./routes/chatRoutes');
const knowledgeBaseRoutes = require('./routes/knowledgeBaseRoutes');
const customerAuthRoutes = require('./routes/customerAuthRoutes');
const customerRoutes = require('./routes/customerRoutes');
const adminCustomerRoutes = require('./routes/adminCustomerRoutes');

const app = express();

// Security and utility middleware
app.use(helmet({
  crossOriginResourcePolicy: false,
}));
app.use(cookieParser());
app.use(mongoSanitize());

// Parse additional allowed origins from environment variables
const envOrigins = [
  ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : []),
  ...(process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : []),
].map((s) => s.trim()).filter(Boolean);

const defaultAllowedOrigins = [
  'https://countryholidaysresorts.com',
  'https://www.countryholidaysresorts.com',
  'http://countryholidaysresorts.com',
  'http://www.countryholidaysresorts.com',
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:3001',
  'http://127.0.0.1:5173',
  ...envOrigins,
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);

      // Check explicit domain whitelist or local/Vercel preview origins
      const isAllowed =
        defaultAllowedOrigins.includes(origin) ||
        origin.startsWith('http://localhost') ||
        origin.startsWith('http://127.0.0.1') ||
        origin.endsWith('.vercel.app');

      if (isAllowed) {
        callback(null, true);
      } else {
        callback(new Error('Origin is not allowed by CORS policy'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Health Check & Root Handlers (handles trailing space, urlencoded space, and variations)
app.use((req, res, next) => {
  const decodedPath = decodeURIComponent(req.path || '').trim().toLowerCase();
  if (
    decodedPath === '' ||
    decodedPath === '/' ||
    decodedPath === '/api/health' ||
    decodedPath.startsWith('/api/health') ||
    decodedPath === '/health'
  ) {
    return res.status(200).json({
      status: 'online',
      brand: 'Country Holidays Hotels & Resorts',
      system: 'Luxury Stays & Inquiries REST API',
      timestamp: new Date().toISOString(),
    });
  }
  next();
});

// Fail fast on DB-backed API routes when MongoDB is disconnected (prevents 10s buffering timeouts)
const requireDB = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database is not connected. Set a valid MONGODB_URI in server/.env.',
    });
  }
  next();
};

// API Routes Mounting (v1 & legacy aliases)
app.use('/api/v1/auth', authRoutes);
app.use('/api/auth', authRoutes);

app.use('/api/v1/inquiries', inquiryRoutes);
app.use('/api/inquiries', inquiryRoutes);

app.use('/api/v1/accommodations', accommodationRoutes);
app.use('/api/accommodations', accommodationRoutes);

app.use('/api/v1/offers', offerRoutes);
app.use('/api/offers', offerRoutes);

app.use('/api/v1/gallery', galleryRoutes);
app.use('/api/gallery', galleryRoutes);

app.use('/api/v1/settings', settingRoutes);
app.use('/api/settings', settingRoutes);

app.use('/api/v1/chat', chatRoutes);
app.use('/api/chat', chatRoutes);

app.use('/api/v1/knowledge-base', requireDB, knowledgeBaseRoutes);
app.use('/api/knowledge-base', requireDB, knowledgeBaseRoutes);

app.use('/api/v1/customer/auth', customerAuthRoutes);
app.use('/api/customer/auth', customerAuthRoutes);

app.use('/api/v1/customer', customerRoutes);
app.use('/api/customer', customerRoutes);

app.use('/api/v1/admin', adminCustomerRoutes);
app.use('/api/admin', adminCustomerRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start Server and Connect Database
const startServer = async () => {
  app.listen(PORT, () => {
    console.log(`\n\x1b[35m====================================================\x1b[0m`);
    console.log(`\x1b[36m  COUNTRY HOLIDAYS HOTELS & RESORTS - BACKEND API\x1b[0m`);
    console.log(`\x1b[32m  ✔ Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}\x1b[0m`);
    console.log(`\x1b[33m  ✔ Base URL: http://localhost:${PORT}/api/v1\x1b[0m`);
    console.log(`\x1b[35m====================================================\x1b[0m\n`);
  });

  const conn = await connectDB();
  if (conn) {
    await seedDefaultData();
  }
};

startServer();

module.exports = app;
