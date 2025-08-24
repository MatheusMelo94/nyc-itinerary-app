import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  resetPasswordRequest,
  resetPasswordConfirm
} from '../controllers/authController.js';
import { authRequired } from '../middleware/auth.js';

const router = express.Router();



// ✅ Login Rate Limiter
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,                  // limit each IP to 10 requests per windowMs
  message: {
    message: 'Too many login attempts. Please try again in 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === 'OPTIONS' // Skip rate limiting for preflight requests
});

// ✅ Registration Rate Limiter
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,                   // limit each IP to 5 registration attempts per hour
  message: {
    message: 'Too many registration attempts. Please try again in 1 hour.'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === 'OPTIONS'
});

// 📌 Public routes
router.post('/signup', registerLimiter, registerUser);
router.post('/signin',  loginUser); // Add rate limiter back
router.post('/logout', logoutUser);
router.post('/reset-password', resetPasswordRequest);
router.post('/reset-password/confirm', resetPasswordConfirm);

// 🔐 Protected route
router.get('/me', authRequired, getCurrentUser);

export default router;
