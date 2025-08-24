import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import preferencesRoutes from './routes/preferencesRoutes.js';
import activityRoutes from './routes/activityRoutes.js';
import testRoutes from './routes/test.js';
import recommendationRoutes from './routes/recommendationRoutes.js';
import itineraryRoutes from './routes/itineraryRoutes.js';

dotenv.config();

// Initialize Express
const app = express();

const allowedOrigins = process.env.FRONTEND_URL 
  ? [process.env.FRONTEND_URL, 'http://localhost:5173', 'http://localhost:5178', 'http://localhost:3000']
  : ['http://localhost:5173', 'http://localhost:5178', 'http://localhost:3000'];
console.log('CORS allowed origins:', allowedOrigins);

// MIDDLEWARE ORDER IS CRITICAL - Apply in this sequence:

// 1. Security headers first
app.use(helmet());

// 2. CORS configuration - Manual implementation for better control
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.header('Access-Control-Allow-Origin', origin);
  }
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
    return;
  }
  
  next();
});

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  console.log('Origin:', req.get('Origin'));
  console.log('Headers:', req.headers);
  next();
});

// 3. Rate limiting (BEFORE routes, not after!)
app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    skip: (req) => req.method === 'OPTIONS' // Skip rate limiting for preflight requests
}));

// 4. Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 5. Compression
app.use(compression());

// 6. Logging
app.use(morgan('combined'));

// 7. Routes (AFTER all middleware)
app.get('/', (req, res) => {
    res.json({ message: 'NYC Itinerary API is running!' });
});



app.use('/api/auth', authRoutes);
app.use('/api/preferences', preferencesRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/test', testRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/itineraries', itineraryRoutes);

// 8. Error handling (LAST)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

export default app;