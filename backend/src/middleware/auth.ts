import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { errorResponse } from '../utils/response';
import { config } from '../config/env';

// Extend Express Request to include user
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                role: string;
            };
        }
    }
}

/**
 * authenticate — works for BOTH clients:
 *  • Android app  → reads JWT from "Authorization: Bearer <token>" header
 *  • Website/browser → reads JWT from HttpOnly "token" cookie
 */
export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    let token: string | undefined;

    // 1. Try Authorization header (Android app / Postman / API clients)
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.split(' ')[1];
    }

    // 2. Fall back to HttpOnly cookie (browser / website)
    if (!token && req.cookies?.token) {
        token = req.cookies.token;
    }

    if (!token) {
        return errorResponse(res, 'Unauthorized: Please log in', 401);
    }

    const payload = verifyToken(token);
    if (!payload) {
        return errorResponse(res, 'Unauthorized: Session expired or invalid. Please log in again.', 401);
    }

    req.user = {
        id: payload.userId,
        role: payload.role,
    };

    next();
};

export const authorize = (roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return errorResponse(res, 'Unauthorized', 401);
        }

        if (!roles.includes(req.user.role)) {
            return errorResponse(res, 'Forbidden: You do not have permission to perform this action', 403);
        }

        next();
    };
};

/**
 * Helpers to set / clear the auth cookie.
 * Used by auth.controller.ts — centralised here so cookie options are consistent.
 */
export const setAuthCookie = (res: Response, token: string) => {
    res.cookie('token', token, {
        httpOnly: true,                                      // JS cannot read this cookie — blocks XSS
        secure: config.NODE_ENV === 'production',            // HTTPS only in production
        sameSite: config.NODE_ENV === 'production' ? 'strict' : 'lax', // CSRF protection
        maxAge: 8 * 60 * 60 * 1000,                         // 8 hours — matches JWT_EXPIRY
        path: '/',
    });
};

export const clearAuthCookie = (res: Response) => {
    res.clearCookie('token', { path: '/' });
};
