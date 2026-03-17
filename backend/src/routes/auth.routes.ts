import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
    register, login, logout, me,
    forgotPassword, verifyOtp, resetPassword,
    registerSchema, loginSchema,
    forgotPasswordSchema, verifyOtpSchema, resetPasswordSchema
} from '../controllers/auth.controller';
import { validate } from '../middleware/validate';
import { authenticate } from '../middleware/auth';

const router = Router();

// Strict rate limit for auth endpoints: 5 attempts per 15 min per IP
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, error: 'Too many attempts. Try again in 15 minutes.' },
    skipSuccessfulRequests: true, // Only count failed attempts against the limit
});

// Slightly more lenient limit for OTP endpoints (user might mistype)
const otpLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, error: 'Too many OTP attempts. Try again in 15 minutes.' },
});

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/logout', authenticate, logout);
router.get('/me', authenticate, me);

// Password Reset Routes
router.post('/forgot-password', otpLimiter, validate(forgotPasswordSchema), forgotPassword);
router.post('/verify-otp', otpLimiter, validate(verifyOtpSchema), verifyOtp);
router.post('/reset-password', otpLimiter, validate(resetPasswordSchema), resetPassword);

export default router;
