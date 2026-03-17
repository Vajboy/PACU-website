import { Request, Response, NextFunction } from 'express';
import prisma from '../lib/prisma';
import { z } from 'zod';
import { hashPassword, comparePassword } from '../utils/hash';
import { generateToken } from '../utils/jwt';
import { successResponse, errorResponse } from '../utils/response';
import { config } from '../config/env';
import { EmailService } from '../services/email.service';
import { setAuthCookie, clearAuthCookie } from '../middleware/auth';

// ─── Zod Schemas ──────────────────────────────────────────────────────────────

export const registerSchema = z.object({
    body: z.object({
        name: z.string().min(2),
        email: z.string().email(),
        password: z.string().min(6),
        role: z.enum(['NURSE', 'DOCTOR', 'ADMIN']),
        phone: z.string().optional(),
        adminSecret: z.string(),
    }),
});

export const loginSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string(),
    }),
});

export const forgotPasswordSchema = z.object({
    body: z.object({ email: z.string().email() }),
});

export const verifyOtpSchema = z.object({
    body: z.object({
        email: z.string().email(),
        otp: z.string().length(6),
    }),
});

export const resetPasswordSchema = z.object({
    body: z.object({
        email: z.string().email(),
        otp: z.string().length(6),
        newPassword: z.string().min(6),
    }),
});

// ─── Controllers ──────────────────────────────────────────────────────────────

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email, password, role, phone, adminSecret } = req.body;

        if (adminSecret !== config.ADMIN_SECRET) {
            return errorResponse(res, 'Invalid admin secret', 403);
        }

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return errorResponse(res, 'Email already in use', 409);
        }

        const passwordHash = await hashPassword(password);
        const user = await prisma.user.create({
            data: { name, email, passwordHash, role, phone },
        });

        const token = generateToken({ userId: user.id, role: user.role });

        return successResponse(res, {
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        }, 'User registered successfully', 201);
    } catch (error) {
        next(error);
    }
};

/**
 * login — works for both the Android app and the website.
 *
 * • Always returns the JWT in the JSON body   →  Android app reads this.
 * • Also sets an HttpOnly cookie               →  Browser reads this automatically.
 *   Web clients should NOT store the token in localStorage; rely on the cookie.
 */
export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return errorResponse(res, 'Invalid credentials', 401);
        }

        const isMatch = await comparePassword(password, user.passwordHash);
        if (!isMatch) {
            return errorResponse(res, 'Invalid credentials', 401);
        }

        const token = generateToken({ userId: user.id, role: user.role });

        // Set HttpOnly cookie for browser clients
        setAuthCookie(res, token);

        return successResponse(res, {
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
        });
    } catch (error) {
        next(error);
    }
};

/**
 * logout — clears the HttpOnly cookie.
 * Mobile clients using Bearer tokens simply discard the token on their end.
 */
export const logout = async (req: Request, res: Response) => {
    clearAuthCookie(res);
    return successResponse(res, null, 'Logged out successfully');
};

export const me = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user!.id;
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true, email: true, role: true, phone: true, createdAt: true },
        });

        if (!user) {
            return errorResponse(res, 'User not found', 404);
        }

        return successResponse(res, { user });
    } catch (error) {
        next(error);
    }
};

export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = req.body;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            // Security: don't reveal if email exists
            return successResponse(res, null, 'If an account exists with this email, an OTP has been sent.');
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        await prisma.passwordReset.create({ data: { email, otp, expiresAt } });
        await EmailService.sendOTP(email, otp);

        return successResponse(res, null, 'OTP sent successfully. Please check your email.');
    } catch (error) {
        next(error);
    }
};

export const verifyOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, otp } = req.body;

        const resetRequest = await prisma.passwordReset.findFirst({
            where: { email, otp, used: false, expiresAt: { gt: new Date() } },
            orderBy: { createdAt: 'desc' },
        });

        if (!resetRequest) {
            return errorResponse(res, 'Invalid or expired OTP', 400);
        }

        return successResponse(res, null, 'OTP verified successfully');
    } catch (error) {
        next(error);
    }
};

export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, otp, newPassword } = req.body;

        const resetRequest = await prisma.passwordReset.findFirst({
            where: { email, otp, used: false, expiresAt: { gt: new Date() } },
            orderBy: { createdAt: 'desc' },
        });

        if (!resetRequest) {
            return errorResponse(res, 'Invalid or expired OTP', 400);
        }

        const passwordHash = await hashPassword(newPassword);

        await prisma.$transaction([
            prisma.user.update({ where: { email }, data: { passwordHash } }),
            prisma.passwordReset.update({ where: { id: resetRequest.id }, data: { used: true } }),
        ]);

        return successResponse(res, null, 'Password reset successfully. You can now login with your new password.');
    } catch (error) {
        next(error);
    }
};
